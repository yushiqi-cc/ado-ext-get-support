import "azure-devops-ui/Core/override.css";

import React, { useState, useEffect, useCallback } from "react";
import { createRoot } from "react-dom/client";
import { Spinner, SpinnerSize } from "azure-devops-ui/Spinner";
import { Header, TitleSize } from "azure-devops-ui/Header";
import * as SDK from "azure-devops-extension-sdk";
import MarkdownPreview from "../components/MarkdownPreview";
import { SupportDataService } from "../services/dataService";
import { DOCS_URL } from "../utils/constants";
import "./supportAdmin.scss";

type StatusType = "success" | "error" | "warning" | "info";

const SupportAdmin: React.FC = () => {
  const [markdown, setMarkdown] = useState<string>("");
  const [originalMarkdown, setOriginalMarkdown] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);
  const [saving, setSaving] = useState<boolean>(false);
  const [saveStatus, setSaveStatus] = useState<{
    type: StatusType;
    message: string;
  } | null>(null);

  useEffect(() => {
    const init = async () => {
      try {
        await SDK.init();

        const service = await SupportDataService.getInstance();
        const data = await service.getContent();
        setMarkdown(data);
        setOriginalMarkdown(data);

        await SDK.notifyLoadSucceeded();
      } catch (err) {
        setSaveStatus({
          type: "error",
          message: err instanceof Error ? err.message : "Failed to load data",
        });
        SDK.notifyLoadFailed(err instanceof Error ? err.message : "Failed to load data");
      } finally {
        setLoading(false);
      }
    };
    init();
  }, []);

  const handleSave = useCallback(async () => {
    if (!markdown.trim()) {
      setSaveStatus({ type: "warning", message: "Content cannot be empty" });
      return;
    }
    setSaving(true);
    setSaveStatus(null);
    try {
      const service = await SupportDataService.getInstance();
      await service.setContent(markdown);
      setOriginalMarkdown(markdown);
      setSaveStatus({
        type: "success",
        message: "Saved successfully! All project members will see the latest content.",
      });
    } catch (err) {
      setSaveStatus({
        type: "error",
        message: err instanceof Error ? err.message : "Failed to save",
      });
    } finally {
      setSaving(false);
    }
  }, [markdown]);

  const hasChanges = markdown !== originalMarkdown;

  if (loading) {
    return (
      <div className="admin-loading">
        <Spinner size={SpinnerSize.large} label="Loading admin panel..." />
      </div>
    );
  }

  return (
    <div className="admin-container">
      <Header
        title="Manage Support Info"
        titleSize={TitleSize.Large}
        commandBarItems={[
          {
            id: "save",
            text: saving ? "Saving..." : "Save",
            important: true,
            isPrimary: true,
            disabled: !hasChanges || saving,
            onActivate: () => { void handleSave(); },
          },
          {
            id: "docs",
            text: "Usage Guide",
            iconProps: { iconName: "NavigateExternalInline" },
            onActivate: () => { window.open(DOCS_URL, "_blank"); },
          }
        ]}
        separator

      />

      {saveStatus && (
        <div className={`admin-status-bar admin-status-bar--${saveStatus.type}`}>
          <span className="admin-status-bar__text">{saveStatus.message}</span>
          <button
            className="admin-status-bar__dismiss"
            onClick={() => setSaveStatus(null)}
            aria-label="Dismiss"
          >
            &times;
          </button>
        </div>
      )}

      <div className="admin-split-view">
        <div className="admin-editor-pane">
          <div className="pane-label">Markdown Source</div>
          <textarea
            className="markdown-editor"
            value={markdown}
            onChange={(e) => setMarkdown(e.target.value)}
            spellCheck={false}
          />
        </div>

        <div className="admin-preview-pane">
          <div className="pane-label">Live Preview</div>
          <div className="preview-content">
            <MarkdownPreview
              content={markdown || "*(empty)*"}
              className="markdown-body"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

const rootElement = document.getElementById("root");
if (rootElement) {
  const root = createRoot(rootElement);
  root.render(<SupportAdmin />);
}