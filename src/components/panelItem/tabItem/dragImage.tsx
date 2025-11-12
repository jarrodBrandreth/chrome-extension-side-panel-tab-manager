import { TabIcon } from "@components/panelItem/tabItem/tabIcon";
import styles from "../panelItem.module.css";

export function DragImage({ favicon, title, ref }: DragImageProps) {
  return (
    <div ref={ref} className={styles.drag_image}>
      <div className={styles.drag_icon_container}>
        <TabIcon favicon={favicon} title={title} />
      </div>
      <p className={`${styles.drag_title} ${styles.text}`}>{title}</p>
    </div>
  );
}

interface DragImageProps {
  favicon?: string;
  title?: string;
  ref: React.RefObject<HTMLDivElement | null>;
}
