import { useCallback } from "react";
import { useAppDispatch, useAppSelector } from "@store";
import { selectSortBy } from "@store/settings/settingsSelectors";
import { updateSortBy } from "@store/settings/settingsSlice";
import type { Settings } from "@store/types";
import { useMenu } from "@components/menus/useMenu";
import { FilterIcon, CheckIcon } from "@components/Icon";
import { IconButton } from "@components/Icon/iconButton";
import type { SortValue } from "./types";
import {
  SORT_SELECT_OPTIONS,
  SORT_SELECT_LABEL_MAP,
  SORT_OPTIONS,
} from "./constants";
import styles from "../menus.module.css";

export function SortSelect() {
  const sortBy = useAppSelector(selectSortBy);
  const dispatch = useAppDispatch();
  const { isOpen, id, listRef, handleOpen, handleClose } = useMenu();

  const handleSortBy = useCallback(
    (value: Settings["sortBy"]) => {
      dispatch(updateSortBy(value));
    },
    [dispatch]
  );

  const label = sortBy ? SORT_SELECT_LABEL_MAP[sortBy] : "";

  return (
    <div className={styles.component_container}>
      <label id={id} className={styles.selection_label}>
        {label}
      </label>
      <IconButton
        className={styles.trigger_button}
        buttonProps={{
          "aria-haspopup": "listbox",
          "aria-expanded": isOpen,
          "aria-labelledby": id,
          title: "Organize",
        }}
        Icon={FilterIcon}
        onClick={handleOpen}
      />
      {isOpen && (
        <div className={styles.options_overlay}>
          <ul ref={listRef} role="listbox" className={styles.options_container}>
            {(Object.keys(SORT_OPTIONS) as SortValue[]).map((option) => {
              const isSelected = sortBy === option;
              return (
                <li
                  className={styles.option}
                  role="option"
                  aria-selected={isSelected}
                  key={option}
                >
                  <button
                    onClick={() => {
                      handleSortBy(option);
                      handleClose();
                    }}
                  >
                    <span className={styles.selected}>
                      {isSelected && <CheckIcon />}
                    </span>
                    <span className={styles.option_label}>
                      {SORT_SELECT_OPTIONS[option]}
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
