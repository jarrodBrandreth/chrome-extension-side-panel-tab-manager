import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@store";
import { SORT_OPTIONS } from "@components/menus/sortSelect/constants";
import type { AppDispatch } from "@src/store/types";
import { updateTabLastAccessed } from "@src/store/tabs/tabsSlice";

export function useActiveTabListener() {
  const dispatch = useAppDispatch();
  const sortBy = useAppSelector((state) => state.settings.sortBy);

  useEffect(() => {
    // only need to register onActivated when sorting by 'Recent' or 'Oldest'
    const addListener =
      sortBy === SORT_OPTIONS.RECENT || sortBy === SORT_OPTIONS.OLDEST;
    if (!addListener) return;

    const listenerCleanup = setupOnActivatedListener(dispatch);

    // cleanup listener when not using lastAccessed property to sort
    return () => {
      listenerCleanup();
    };
  }, [sortBy, dispatch]);
}

/** add onActivated when sorting by recent/oldest */
function setupOnActivatedListener(dispatch: AppDispatch) {
  const onActivated = ({ tabId }: chrome.tabs.OnActivatedInfo) => {
    dispatch(updateTabLastAccessed(tabId));
  };
  chrome.tabs.onActivated.addListener(onActivated);

  return () => {
    chrome.tabs.onActivated.removeListener(onActivated);
  };
}
