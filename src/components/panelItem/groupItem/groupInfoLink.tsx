import { useMemo } from "react";
import { Link } from "react-router";
import { FolderIcon } from "@components/Icon";
import { resolveClassName } from "@src/utils";
import { useAppSelector } from "@store";
import { createSelectNumberOfTabsInGroup } from "@store/tabs/tabsSelectors";
import { selectShowCompact } from "@store/settings/settingsSelectors";
import styles from "../panelItem.module.css";

export function GroupInfoLink({ id, title }: GroupInfoLinkProps) {
  const showCompact = useAppSelector(selectShowCompact);

  const selectNumberOfTabsInGroup = useMemo(
    () => createSelectNumberOfTabsInGroup(),
    []
  );

  const numberOfTabsInGroup = useAppSelector((state) =>
    selectNumberOfTabsInGroup(state, id)
  );

  return (
    <Link
      to={`group/${id}`}
      draggable={false}
      title={title}
      className={resolveClassName(
        styles.content,
        styles.group_info_link,
        showCompact && styles.compact
      )}
    >
      <span className={styles.icon_container}>
        <FolderIcon />
        <span className={styles.number_of_tabs}>{numberOfTabsInGroup}</span>
      </span>

      <p className={styles.text_container}>
        <span className={`${styles.title} ${styles.text}`}>
          {title}
          <span
            className={styles.number_of_tabs}
          >{`(${numberOfTabsInGroup})`}</span>
        </span>
      </p>
    </Link>
  );
}

interface GroupInfoLinkProps {
  id: number;
  title?: string;
}
