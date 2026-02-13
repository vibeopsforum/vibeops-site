import type { CalendarEvent } from "./types";
import eventsData from "@/data/events.json";

export function getEvents(): CalendarEvent[] {
  return (eventsData as CalendarEvent[]).sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  );
}

export function getUpcomingEvents(): CalendarEvent[] {
  const now = Date.now();
  return getEvents().filter((e) => new Date(e.date).getTime() >= now);
}

export function getPastEvents(): CalendarEvent[] {
  const now = Date.now();
  return getEvents()
    .filter((e) => new Date(e.date).getTime() < now)
    .reverse();
}

/** Group events by month string (e.g. "March 2026") */
export function groupByMonth(
  events: CalendarEvent[]
): Record<string, CalendarEvent[]> {
  const groups: Record<string, CalendarEvent[]> = {};
  for (const ev of events) {
    const d = new Date(ev.date);
    const key = d.toLocaleDateString("en-US", {
      month: "long",
      year: "numeric",
    });
    (groups[key] ??= []).push(ev);
  }
  return groups;
}
