import { MoreIcon } from "@components/Icon";
import { useMenu } from "@components/menus/useMenu";
import { IconButton } from "@components/Icon/iconButton";
import type { MoreButtonProps } from "./types";
import styles from "../menus.module.css";

export function MoreButton<const T extends string>({
  label,
  options,
  additionalClassname,
  onContextMenuRef,
  handleSelect,
}: MoreButtonProps<T>) {
  const { isOpen, id, listRef, popupPosition, handleOpen, handleClose } =
    useMenu(onContextMenuRef);

  return (
    <div className={`${styles.component_container} ${additionalClassname}`}>
      <label id={id} className="sr-only">
        {label}
      </label>
      <IconButton
        className={styles.trigger_button}
        buttonProps={{
          "aria-haspopup": "menu",
          "aria-expanded": isOpen,
          "aria-labelledby": id,
          title: "More",
        }}
        Icon={MoreIcon}
        onClick={handleOpen}
      />
      {isOpen && (
        <div
          className={styles.options_overlay}
          style={{
            ...popupPosition.current,
          }}
        >
          <ul ref={listRef} role="menu" className={styles.options_container}>
            {(Object.keys(options) as T[]).map((option) => {
              return (
                <li key={option} className={styles.option} role="menuitem">
                  <button
                    onClick={() => {
                      handleSelect(option);
                      handleClose();
                    }}
                  >
                    <span className={styles.option_label}>
                      {options[option]}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
