import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@src/store";
import { removeToast } from "@src/store/toasts/toastsSlice";
import { handleUndo } from "./utils";
import styles from "./toast.module.css";

export function Toast() {
  const toast = useAppSelector((state) => state.toasts.toast);
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (toast) {
      setTimeout(() => dispatch(removeToast()), 2000);
    }
  }, [toast, dispatch]);

  return (
    <>
      {toast && (
        <div className={styles.toast}>
          <div className={styles.content}>
            <p>{toast.message}</p>
            {toast.undoData && (
              <button
                onClick={() => {
                  handleUndo(toast.undoData);
                }}
                className={styles.undo}
              >
                Undo
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
}
