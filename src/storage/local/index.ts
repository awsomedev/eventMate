import events from "@/assets/data/events.json";
import updates from "@/assets/data/event_updates.json";

export type EventRecord = {
  id: string;
  title: string;
  startAt: string;
  endAt: string;
  venueName: string;
  latitude: number;
  longitude: number;
  description: string;
  imageUrl: string;
  updatedAt: string;
};

export function getAllEvents(): EventRecord[] {
  return events as unknown as EventRecord[];
}

export function getAllUpdates(): EventRecord[] {
  return updates as unknown as EventRecord[];
}

export function getEventById(id: string): EventRecord | undefined {
  const all = getAllEvents();
  return all.find((e) => e.id === id);
}

export async function saveDraft(_draft: EventRecord): Promise<void> {
  return Promise.resolve();
}

export async function updateDraft(
  _id: string,
  _draft: EventRecord
): Promise<void> {
  return Promise.resolve();
}
