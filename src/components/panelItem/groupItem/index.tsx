import { useCallback } from "react";
import { useNavigate } from "react-router";
import { useAppDispatch } from "@store";
import type { Group } from "@store/types";
import {
  deleteGroupThunk,
  ungroupGroupThunk,
} from "@store/groups/groupsThunks";
import { GroupInfoLink } from "@components/panelItem/groupItem/groupInfoLink";
import { MoreButton } from "@components/menus/moreButton";
import { GROUP_ACTIONS, GROUP_OPTIONS } from "./constants";
import { DRAG_ID_PREFIX } from "../tabItem/constants";
import { groupTabThunk } from "@src/store/tabs/tabsThunks";
import { useDrop } from "../hooks/useDrop";
import styles from "../panelItem.module.css";

export function GroupItem({ group }: GroupProps) {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const handleDropData = useCallback(
    (data: string) => {
      if (data.startsWith(DRAG_ID_PREFIX)) {
        const tabIdString = data.replace(DRAG_ID_PREFIX, "");
        void dispatch(
          groupTabThunk({ tabId: Number(tabIdString), newGroupId: group.id })
        );
      }
    },
    [dispatch, group.id]
  );
  const { dropRef } = useDrop(handleDropData);

  const handleGroupMoreOptions = useCallback(
    (option: keyof typeof GROUP_ACTIONS) => {
      switch (option) {
        case GROUP_ACTIONS.VIEW_GROUP:
          void navigate(`group/${group.id.toString()}`);
          break;
        case GROUP_ACTIONS.UNGROUP:
          void dispatch(ungroupGroupThunk(group.id));
          break;
        case GROUP_ACTIONS.DELETE_GROUP:
          void dispatch(deleteGroupThunk(group.id));
          break;
        default:
          break;
      }
    },
    [dispatch, navigate, group]
  );

  return (
    <li ref={dropRef} className={styles.panel_item}>
      <GroupInfoLink id={group.id} title={group.title} />
      <MoreButton<keyof typeof GROUP_ACTIONS>
        label="more group options"
        additionalClassname={styles.more_options_button}
        options={GROUP_OPTIONS}
        handleSelect={handleGroupMoreOptions}
      />
    </li>
  );
}

interface GroupProps {
  group: Group;
}
