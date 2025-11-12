import type { AppState } from "@store/types";

export const selectSortBy = (state: AppState) => state.settings.sortBy;

export const selectShowCompact = (state: AppState) =>
  state.settings.showCompact;
