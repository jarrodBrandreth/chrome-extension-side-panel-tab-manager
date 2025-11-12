import type { ActionReducerMapBuilder } from "@reduxjs/toolkit";
import type { GroupsState } from "@store/types";
import { fetchGroupsThunk } from "@store/groups/groupsThunks";

export const groupsExtraReducers = (
  builder: ActionReducerMapBuilder<GroupsState>
) => {
  builder
    .addCase(fetchGroupsThunk.pending, (state) => {
      state.loading = true;
    })
    .addCase(fetchGroupsThunk.fulfilled, (state, action) => {
      state.loading = false;
      state.groupsRecord = action.payload;
    })
    .addCase(fetchGroupsThunk.rejected, (state) => {
      state.loading = false;
    });
};
