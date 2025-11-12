import { selectAllGroupsSorted } from "@store/groups/groupsSelectors";
import { selectAllTabsSorted } from "@store/tabs/tabsSelectors";
import { useAppSelector } from "@store";
import type { Tab } from "@store/types";

export function useSearchResults(query: string, groupId?: number) {
  const tabs = useAppSelector(selectAllTabsSorted);
  const groups = useAppSelector(selectAllGroupsSorted);

  const queryString = query.toLocaleLowerCase();

  const tabsInGroupResults: Tab[] = [];
  const tabsResults: Tab[] = [];

  for (const tab of tabs) {
    const titleMatch = tab.title?.toLowerCase().includes(queryString);
    const urlMatch = tab.url?.toLowerCase().includes(queryString);

    if (titleMatch || urlMatch) {
      if (groupId !== undefined && tab.groupId === groupId) {
        tabsInGroupResults.push(tab);
      } else {
        tabsResults.push(tab);
      }
    }
  }

  const groupsResults = Object.values(groups).filter(
    (group) =>
      group.title?.toLocaleLowerCase().includes(queryString) &&
      (groupId === undefined || group.id !== groupId)
  );

  const noResults =
    tabsInGroupResults.length === 0 &&
    tabsResults.length === 0 &&
    groupsResults.length === 0;

  return {
    tabsResults,
    groupsResults,
    tabsInGroupResults,
    noResults,
  };
}
