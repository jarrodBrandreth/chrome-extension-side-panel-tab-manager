import { createSelector } from "@reduxjs/toolkit";
import { sortTabs } from "./utils";
import { selectSortBy } from "@store/settings/settingsSelectors";
import type { AppState } from "@store/types";

export const selectTabsRecord = (state: AppState) => state.tabsState.tabsRecord;

const selectSingleTabs = createSelector([selectTabsRecord], (tabs) =>
  Object.values(tabs).filter(
    (tab) => tab.groupId === chrome.tabGroups.TAB_GROUP_ID_NONE
  )
);

export const selectGroupedTabs = createSelector([selectTabsRecord], (tabs) =>
  Object.values(tabs).filter(
    (tab) => tab.groupId !== chrome.tabGroups.TAB_GROUP_ID_NONE
  )
);

export const selectSingleTabsSorted = createSelector(
  [selectSingleTabs, selectSortBy],
  (tabs, sortBy) => sortTabs(sortBy, tabs)
);

const selectAllTabs = createSelector(selectTabsRecord, (tabs) =>
  Object.values(tabs)
);

export const selectAllTabsSorted = createSelector(
  [selectAllTabs, selectSortBy],
  (tabs, sortBy) => sortTabs(sortBy, tabs)
);

// factories to create selectors
// usage - memoize results

export const createSelectTabsByGroupId = () =>
  createSelector(
    [selectTabsRecord, selectSortBy, (_: AppState, groupId: number) => groupId],
    (tabs, sortBy, groupId) => {
      if (isNaN(groupId)) return [];
      const filteredTabs = Object.values(tabs).filter(
        (tab) => tab.groupId === groupId
      );
      return sortTabs(sortBy, filteredTabs);
    }
  );

export const createSelectNumberOfTabsInGroup = () =>
  createSelector(
    [selectTabsRecord, (_: AppState, groupId: number) => groupId],
    (tabs, groupId) => {
      if (isNaN(groupId)) return 0;
      return Object.values(tabs).filter((tab) => tab.groupId === groupId)
        .length;
    }
  );
