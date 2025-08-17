import { useMemo } from "react";
import { EventRecord, getAllEvents, getAllUpdates } from "@/src/storage/local";

export type EventVm = EventRecord & { isUpdated: boolean };

export function useAllEventsViewModel() {
  return useMemo(() => {
    const events = getAllEvents();
    const updates = getAllUpdates();

    const updatesMap = new Map<string, string>();
    for (const u of updates) {
      updatesMap.set(u.id, u.updatedAt);
    }

    const updatedIds = new Set<string>();
    for (const e of events) {
      const updAt = updatesMap.get(e.id);
      if (
        updAt &&
        new Date(updAt).getTime() > new Date(e.updatedAt).getTime()
      ) {
        updatedIds.add(e.id);
      }
    }

    const sorted: EventVm[] = [...events]
      .sort(
        (a, b) => new Date(a.startAt).getTime() - new Date(b.startAt).getTime()
      )
      .map((e) => ({ ...e, isUpdated: updatedIds.has(e.id) }));

    return {
      events: sorted,
      updatedIds,
    };
  }, []);
}
