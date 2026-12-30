"use client";

import { useSyncExternalStore } from "react";
import { progressStore } from "./store";

export const useProgress = () =>
  useSyncExternalStore(
    progressStore.subscribe,
    progressStore.getSnapshot,
    progressStore.getServerSnapshot,
  );
