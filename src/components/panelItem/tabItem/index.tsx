import { useCallback, useRef } from "react";
import { useAppDispatch } from "@store";
import { removeSingleTabThunk, ungroupTabThunk } from "@store/tabs/tabsThunks";
import type { Tab } from "@store/types";
import { getTabOptions, navigateToTab } from "./utils";
import { TabInfoButton } from "@components/panelItem/tabItem/tabInfoButton";
import { DragImage } from "@components/panelItem/tabItem/dragImage";
import { MoreButton } from "@components/menus/moreButton";
import type { OnContextMenuRef } from "@components/menus/moreButton/types";
import { TAB_ACTIONS, DRAG_ID_PREFIX } from "./constants";
import { useDrag } from "../hooks/useDrag";
import styles from "../panelItem.module.css";

export function TabItem({ tab, groupLabel }: TabProps) {
  const dispatch = useAppDispatch();
  const { draggableRef, dragImageRef } = useDrag(`${DRAG_ID_PREFIX}${tab.id}`);
  const onContextMenuRef: OnContextMenuRef = useRef(() => undefined);

  const handleTabMoreOptions = useCallback(
    (option: keyof typeof TAB_ACTIONS) => {
      switch (option) {
        case TAB_ACTIONS.NAVIGATE:
          navigateToTab(tab);
          break;
        case TAB_ACTIONS.DELETE:
          void dispatch(removeSingleTabThunk(tab));
          break;
        case TAB_ACTIONS.UNGROUP:
          if (tab.id) {
            void dispatch(ungroupTabThunk(tab.id));
          }
          break;
        default:
          break;
      }
    },
    [dispatch, tab]
  );

  return (
    <li ref={draggableRef} className={styles.panel_item}>
      <DragImage
        ref={dragImageRef}
        favicon={tab.favIconUrl}
        title={tab.title}
      />
      <TabInfoButton
        favicon={tab.favIconUrl}
        title={tab.title}
        url={tab.url}
        groupLabel={groupLabel}
        onClick={() => navigateToTab(tab)}
        onContextMenu={onContextMenuRef.current}
      />
      <MoreButton<keyof typeof TAB_ACTIONS>
        label="more tab options"
        additionalClassname={styles.more_options_button}
        options={getTabOptions(tab.groupId)}
        handleSelect={handleTabMoreOptions}
        onContextMenuRef={onContextMenuRef}
      />
    </li>
  );
}

interface TabProps {
  tab: Tab;
  groupLabel?: string;
}
