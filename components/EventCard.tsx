import type { CalendarEvent } from "@/lib/types";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
}

export default function EventCard({ event }: { event: CalendarEvent }) {
  const isPast = new Date(event.date).getTime() < Date.now();

  return (
    <div
      className={`group relative rounded-xl border px-5 py-4 transition-colors ${
        isPast
          ? "border-white/5 bg-gray-900/40 opacity-60"
          : "border-white/10 bg-gray-900/60 hover:border-indigo-500/40"
      }`}
    >
      {/* Date badge */}
      <div className="mb-2 flex items-center gap-3">
        <time className="text-xs font-medium text-indigo-400">
          {formatDate(event.date)}
        </time>
        {event.tags?.map((t) => (
          <span
            key={t}
            className="rounded-full bg-white/5 px-2 py-0.5 text-[10px] uppercase tracking-wider text-gray-400"
          >
            {t}
          </span>
        ))}
      </div>

      {/* Title */}
      <h3 className="text-lg font-semibold text-white">{event.title}</h3>

      {/* Meta */}
      <p className="mt-1 text-sm text-gray-400">
        {formatTime(event.date)}
        {event.endDate && <> &ndash; {formatTime(event.endDate)}</>}
        {event.location && (
          <>
            {" "}
            &middot;{" "}
            <span className="text-gray-300">{event.location}</span>
          </>
        )}
      </p>

      {/* Description */}
      {event.description && (
        <p className="mt-2 text-sm leading-relaxed text-gray-400">
          {event.description}
        </p>
      )}

      {/* Link */}
      {event.url && event.url.length > 0 && (
        <a
          href={event.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-block text-sm font-medium text-indigo-400 hover:text-indigo-300"
        >
          Event link &rarr;
        </a>
      )}
    </div>
  );
}
