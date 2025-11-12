import { useEffect, useRef } from "react";

export function useDrop(callback: (data: string) => void) {
  const dropRef = useRef<HTMLLIElement | null>(null);

  useEffect(() => {
    const node = dropRef.current;
    if (!node) return;

    function handleDrop(e: DragEvent) {
      e.preventDefault();
      const data = e.dataTransfer?.getData("text/plain");
      if (data) {
        callback(data);
      }
    }

    function handleDragOver(e: DragEvent) {
      // need to have the event for node to be a drop target
      e.preventDefault();
    }

    node.addEventListener("drop", handleDrop);
    node.addEventListener("dragover", handleDragOver);

    return () => {
      node.removeEventListener("drop", handleDrop);
      node.removeEventListener("dragover", handleDragOver);
    };
  }, [callback]);

  return { dropRef };
}
