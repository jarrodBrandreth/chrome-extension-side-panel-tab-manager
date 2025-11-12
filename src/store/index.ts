import { configureStore } from "@reduxjs/toolkit";
import {
  type TypedUseSelectorHook,
  useDispatch,
  useSelector,
} from "react-redux";
import { settingsReducer } from "@store/settings/settingsSlice";
import { settingsListenerMiddleware } from "@store/middleware/settingsMiddleware";
import { tabsReducer } from "@store/tabs/tabsSlice";
import { groupsReducer } from "@store/groups/groupsSlice";
import type { AppDispatch, AppState } from "@store/types";
import { toastsReducer } from "./toasts/toastsSlice";

export const store = configureStore({
  reducer: {
    tabsState: tabsReducer,
    groupsState: groupsReducer,
    settings: settingsReducer,
    toasts: toastsReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().prepend(settingsListenerMiddleware),
});

// typed hooks
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<AppState> = useSelector;
