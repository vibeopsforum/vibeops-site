import type { Metadata } from "next";
import { getUpcomingEvents, getPastEvents, groupByMonth } from "@/lib/events";
import EventList from "@/components/EventList";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Upcoming VibeOps community events — standups, workshops, hackathons, and more.",
};

export default function EventsPage() {
  const upcoming = getUpcomingEvents();
  const past = getPastEvents();
  const monthGroups = groupByMonth(upcoming);

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-extrabold text-white sm:text-4xl">
        Event Calendar
      </h1>
      <p className="mt-2 text-gray-400">
        Workshops, standups, hackathons, and community meetups.
      </p>

      {/* ── Upcoming ──────────────────────────────────────── */}
      <div className="mt-10 space-y-10">
        {Object.keys(monthGroups).length > 0 ? (
          Object.entries(monthGroups).map(([month, events]) => (
            <EventList key={month} heading={month} events={events} />
          ))
        ) : (
          <p className="py-10 text-center text-gray-500">
            No upcoming events right now — check back soon!
          </p>
        )}
      </div>

      {/* ── Past ──────────────────────────────────────────── */}
      {past.length > 0 && (
        <details className="mt-16 group">
          <summary className="cursor-pointer text-lg font-semibold text-gray-400 transition-colors hover:text-white">
            Past Events ({past.length})
          </summary>
          <div className="mt-4">
            <EventList events={past} />
          </div>
        </details>
      )}
    </div>
  );
}
