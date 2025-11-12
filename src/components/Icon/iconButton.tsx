import { resolveClassName } from "@src/utils";
import type { IconProps } from "@components/Icon/iconWrapper";
import styles from "./iconButton.module.css";

export function IconButton({
  className,
  buttonProps,
  Icon,
  iconProps,
  onClick,
}: IconButtonProps) {
  return (
    <button
      {...buttonProps}
      className={resolveClassName(styles.icon_button, className)}
      onClick={onClick}
    >
      <Icon {...iconProps} />
    </button>
  );
}

interface IconButtonProps {
  className?: string;
  buttonProps?: React.ButtonHTMLAttributes<HTMLButtonElement>;
  Icon: React.ElementType;
  iconProps?: Partial<IconProps>;
  onClick: React.MouseEventHandler<HTMLButtonElement>;
}
