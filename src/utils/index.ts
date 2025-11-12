/** Compare flat objects to see if there the "same"*/
export function isFlatEqual<T extends object>(a: T, b: T): boolean {
  if (a === b) return true;
  if (!a || !b) return false;

  for (const key in a) {
    if (a[key] !== b[key]) return false;
  }

  // double check if b has any extra properties
  for (const key in b) {
    if (!(key in a)) return false;
  }

  return true;
}

/** removes any false class names */
export function resolveClassName(
  ...classNames: (string | false | undefined)[]
): string {
  return classNames.filter(Boolean).join(" ");
}
