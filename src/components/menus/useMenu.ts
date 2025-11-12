import { useCallback, useEffect, useId, useRef, useState } from "react";
import { useOutsideClick } from "@src/hooks/useOutsideClick";
import { MENU_HEIGHT, MENU_WIDTH } from "./moreButton/constants";
import type { OnContextMenuRef, PopupPosition } from "./moreButton/types";

export function useMenu(onContextMenuRef?: OnContextMenuRef) {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  /** used to assign a unique identifier */
  const id = useId();
  /** used to attach to list so we can listen to outside click events */
  const listRef = useRef<HTMLUListElement | null>(null);
  const popupPosition = useRef<Partial<PopupPosition>>({});

  // handle adding and removing keydown event
  useEffect(() => {
    if (!isOpen || !listRef.current) return;

    const buttons = listRef.current.querySelectorAll("button");
    if (!buttons.length) return;

    const handleKeydown = handleMenuKeydown(buttons, setIsOpen);

    document.addEventListener("keydown", handleKeydown);
    return () => {
      document.removeEventListener("keydown", handleKeydown);
    };
  }, [isOpen]);

  const handleOpen = useCallback((e: React.MouseEvent) => {
    const viewportHeight = window.innerHeight;
    const willOverflowBottom = e.clientY + MENU_HEIGHT > viewportHeight;

    popupPosition.current = {
      top: willOverflowBottom ? MENU_HEIGHT * -1 : 0,
    };

    setIsOpen(true);
  }, []);

  const handleContextMenu = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    // check vertical overflow assign y-axis
    const willOverflowBottom = e.clientY + MENU_HEIGHT > viewportHeight;
    const top = willOverflowBottom ? e.clientY - MENU_HEIGHT : e.clientY;

    // check horizontal overflow assign x-axis
    const willOverflowRight = e.clientX + MENU_WIDTH > viewportWidth;
    const left = willOverflowRight ? e.clientX - MENU_WIDTH : e.clientX;

    popupPosition.current = {
      position: "fixed",
      top: top,
      left: left,
      right: "unset",
    };

    setIsOpen(true);
  }, []);

  // attach handleContextMenu to a ref so parent can call it from onContextMenu
  useEffect(() => {
    if (!onContextMenuRef) return;
    onContextMenuRef.current = handleContextMenu;
  }, [onContextMenuRef, handleContextMenu]);

  const handleClose = useCallback(() => {
    popupPosition.current = {};
    setIsOpen(false);
  }, []);

  useOutsideClick(listRef, handleClose, isOpen);

  return {
    isOpen,
    id,
    listRef,
    popupPosition,
    handleOpen,
    handleClose,
    handleContextMenu,
  };
}

function handleMenuKeydown(
  buttons: NodeListOf<HTMLButtonElement>,
  closeMenu: (arg: boolean) => void
) {
  // use -1 as initial no selection
  let index = -1;

  return (e: KeyboardEvent) => {
    if (e.key === "Escape" || e.key === "Tab") {
      closeMenu(false);
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      index = index >= buttons.length - 1 ? 0 : index + 1;
      buttons[index].focus();
      return;
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      index = index <= 0 ? buttons.length - 1 : index - 1;
      buttons[index].focus();
      return;
    }
  };
}
