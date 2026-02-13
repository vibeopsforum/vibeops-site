import type { FeedItem } from "@/lib/types";

function timeAgo(dateStr: string): string {
  const seconds = Math.floor(
    (Date.now() - new Date(dateStr).getTime()) / 1000
  );
  if (seconds < 60) return "just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

export default function FeedCard({ item }: { item: FeedItem }) {
  return (
    <a
      href={item.link}
      target="_blank"
      rel="noopener noreferrer"
      className="group block rounded-xl border border-white/10 bg-gray-900/60 px-5 py-4 transition-colors hover:border-indigo-500/40"
    >
      <div className="mb-1 flex items-center gap-2 text-xs text-gray-500">
        <span className="font-medium text-indigo-400">{item.sourceName}</span>
        {item.pubDate && (
          <>
            <span>&middot;</span>
            <time>{timeAgo(item.pubDate)}</time>
          </>
        )}
      </div>
      <h3 className="text-base font-semibold text-white group-hover:text-indigo-300 transition-colors">
        {item.title}
      </h3>
      {item.snippet && (
        <p className="mt-1 text-sm leading-relaxed text-gray-400 line-clamp-2">
          {item.snippet}
        </p>
      )}
    </a>
  );
}
