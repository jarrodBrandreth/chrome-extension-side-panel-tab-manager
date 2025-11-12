export const SORT_OPTIONS = {
  A_TO_Z: "A_TO_Z",
  Z_TO_A: "Z_TO_A",
  RECENT: "RECENT",
  OLDEST: "OLDEST",
} as const;

export const SORT_SELECT_OPTIONS = {
  [SORT_OPTIONS.A_TO_Z]: "Sort A to Z",
  [SORT_OPTIONS.Z_TO_A]: "Sort Z to A",
  [SORT_OPTIONS.RECENT]: "Sort by recently viewed",
  [SORT_OPTIONS.OLDEST]: "Sort by oldest viewed",
} as const;

export const SORT_SELECT_LABEL_MAP = {
  [SORT_OPTIONS.A_TO_Z]: "A to Z",
  [SORT_OPTIONS.Z_TO_A]: "Z to A",
  [SORT_OPTIONS.RECENT]: "Recent",
  [SORT_OPTIONS.OLDEST]: "Oldest",
};
