import type { ActionReducerMapBuilder } from "@reduxjs/toolkit";
import { fetchTabsThunk } from "@store/tabs/tabsThunks";
import { deleteGroup, ungroupGroup } from "@store/groups/groupsSlice";
import type { TabsState } from "@store/types";

export const tabsExtraReducers = (
  builder: ActionReducerMapBuilder<TabsState>
) => {
  builder
    .addCase(ungroupGroup, (state, action) => {
      // when group is ungrouped through extension and we need to update groupId but not remove tabs
      for (const tab of Object.values(state.tabsRecord)) {
        if (tab.groupId === action.payload && tab.id) {
          tab.groupId = chrome.tabGroups.TAB_GROUP_ID_NONE;
        }
      }
    })
    .addCase(deleteGroup, (state, action) => {
      // when group is deleted through extension and we need to remove tabs associated with group
      // or when tabGroup Event OnRemoved is called we remove any tabs assosciated with the groupId
      for (const tab of Object.values(state.tabsRecord)) {
        if (tab.groupId === action.payload && tab.id) {
          delete state.tabsRecord[tab.id];
        }
      }
    })
    .addCase(fetchTabsThunk.pending, (state) => {
      state.loading = true;
    })
    .addCase(fetchTabsThunk.fulfilled, (state, action) => {
      state.loading = false;
      state.tabsRecord = action.payload;
    })
    .addCase(fetchTabsThunk.rejected, (state) => {
      state.loading = false;
    });
};
