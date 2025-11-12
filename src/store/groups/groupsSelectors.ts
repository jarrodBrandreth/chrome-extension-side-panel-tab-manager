import { createSelector } from "@reduxjs/toolkit";
import { resolveGroupTitle, sortGroups } from "./utils";
import { selectSortBy } from "@store/settings/settingsSelectors";
import { selectGroupedTabs } from "@store/tabs/tabsSelectors";
import type { AppState } from "@store/types";

export const selectGroupsRecord = (state: AppState) =>
  state.groupsState.groupsRecord;

const selectAllGroups = createSelector([selectGroupsRecord], (groups) =>
  Object.values(groups)
);

export const selectAllGroupsSorted = createSelector(
  [selectAllGroups, selectSortBy, selectGroupedTabs],
  (groups, sortBy, tabs) => {
    return sortGroups(sortBy, tabs, groups);
  }
);

// factories to create selectors
// memoize results in usage
export const createSelectGroupById = () =>
  createSelector(
    [selectGroupsRecord, (_: AppState, groupId: number) => groupId],
    (groups, groupdId) => groups[groupdId]
  );

export const createSelectGroupTitleById = () =>
  createSelector(
    [selectGroupsRecord, (_: AppState, groupId: number) => groupId],
    resolveGroupTitle
  );
