declare const __DEV__: boolean;

export function log(...args: unknown[]) {
  if (__DEV__) console.log(...args);
}

export function logWarn(...args: unknown[]) {
  if (__DEV__) console.warn(...args);
}

export function logError(...args: unknown[]) {
  if (__DEV__) console.error(...args);
}
