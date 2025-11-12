import { useEffect } from "react";
import { fetchGroupsThunk } from "@store/groups/groupsThunks";
import { fetchSettingsThunk } from "@store/settings/settingsSlice";
import { useAppDispatch } from "@store";
import { fetchTabsThunk } from "@store/tabs/tabsThunks";

export function usePopulateAppState() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    void dispatch(fetchTabsThunk());
    void dispatch(fetchGroupsThunk());
    void dispatch(fetchSettingsThunk());
  }, [dispatch]);
}
