import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Toast, ToastsState } from "@store/types";

const initialState: ToastsState = { toast: null };

const toastsSlice = createSlice({
  name: "toasts",
  initialState,
  reducers: {
    addToast: (state, { payload }: PayloadAction<Toast>) => {
      state.toast = payload;
    },
    removeToast: (state) => {
      state.toast = null;
    },
  },
});

export const toastsReducer = toastsSlice.reducer;
export const { addToast, removeToast } = toastsSlice.actions;
