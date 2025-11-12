import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import { getSettings } from "./utils";
import type { Settings, SettingsState } from "@store/types";
import { SORT_OPTIONS } from "@components/menus/sortSelect/constants";

export const DEFAULT_SETTINGS: Settings = {
  sortBy: SORT_OPTIONS.A_TO_Z,
  showCompact: false,
};

const initialState: SettingsState = {
  loading: true,
  showCompact: undefined,
  sortBy: undefined,
};

const settingsSlice = createSlice({
  name: "settings",
  initialState,
  reducers: {
    toggleShowCompact: (state) => {
      state.showCompact = !state.showCompact;
    },
    updateSortBy: (state, action: PayloadAction<SettingsState["sortBy"]>) => {
      state.sortBy = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSettingsThunk.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchSettingsThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.showCompact = action.payload.showCompact;
        state.sortBy = action.payload.sortBy;
      })
      .addCase(fetchSettingsThunk.rejected, (state) => {
        state.loading = false;
      });
  },
});

export const { toggleShowCompact, updateSortBy } = settingsSlice.actions;
export const settingsReducer = settingsSlice.reducer;

export const fetchSettingsThunk = createAsyncThunk<Settings, void>(
  "settings/fetchSettings",
  async () => {
    try {
      const settings = await getSettings();
      return settings ?? DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  }
);
