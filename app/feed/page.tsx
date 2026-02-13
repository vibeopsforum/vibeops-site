import type { Metadata } from "next";
import { fetchFeedItems } from "@/lib/rss";
import FeedCard from "@/components/FeedCard";

export const metadata: Metadata = {
  title: "Content Feed",
  description:
    "Aggregated content from the vibecoding, AO, A2A, and MCP communities.",
};

export const revalidate = 3600; // refresh every hour

export default async function FeedPage() {
  let items: Awaited<ReturnType<typeof fetchFeedItems>> = [];
  try {
    items = await fetchFeedItems("content");
  } catch {
    // leave empty
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-extrabold text-white sm:text-4xl">
        Content Feed
      </h1>
      <p className="mt-2 text-gray-400">
        The latest from community content providers — blogs, newsletters, and
        discussions.
      </p>

      {items.length > 0 ? (
        <div className="mt-8 grid gap-4">
          {items.map((item, i) => (
            <FeedCard key={`${item.link}-${i}`} item={item} />
          ))}
        </div>
      ) : (
        <p className="mt-12 text-center text-gray-500">
          Unable to load feeds right now. Check back shortly.
        </p>
      )}
    </div>
  );
}
