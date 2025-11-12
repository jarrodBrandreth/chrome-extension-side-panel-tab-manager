import { logError } from "@src/logger";
import type { Group } from "@src/store/types";
import type { HandleUndo, UndoHandlers } from "./types";

/** Adds tabIds to group if it exists in chrome. returns boolean if group exists or not */
async function addTabsToExistingGroup(
  groupId: number,
  tabIds: number[]
): Promise<boolean> {
  // query chrome tabs to see if group exists
  const groupedTabs = await chrome.tabs.query({
    groupId: groupId,
  });
  if (groupedTabs.length && tabIds.length) {
    void chrome.tabs.group({
      groupId: groupId,
      tabIds: tabIds as [number, ...number[]],
    });
    return true;
  }
  return false;
}

/** Create chrome tab group and add provided tabs to it */
async function createGroupAddTabs(groupInfo: Group, tabIds: number[]) {
  if (!tabIds.length) {
    logError("No tab ids provided to add to created group");
    return;
  }
  const newGroupId = await chrome.tabs.group({
    tabIds: tabIds as [number, ...number[]],
    createProperties: { windowId: groupInfo.windowId },
  });
  void chrome.tabGroups.update(newGroupId, {
    collapsed: groupInfo.collapsed,
    color: groupInfo.color,
    title: groupInfo.title,
  });
}

/** Checks if group still exists in chrome. Adds tabs to existing group. Else recreate the group and then add tabs to it */
async function addTabsToGroup(groupInfo: Group, tabIds: number[]) {
  const isAdded = await addTabsToExistingGroup(groupInfo.id, tabIds);
  if (isAdded) return;
  void createGroupAddTabs(groupInfo, tabIds);
}

const undoHandlers: UndoHandlers = {
  undoRemoveSingleTab: async ({ removedTab, prevGroupInfo }) => {
    const newTab = await chrome.tabs.create({
      active: removedTab.active,
      index: removedTab.index,
      pinned: removedTab.pinned,
      url: removedTab.url,
      windowId: removedTab.windowId,
    });
    // exit if it was previously and ungrouped tab
    if (
      removedTab.groupId === chrome.tabGroups.TAB_GROUP_ID_NONE ||
      !newTab.id
    ) {
      return;
    }
    void addTabsToGroup(prevGroupInfo, [newTab.id]);
  },

  undoGroupTab: ({ tab, prevGroupInfo }) => {
    if (!tab.id) return;
    // if it was previously a ungrouped tab then ungroup and return
    if (tab.groupId === chrome.tabGroups.TAB_GROUP_ID_NONE) {
      void chrome.tabs.ungroup(tab.id);
      return;
    }
    void addTabsToGroup(prevGroupInfo, [tab.id]);
  },

  undoUngroupTab: ({ tab, prevGroupInfo }) => {
    if (!tab.id) return;
    void addTabsToGroup(prevGroupInfo, [tab.id]);
  },

  undoUngroupGroup: ({ tabIds, prevGroupInfo }) => {
    if (tabIds.length) {
      // create group again from previous groupInfo
      void createGroupAddTabs(prevGroupInfo, tabIds);
    }
  },

  undoDeleteGroup: async ({ deletedTabs, deletedGroup }) => {
    const recreatedTabs = await Promise.all(
      deletedTabs.map((tab) =>
        chrome.tabs.create({
          active: tab.active,
          index: tab.index,
          pinned: tab.pinned,
          url: tab.url,
          windowId: tab.windowId,
        })
      )
    );
    const tabIds = recreatedTabs
      .map((tab) => tab.id)
      .filter((id) => id !== undefined);
    if (tabIds.length) {
      void createGroupAddTabs(deletedGroup, tabIds);
    }
  },
};

export const handleUndo: HandleUndo = (undoData) => {
  if (!undoData) return;
  const handler = undoHandlers[undoData.action];
  void handler(undoData.args);
};
