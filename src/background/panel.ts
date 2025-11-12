import { log } from "@src/logger";

export async function setupPanel() {
  try {
    // side panel to open automatically when the action is clicked
    await chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: true });
  } catch (error) {
    log("error setting side panel behaviour", error);
  }
}
