import { SORT_OPTIONS } from "@components/menus/sortSelect/constants";
import type { Settings, Tab, TabsRecord } from "../types";

/** query chrome tabs and return tab map */
export async function getTabs(): Promise<TabsRecord> {
  const chromeTabs = await chrome.tabs.query({});
  const tabsRecord: TabsRecord = {};
  chromeTabs.forEach((tab) => {
    if (tab.id !== undefined) {
      tabsRecord[tab.id] = tab;
    }
  });
  return tabsRecord;
}

/** Sorts tab or tab group by title property A to Z */
export function sortByTitleAtoZ<T extends { title?: string }>(arg: T[]): T[] {
  return arg.slice().sort((a, b) => {
    const titleA = (a.title || "").toLowerCase();
    const titleB = (b.title || "").toLowerCase();
    return titleA.localeCompare(titleB);
  });
}

/** Sorts tab or tab group by title property Z to A */
export function sortByTitleZtoA<T extends { title?: string }>(arg: T[]): T[] {
  return arg.slice().sort((a, b) => {
    const titleA = (a.title || "").toLowerCase();
    const titleB = (b.title || "").toLowerCase();
    return titleB.localeCompare(titleA);
  });
}

/** Sorts tabs by the lastAccessed property newest first */
function sortTabsByLastAccessedDescending(tabs: Tab[]) {
  return tabs
    .slice()
    .sort((a, b) => (b.lastAccessed || 0) - (a.lastAccessed || 0));
}

/** Sorts tabs by the lastAccessed property oldest first */
function sortTabsByLastAccessedAscending(tabs: Tab[]) {
  return tabs
    .slice()
    .sort((a, b) => (a.lastAccessed || 0) - (b.lastAccessed || 0));
}

export function sortTabs(sortValue: Settings["sortBy"], tabs: Tab[]) {
  if (!sortValue || !tabs.length) return tabs;
  switch (sortValue) {
    case SORT_OPTIONS.A_TO_Z:
      return sortByTitleAtoZ(tabs);
    case SORT_OPTIONS.Z_TO_A:
      return sortByTitleZtoA(tabs);
    case SORT_OPTIONS.RECENT:
      return sortTabsByLastAccessedDescending(tabs);
    case SORT_OPTIONS.OLDEST:
      return sortTabsByLastAccessedAscending(tabs);
    default:
      return tabs;
  }
}
