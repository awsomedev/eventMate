import { useCallback, useMemo, useState } from "react";
import type { Event } from "@/src/types/event";

export type DraftEventState = {
  title: string;
  startAt: Date | null;
  endAt: Date | null;
  latitude: string;
  longitude: string;
  venueName: string;
  description: string;
  imageUrl?: string;
};

export function useDraftEventViewModel(initial?: Partial<Event>) {
  const [state, setState] = useState<DraftEventState>({
    title: initial?.title ?? "",
    startAt: initial?.startAt ? new Date(initial.startAt) : null,
    endAt: initial?.endAt ? new Date(initial.endAt) : null,
    latitude: initial?.latitude != null ? String(initial.latitude) : "",
    longitude: initial?.longitude != null ? String(initial.longitude) : "",
    venueName: initial?.venueName ?? "",
    description: initial?.description ?? "",
    imageUrl: initial?.imageUrl,
  });

  const setField = useCallback(
    <K extends keyof DraftEventState>(key: K, value: DraftEventState[K]) => {
      setState((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  const isValid = useMemo(() => {
    if (!state.title.trim()) return false;
    if (!state.startAt || !state.endAt) return false;
    if (state.endAt.getTime() <= state.startAt.getTime()) return false;
    const lat = Number(state.latitude);
    const lng = Number(state.longitude);
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) return false;
    return true;
  }, [state]);

  return { state, setField, isValid };
}
