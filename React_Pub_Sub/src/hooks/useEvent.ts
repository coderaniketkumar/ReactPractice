// useEvent.js
import { useEffect } from "react";
import { eventBus } from "../lib/eventBus";
import type { EventHandler } from "../types";

export function useEvent(eventName: string, handler: EventHandler) {
  useEffect(() => {
    // subscribe returns the unsubscribe function
    const unsubscribe = eventBus.subscribe(eventName, handler);

    return () => unsubscribe(); // cleanup on unmount
  }, [eventName, handler]);
}
