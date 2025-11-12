import { SORT_OPTIONS } from "@components/menus/sortSelect/constants";
import type { Group, GroupsRecord, Settings, Tab } from "../types";
import { sortByTitleAtoZ, sortByTitleZtoA } from "@store/tabs/utils";

/** query chrome tabGroups and return tabGroup map */
export async function getGroups(): Promise<GroupsRecord> {
  const chromeTabGroups = await chrome.tabGroups.query({});
  const groupRecord: GroupsRecord = {};
  chromeTabGroups.forEach((group) => {
    groupRecord[group.id.toString()] = group;
  });
  return groupRecord;
}

/**
 * utility function to create a map of groupIds and newest lastAccessed tab belonging to group.
 * used to sort tab groups by what tab was last accessed
 */
function getGroupsLastAccessedTabMap(tabs: Tab[]): Record<number, number> {
  const accessedMap: Record<number, number> = {};

  for (const tab of tabs) {
    if (tab.lastAccessed === undefined) {
      continue;
    }

    const current = accessedMap[tab.groupId];

    if (current === undefined || tab.lastAccessed > current) {
      accessedMap[tab.groupId] = tab.lastAccessed;
    }
  }

  return accessedMap;
}

/** Sorts tabGroups by the lasest focused tab. latest first */
function sortGroupByLatestViewed(tabs: Tab[], groups: Group[]): Group[] {
  const accessedMap = getGroupsLastAccessedTabMap(tabs);

  return groups.sort(
    (a, b) => (accessedMap[b.id] ?? 0) - (accessedMap[a.id] ?? 0)
  );
}

/** Sorts tabGroups by the latest focused tab. latest last */
function sortGroupByOldestViewed(tabs: Tab[], groups: Group[]): Group[] {
  const accessedMap = getGroupsLastAccessedTabMap(tabs);

  return groups.sort(
    (a, b) => (accessedMap[a.id] ?? Infinity) - (accessedMap[b.id] ?? Infinity)
  );
}

export function sortGroups(
  sortValue: Settings["sortBy"],
  tabs: Tab[],
  groups: Group[]
) {
  if (!sortValue || !groups.length) return groups;
  switch (sortValue) {
    case SORT_OPTIONS.A_TO_Z:
      return sortByTitleAtoZ(groups);
    case SORT_OPTIONS.Z_TO_A:
      return sortByTitleZtoA(groups);
    case SORT_OPTIONS.RECENT:
      return sortGroupByLatestViewed(tabs, groups);
    case SORT_OPTIONS.OLDEST:
      return sortGroupByOldestViewed(tabs, groups);
    default:
      return groups;
  }
}

export function resolveGroupTitle(groupsRecord: GroupsRecord, groupId: number) {
  if (isNaN(groupId)) return;
  if (groupId === chrome.tabGroups.TAB_GROUP_ID_NONE) return "All tabs";
  const group = groupsRecord[groupId];
  // group doesn't exist
  if (!group) return;
  // group title is undefined return default title
  return group.title ?? "Unnamed Group";
}
