import styles from "../panelItem.module.css";

export function VisualViewInfo({ url, groupLabel }: VisualViewInfoProps) {
  const hostname = url && new URL(url).hostname;

  return (
    <span className={styles.text}>
      {hostname && <span>{hostname}</span>}
      {groupLabel && <span> - {groupLabel}</span>}
    </span>
  );
}

interface VisualViewInfoProps {
  url?: string;
  groupLabel?: string;
}
