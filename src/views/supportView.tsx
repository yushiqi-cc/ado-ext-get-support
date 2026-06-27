import "azure-devops-ui/Core/override.css";

import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { Spinner, SpinnerSize } from "azure-devops-ui/Spinner";
import * as SDK from "azure-devops-extension-sdk";
import MarkdownPreview from "../components/MarkdownPreview";
import { SupportDataService } from "../services/dataService";
import "./supportView.scss";

const SupportView: React.FC = () => {
  const [content, setContent] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const init = async () => {
      try {
        await SDK.init();

        const service = await SupportDataService.getInstance();
        const data = await service.getContent();
        setContent(data);

        await SDK.notifyLoadSucceeded();
      } catch (err) {
        const msg = err instanceof Error ? err.message : "Failed to load";
        setError(msg);
        SDK.notifyLoadFailed(msg);
      } finally {
        setLoading(false);
      }
    };
    init();
  }, []);

  if (loading) {
    return (
      <div className="support-view-loading">
        <Spinner size={SpinnerSize.large} label="Loading support information..." />
      </div>
    );
  }

  if (error) {
    return (
      <div className="support-view-error">
        <p>{error}</p>
        <p>Please refresh the page or contact your organization administrator.</p>
      </div>
    );
  }

  return (
    <div className="support-view-container">
      <div className="support-view-content">
        <MarkdownPreview content={content} className="markdown-body" />
      </div>
    </div>
  );
};

const rootElement = document.getElementById("root");
if (rootElement) {
  const root = createRoot(rootElement);
  root.render(<SupportView />);
}