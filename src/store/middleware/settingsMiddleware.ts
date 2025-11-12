import { createListenerMiddleware, isAnyOf } from "@reduxjs/toolkit";
import { toggleShowCompact, updateSortBy } from "@store/settings/settingsSlice";
import { logError } from "@src/logger";
import type { AppState } from "@store/types";
import { setSettings } from "@store/settings/utils";

const settingsListener = createListenerMiddleware();

settingsListener.startListening({
  matcher: isAnyOf(updateSortBy, toggleShowCompact),
  effect: async (_, listenerApi) => {
    const state = listenerApi.getState() as AppState;
    const { showCompact, sortBy } = state.settings;

    try {
      await setSettings({ showCompact, sortBy });
    } catch (error) {
      logError("Failed to sync settings to Chrome storage", error);
    }
  },
});

export const settingsListenerMiddleware = settingsListener.middleware;
