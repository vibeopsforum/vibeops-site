import type { CalendarEvent } from "@/lib/types";
import EventCard from "./EventCard";

interface EventListProps {
  events: CalendarEvent[];
  heading?: string;
}

export default function EventList({ events, heading }: EventListProps) {
  if (events.length === 0) {
    return (
      <p className="py-8 text-center text-gray-500">No events to show.</p>
    );
  }

  return (
    <section>
      {heading && (
        <h2 className="mb-4 text-xl font-bold text-white">{heading}</h2>
      )}
      <div className="grid gap-4">
        {events.map((ev) => (
          <EventCard key={ev.id} event={ev} />
        ))}
      </div>
    </section>
  );
}
