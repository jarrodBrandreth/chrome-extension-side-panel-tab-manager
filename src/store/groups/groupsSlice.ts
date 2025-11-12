import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { groupsExtraReducers } from "@store/groups/groupsExtraReducers";
import type { GroupsState } from "@store/types";

const initialState: GroupsState = {
  loading: false,
  groupsRecord: {},
};

const groupsSlice = createSlice({
  name: "groups",
  initialState,
  reducers: {
    addSingleGroup: (
      state,
      action: PayloadAction<chrome.tabGroups.TabGroup>
    ) => {
      state.groupsRecord[action.payload.id] = action.payload;
    },
    deleteGroup: (state, action: PayloadAction<number>) => {
      delete state.groupsRecord[action.payload];
    },
    ungroupGroup: (state, action: PayloadAction<number>) => {
      delete state.groupsRecord[action.payload];
    },
    updateGroup: (state, action: PayloadAction<chrome.tabGroups.TabGroup>) => {
      state.groupsRecord[action.payload.id] = action.payload;
    },
  },
  extraReducers: groupsExtraReducers,
});

export const { addSingleGroup, deleteGroup, ungroupGroup, updateGroup } =
  groupsSlice.actions;
export const groupsReducer = groupsSlice.reducer;
