import { logError } from "@src/logger";
import { DEFAULT_SETTINGS } from "@src/store/settings/settingsSlice";
import { setSettings } from "@src/store/settings/utils";

/**
 * set default settings to chrome.storage.local on install
 */
export function setupInstall() {
  chrome.runtime.onInstalled.addListener(() => {
    // onInstalled expects a synchronous callback and doesn't wait for promises.
    // call the async setSettings() and handle any errors with .catch()
    void setSettings(DEFAULT_SETTINGS).catch((error) => {
      logError("Failed to set default settings on Installed", error);
    });
  });
}
