"use client";
import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
/** true after hydration — use to render localStorage-backed values without SSR mismatch. */
export function useHydrated() {
  return useSyncExternalStore(subscribe, () => true, () => false);
}
