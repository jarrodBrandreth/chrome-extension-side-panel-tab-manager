import { IndeterminateIcon } from "@components/Icon";

export function TabIcon({ favicon, title }: TabIconProps) {
  return favicon ? (
    <img src={favicon} alt={`drag image for ${title || "unknown"}`} />
  ) : (
    <IndeterminateIcon />
  );
}

interface TabIconProps {
  favicon?: string;
  title?: string;
}
