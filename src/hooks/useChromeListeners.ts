import { useEffect } from "react";
import { useAppDispatch } from "@store";
import type { AppDispatch } from "@src/store/types";
import {
  addSingleTab,
  removeSingleTab,
  replaceTabId,
  updateTab,
} from "@src/store/tabs/tabsSlice";
import {
  addSingleGroup,
  deleteGroup,
  updateGroup,
} from "@src/store/groups/groupsSlice";

export function useChromeListeners() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    const listenersCleanup = setupChromeListeners(dispatch);
    return () => {
      listenersCleanup();
    };
  }, [dispatch]);
}

/** main chrome events to update panel state */
function setupChromeListeners(dispatch: AppDispatch) {
  const onCreated = (tab: chrome.tabs.Tab) => {
    dispatch(addSingleTab(tab));
  };

  const onRemoved = (tabId: number) => {
    dispatch(removeSingleTab(tabId));
  };

  // fires from chrome prerendering event
  // changes tabId so we need to replace removedTabId with newtabId
  // other data will be handled onUpdated
  const onReplaced = (newTabId: number, removedTabId: number) => {
    dispatch(replaceTabId({ newTabId, removedTabId }));
  };

  const onUpdated = (
    _: number,
    changeInfo: chrome.tabs.OnUpdatedInfo,
    tab: chrome.tabs.Tab
  ) => {
    // check change info properties against properties we care about
    const shouldSendUpdatedInfo = Object.keys(changeInfo).some((changedKey) =>
      ["faviconUrl", "groupId", "title", "url"].includes(changedKey)
    );

    if (shouldSendUpdatedInfo && tab.id !== undefined) {
      dispatch(updateTab(tab));
    }
  };

  const onGroupCreated = (group: chrome.tabGroups.TabGroup) => {
    dispatch(addSingleGroup(group));
  };

  const onGroupRemoved = (group: chrome.tabGroups.TabGroup) => {
    dispatch(deleteGroup(group.id));
  };

  const onGroupUpdated = (group: chrome.tabGroups.TabGroup) => {
    dispatch(updateGroup(group));
  };

  chrome.tabs.onCreated.addListener(onCreated);
  chrome.tabs.onRemoved.addListener(onRemoved);
  chrome.tabs.onReplaced.addListener(onReplaced);
  chrome.tabs.onUpdated.addListener(onUpdated);

  chrome.tabGroups.onCreated.addListener(onGroupCreated);
  chrome.tabGroups.onRemoved.addListener(onGroupRemoved);
  chrome.tabGroups.onUpdated.addListener(onGroupUpdated);

  // return a function thats removes the listeners
  return () => {
    chrome.tabs.onCreated.removeListener(onCreated);
    chrome.tabs.onRemoved.removeListener(onRemoved);
    chrome.tabs.onReplaced.removeListener(onReplaced);
    chrome.tabs.onUpdated.removeListener(onUpdated);

    chrome.tabGroups.onCreated.removeListener(onGroupCreated);
    chrome.tabGroups.onRemoved.removeListener(onGroupRemoved);
    chrome.tabGroups.onUpdated.removeListener(onGroupUpdated);
  };
}
