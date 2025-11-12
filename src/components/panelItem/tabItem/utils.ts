import type { Tab } from "@src/store/types";
import { TAB_OPTIONS_ALL, TAB_OPTIONS_SINGLE_TAB } from "./constants";

/** focus the tab and focus the window the tab is in */
export function navigateToTab(tab: Tab) {
  chrome.tabs.update(tab.id, { active: true }, () => {
    void chrome.windows.update(tab.windowId, { focused: true });
  });
}

export function getTabOptions(groupId: number) {
  return groupId === chrome.tabGroups.TAB_GROUP_ID_NONE
    ? TAB_OPTIONS_SINGLE_TAB
    : TAB_OPTIONS_ALL;
}
