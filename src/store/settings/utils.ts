import { isFlatEqual } from "@src/utils";
import type { Settings } from "../types";

const SETTINGS_KEY = "settings";

/** return settings from chrome local storage */
export async function getSettings(): Promise<Settings> {
  const result = await chrome.storage.local.get(SETTINGS_KEY);
  return result[SETTINGS_KEY] as Settings;
}

/** update settings to chrome local storage */
export async function setSettings(settings: Settings) {
  const result = await chrome.storage.local.get(SETTINGS_KEY);
  const currentSettings = result[SETTINGS_KEY] as Settings;

  if (!isFlatEqual(currentSettings, settings)) {
    const updatedSettings = { ...currentSettings, ...settings };
    await chrome.storage.local.set({ [SETTINGS_KEY]: updatedSettings });
  }
}
