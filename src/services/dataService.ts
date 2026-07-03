import * as SDK from "azure-devops-extension-sdk";
import {
  CommonServiceIds,
  IExtensionDataService,
  IExtensionDataManager,
} from "azure-devops-extension-api";
import { STORAGE_KEY, DEFAULT_CONTENT } from "../utils/constants";

export class SupportDataService {
  private static instance: SupportDataService;
  private dataManager: IExtensionDataManager | null = null;
  private initialized = false;

  private constructor() {}

  public static async getInstance(): Promise<SupportDataService> {
    if (!SupportDataService.instance) {
      SupportDataService.instance = new SupportDataService();
      await SupportDataService.instance.initialize();
    }
    return SupportDataService.instance;
  }

  private async initialize(): Promise<void> {
    if (this.initialized) return;

    try {
      await SDK.ready();

      const accessToken = await SDK.getAccessToken();
      const extContext = SDK.getExtensionContext();

      const extDataService = await SDK.getService<IExtensionDataService>(
        CommonServiceIds.ExtensionDataService
      );

      if (!extDataService) {
        throw new Error(
          "ExtensionDataService is null/undefined. " +
          "Ensure vss-extension.json declares scopes: [\"vso.extension.data\"] and dependencies."
        );
      }

      this.dataManager = await extDataService.getExtensionDataManager(
        extContext.id,
        accessToken
      );

      this.initialized = true;
    } catch (error) {
      console.error("SupportDataService initialize failed:", error);
      throw new Error("Failed to connect to the data storage service");
    }
  }

  private async ensureInitialized(): Promise<IExtensionDataManager> {
    if (!this.dataManager) {
      await this.initialize();
    }
    if (!this.dataManager) {
      throw new Error("Failed to initialize data manager");
    }
    return this.dataManager;
  }

  public async getContent(): Promise<string> {
    try {
      const dataManager = await this.ensureInitialized();
      const value = await dataManager.getValue<string>(STORAGE_KEY);
      return value ?? DEFAULT_CONTENT;
    } catch (error) {
      console.warn("SupportDataService getContent failed, returning default:", error);
      return DEFAULT_CONTENT;
    }
  }

  public async setContent(content: string): Promise<void> {
    if (!content.trim()) {
      throw new Error("Content cannot be empty");
    }
    try {
      const dataManager = await this.ensureInitialized();
      await dataManager.setValue(STORAGE_KEY, content);
    } catch (error) {
      console.error("SupportDataService setContent failed:", error);
      throw error instanceof Error ? error : new Error("Failed to save");
    }
  }
}