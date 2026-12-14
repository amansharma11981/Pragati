"use client";

import * as React from "react";

const emptySubscribe = () => () => {};

export function useIsClient(): boolean {
  return React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
}
