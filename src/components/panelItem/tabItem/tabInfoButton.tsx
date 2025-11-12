import { useAppSelector } from "@store";
import { selectShowCompact } from "@store/settings/settingsSelectors";
import { resolveClassName } from "@src/utils";
import { TabIcon } from "@components/panelItem/tabItem/tabIcon";
import { VisualViewInfo } from "@components/panelItem/tabItem/visualViewInfo";
import styles from "../panelItem.module.css";

export function TabInfoButton({
  favicon,
  title,
  url,
  groupLabel,
  ...props
}: TabInfoButtonProps) {
  const showCompact = useAppSelector(selectShowCompact);

  return (
    <button
      title={title}
      className={resolveClassName(
        styles.content,
        styles.tab_button_link,
        showCompact && styles.compact
      )}
      {...props}
    >
      <span className={styles.icon_container}>
        <TabIcon favicon={favicon} title={title} />
      </span>

      <p className={styles.text_container}>
        <span className={`${styles.title} ${styles.text}`}>{title}</span>
        {!showCompact && <VisualViewInfo url={url} groupLabel={groupLabel} />}
      </p>
    </button>
  );
}

interface TabInfoButtonProps extends React.HTMLAttributes<HTMLButtonElement> {
  favicon?: string;
  title?: string;
  url?: string;
  groupLabel?: string;
}
