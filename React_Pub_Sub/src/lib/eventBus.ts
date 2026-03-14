// eventBus.ts

import type { CartItem, EventHandler } from "../types";
import { crossTabChannel } from "./broadcast";
// Map<EventName, Set<EventHandler>>
const listeners: Map<string, Set<EventHandler>> = new Map();

export const eventBus = {
  // ---- SUBSCRIBE ----
  subscribe(eventName: string, handler: EventHandler) {
    if (!listeners.has(eventName)) {
      listeners.set(eventName, new Set<EventHandler>());
    }

    listeners.get(eventName)!.add(handler);

    // return unsubscribe function
    return () => {
      listeners.get(eventName)?.delete(handler);
    };
  },

  // ---- PUBLISH ----
  publish(
    eventName: string,
    payload: CartItem,
    { broadcast = true }: { broadcast?: boolean } = {},
  ) {
    listeners.get(eventName)?.forEach((handler) => {
      handler(payload);
    });

    // cross-tab broadcast
    if (broadcast) {
      crossTabChannel.postMessage({ eventName, payload });
    }
  },
};
