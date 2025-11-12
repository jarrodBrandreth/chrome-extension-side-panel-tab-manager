import { useEffect, useRef } from "react";

/** a hook that triggers a callback on click and context menu if outside ref */
export function useOutsideClick(
  elementRef: React.RefObject<HTMLElement | null>,
  callback: () => void,
  shouldListen: boolean
) {
  const hasStartedListening = useRef(false);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    if (!shouldListen) {
      return;
    }

    function handleOutsideClick(e: MouseEvent) {
      if (!hasStartedListening.current) return;

      if (
        elementRef.current &&
        !elementRef.current.contains(e.target as Node)
      ) {
        callback();
      }
    }

    // delay listener setup to next event loop
    timeoutRef.current = window.setTimeout(() => {
      hasStartedListening.current = true;
      document.addEventListener("click", handleOutsideClick);
      document.addEventListener("contextmenu", handleOutsideClick);
    }, 0);

    return () => {
      // cleanup timeout and listener
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      hasStartedListening.current = false;
      document.removeEventListener("click", handleOutsideClick);
      document.addEventListener("contextmenu", handleOutsideClick);
    };
  }, [elementRef, callback, shouldListen]);
}
