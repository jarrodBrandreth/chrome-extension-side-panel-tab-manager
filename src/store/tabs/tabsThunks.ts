import { createAsyncThunk } from "@reduxjs/toolkit";
import { removeSingleTab, updateTab } from "@store/tabs/tabsSlice";
import { getTabs } from "./utils";
import { logError } from "@src/logger";
import type {
  AppState,
  Tab,
  TabsState,
  UpdateTabGroupIdArgs,
} from "@store/types";
import { addToast } from "../toasts/toastsSlice";
import { handleSync } from "../toasts/utils";

export const fetchTabsThunk = createAsyncThunk<TabsState["tabsRecord"], void>(
  "tabs/fetchTabs",
  async () => {
    const tabsRecord = await getTabs();
    return tabsRecord;
  }
);

// Thunk to remove single tab and call chrome method
export const removeSingleTabThunk = createAsyncThunk<
  void,
  Tab,
  { state: AppState }
>("tabs/removeSingleTabThunk", async (tab, { getState, dispatch }) => {
  const groupInfo = getState().groupsState.groupsRecord[tab.groupId];
  if (tab.id) {
    // optimistically remove tab from UI before calling chrome event
    dispatch(removeSingleTab(tab.id));
    try {
      await chrome.tabs.remove(tab.id);
      dispatch(
        addToast({
          message: "Removed 1 tab",
          undoData: {
            action: "undoRemoveSingleTab",
            args: { removedTab: tab, prevGroupInfo: groupInfo },
          },
        })
      );
    } catch (err) {
      logError("Failed to remove tab", err);
      handleSync(dispatch, "Failed to remove tab");
    }
  }
});

export const groupTabThunk = createAsyncThunk<
  void,
  UpdateTabGroupIdArgs,
  { state: AppState }
>(
  "tabs/groupTabThunk",
  async ({ tabId, newGroupId }, { getState, dispatch }) => {
    const { groupsRecord } = getState().groupsState;
    const tab = getState().tabsState.tabsRecord[tabId];
    const prevGroupInfo = groupsRecord[tab.groupId];
    if (tab) {
      dispatch(updateTab({ ...tab, groupId: newGroupId }));
    }
    try {
      await chrome.tabs.group({ groupId: newGroupId, tabIds: tabId });
      dispatch(
        addToast({
          message: `Moved tab to ${groupsRecord[newGroupId].title}`,
          undoData: {
            action: "undoGroupTab",
            args: { tab: tab, prevGroupInfo: prevGroupInfo },
          },
        })
      );
    } catch (err) {
      logError("Failed to group tab", err);
      handleSync(dispatch, "Failed to group tab");
    }
  }
);

export const ungroupTabThunk = createAsyncThunk<
  void,
  number,
  { state: AppState }
>("tabs/ungroupTabThunk", async (tabId, { getState, dispatch }) => {
  const tab = getState().tabsState.tabsRecord[tabId];
  const prevGroupInfo = getState().groupsState.groupsRecord[tab.groupId];
  if (tab) {
    dispatch(
      updateTab({ ...tab, groupId: chrome.tabGroups.TAB_GROUP_ID_NONE })
    );
  }
  try {
    await chrome.tabs.ungroup(tabId);
    dispatch(
      addToast({
        message: `Removed tab from ${prevGroupInfo.title} group`,
        undoData: {
          action: "undoUngroupTab",
          args: { tab: tab, prevGroupInfo: prevGroupInfo },
        },
      })
    );
  } catch (err) {
    logError("Failed to ungroup tab", err);
    handleSync(dispatch, "Failed to ungroup tab");
  }
});
