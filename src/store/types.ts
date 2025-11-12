import type { SortValue } from "@components/menus/sortSelect/types";
import type { store } from "@store";

export type Tab = chrome.tabs.Tab;
export type Group = chrome.tabGroups.TabGroup;
export type TabOrGroup = Tab | Group;

export type TabsRecord = Record<string, Tab>;
export type GroupsRecord = Record<string, Group>;

export interface Settings {
  showCompact?: boolean;
  sortBy?: SortValue;
}

export type AppState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export interface GroupsState {
  loading: boolean;
  groupsRecord: GroupsRecord;
}

export interface TabsState {
  loading: boolean;
  tabsRecord: TabsRecord;
}

export interface SettingsState extends Settings {
  loading: boolean;
}

export type ReplacedTabPayload = {
  newTabId: number;
  removedTabId: number;
};

export type UpdateTabGroupIdArgs = { tabId: number; newGroupId: number };

export type UndoActions = {
  undoRemoveSingleTab: { removedTab: Tab; prevGroupInfo: Group };
  undoGroupTab: { tab: Tab; prevGroupInfo: Group };
  undoUngroupTab: { tab: Tab; prevGroupInfo: Group };
  undoUngroupGroup: { tabIds: number[]; prevGroupInfo: Group };
  undoDeleteGroup: { deletedTabs: Tab[]; deletedGroup: Group };
};

type UndoData = {
  [K in keyof UndoActions]: {
    action: K;
    args: UndoActions[K];
  };
}[keyof UndoActions];

export type Toast = {
  message: string;
  type?: "success" | "error";
  data?: TabOrGroup[];
  undoData?: UndoData;
};

export type ToastsState = {
  toast: Toast | null;
};
