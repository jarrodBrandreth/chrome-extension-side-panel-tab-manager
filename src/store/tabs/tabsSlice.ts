import { isFlatEqual } from "@src/utils";
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { tabsExtraReducers } from "@store/tabs/tabsExtraReducers";
import type { ReplacedTabPayload, Tab, TabsState } from "@store/types";

const initialState: TabsState = {
  loading: false,
  tabsRecord: {},
};

const tabsSlice = createSlice({
  name: "tabs",
  initialState,
  reducers: {
    addSingleTab: (state, { payload }: PayloadAction<Tab>) => {
      if (payload.id) {
        state.tabsRecord[payload.id] = payload;
      }
    },
    removeSingleTab: (state, action: PayloadAction<number>) => {
      delete state.tabsRecord[action.payload];
    },
    replaceTabId: (state, { payload }: PayloadAction<ReplacedTabPayload>) => {
      // check if exists first
      if (state.tabsRecord[payload.removedTabId]) {
        const value = {
          ...state.tabsRecord[payload.removedTabId],
          id: payload.newTabId,
        };
        state.tabsRecord[payload.newTabId] = value;
        delete state.tabsRecord[payload.removedTabId];
      }
    },
    updateTab: (state, { payload }: PayloadAction<Tab>) => {
      if (payload.id) {
        const currentValue = state.tabsRecord[payload.id];
        // first check if was already updated optimistically to avoid un necessary state update
        if (!isFlatEqual(currentValue, payload)) {
          state.tabsRecord[payload.id] = payload;
        }
      }
    },
    updateTabLastAccessed: (state, action: PayloadAction<number>) => {
      const tab = state.tabsRecord[action.payload];
      if (tab) {
        tab.lastAccessed = Date.now();
      }
    },
  },
  extraReducers: tabsExtraReducers,
});

export const tabsReducer = tabsSlice.reducer;
export const {
  addSingleTab,
  removeSingleTab,
  replaceTabId,
  updateTab,
  updateTabLastAccessed,
} = tabsSlice.actions;
