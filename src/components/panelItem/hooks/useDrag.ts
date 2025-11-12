import { useEffect, useRef } from "react";

export function useDrag(data: string) {
  const dragImageRef = useRef<HTMLDivElement | null>(null);
  const draggableRef = useRef<HTMLLIElement | null>(null);

  useEffect(() => {
    const node = draggableRef.current;
    if (!node) return;

    function handleDrag(e: DragEvent) {
      e.dataTransfer?.setData("text/plain", data);
      if (dragImageRef.current) {
        e.dataTransfer?.setDragImage(dragImageRef.current, 90, 30);
      }
    }
    node.draggable = true;
    node.addEventListener("dragstart", handleDrag);

    return () => {
      node.removeEventListener("dragstart", handleDrag);
      node.draggable = false;
    };
  }, [data]);

  return { draggableRef, dragImageRef };
}
