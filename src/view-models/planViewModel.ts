import { useMemo } from "react";
import { EventRecord, getAllEvents } from "@/src/storage/local";

export type PlanSection = {
  title: string;
  data: EventRecord[];
};

function isSameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export function usePlanViewModel() {
  return useMemo(() => {
    const now = new Date();
    const tomorrow = new Date(now);
    tomorrow.setDate(now.getDate() + 1);

    const events = getAllEvents()
      .filter((e) => new Date(e.startAt).getTime() >= startOfDay(now).getTime())
      .sort(
        (a, b) => new Date(a.startAt).getTime() - new Date(b.startAt).getTime()
      );

    const todayEvents: EventRecord[] = [];
    const tomorrowEvents: EventRecord[] = [];
    const upcomingEvents: EventRecord[] = [];

    for (const e of events) {
      const sd = new Date(e.startAt);
      if (isSameDay(sd, now)) {
        todayEvents.push(e);
      } else if (isSameDay(sd, tomorrow)) {
        tomorrowEvents.push(e);
      } else {
        upcomingEvents.push(e);
      }
    }

    const sections: PlanSection[] = [];
    if (todayEvents.length)
      sections.push({ title: "Today", data: todayEvents });
    if (tomorrowEvents.length)
      sections.push({ title: "Tomorrow", data: tomorrowEvents });
    if (upcomingEvents.length)
      sections.push({ title: "Upcoming", data: upcomingEvents });

    return { sections };
  }, []);
}

function startOfDay(d: Date) {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
}
