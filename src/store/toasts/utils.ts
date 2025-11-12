import type { AppState } from "@store/types";
import { addToast } from "./toastsSlice";
import { fetchGroupsThunk } from "@store/groups/groupsThunks";
import { fetchTabsThunk } from "@store/tabs/tabsThunks";
import type { ThunkDispatch, UnknownAction } from "@reduxjs/toolkit";

export function handleSync(
  dispatch: ThunkDispatch<AppState, unknown, UnknownAction>,
  message: string
): void {
  dispatch(addToast({ message, type: "error" }));
  // fetch data again to resync panel
  void dispatch(fetchTabsThunk());
  void dispatch(fetchGroupsThunk());
}
