import type { UndoActions } from "@src/store/types";

export type UndoHandlers = {
  [K in keyof UndoActions]: (args: UndoActions[K]) => void | Promise<void>;
};

export type HandleUndo = <K extends keyof UndoActions>(
  undoData: { action: K; args: UndoActions[K] } | undefined
) => void;
