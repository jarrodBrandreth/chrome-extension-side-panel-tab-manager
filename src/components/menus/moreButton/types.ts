export type OnContextMenuRef = React.RefObject<(e: React.MouseEvent) => void>;

export interface MoreButtonProps<T extends string> {
  label: string;
  options: Partial<Record<T, string>>;
  additionalClassname: string;
  onContextMenuRef?: OnContextMenuRef;
  handleSelect: (value: T) => void;
}

export type PopupPosition = {
  position: React.CSSProperties["position"];
  top: React.CSSProperties["top"];
  left: React.CSSProperties["left"];
  right: React.CSSProperties["right"];
};
