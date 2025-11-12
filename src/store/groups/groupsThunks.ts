import { createAsyncThunk } from "@reduxjs/toolkit";
import { deleteGroup, ungroupGroup } from "@store/groups/groupsSlice";
import { getGroups } from "./utils";
import { logError } from "@src/logger";
import type { AppState, GroupsState } from "@store/types";
import { handleSync } from "../toasts/utils";
import { addToast } from "../toasts/toastsSlice";

export const fetchGroupsThunk = createAsyncThunk<
  GroupsState["groupsRecord"],
  void
>("groups/fetchGroups", async () => {
  const groupsRecord = await getGroups();
  return groupsRecord;
});

export const ungroupGroupThunk = createAsyncThunk<
  void,
  number,
  { state: AppState }
>("groups/ungroupGroupThunk", async (groupId, { getState, dispatch }) => {
  const tabsRecord = getState().tabsState.tabsRecord;
  const prevGroupInfo = getState().groupsState.groupsRecord[groupId];
  const tabIds = Object.values(tabsRecord).reduce<number[]>((result, tab) => {
    if (tab.groupId === groupId && tab.id !== undefined) {
      result.push(tab.id);
    }
    return result;
  }, []);

  // optimistic update UI before calling chrome method
  dispatch(ungroupGroup(groupId));
  try {
    if (tabIds.length > 0) {
      await chrome.tabs.ungroup(tabIds as [number, ...number[]]);
      dispatch(
        addToast({
          message: `Ungroup ${prevGroupInfo.title}`,
          undoData: {
            action: "undoUngroupGroup",
            args: { tabIds: tabIds, prevGroupInfo: prevGroupInfo },
          },
        })
      );
    }
  } catch (err) {
    logError("Failed to ungroup tabs", err);
    handleSync(dispatch, "Failed to ungroup tabs");
  }
});

// async thunk thats dispatches deleteGroup and call chrome method
export const deleteGroupThunk = createAsyncThunk<
  void,
  number,
  { state: AppState }
>("groups/deleteGroupThunk", async (groupId, { getState, dispatch }) => {
  const tabsToRemove = Object.values(getState().tabsState.tabsRecord).filter(
    (tab) => tab.groupId === groupId && tab.id !== undefined
  );
  const groupToRemove = getState().groupsState.groupsRecord[groupId];
  const tabIds = tabsToRemove.map((tab) => tab.id) as number[];
  // optimistic update UI before calling chrome method
  dispatch(deleteGroup(groupId));

  try {
    if (tabIds.length > 0) {
      await chrome.tabs.remove(tabIds);
      dispatch(
        addToast({
          message: `Deleted ${groupToRemove.title} group`,
          undoData: {
            action: "undoDeleteGroup",
            args: { deletedTabs: tabsToRemove, deletedGroup: groupToRemove },
          },
        })
      );
    }
  } catch (err) {
    logError("Failed to remove tabs", err);
    handleSync(dispatch, "Failed to remove tabs");
  }
});
