import type { Metadata } from "next";
import { fetchFeedItems } from "@/lib/rss";
import FeedCard from "@/components/FeedCard";

export const metadata: Metadata = {
  title: "Frontier AI News",
  description:
    "Latest news and research from frontier AI labs — OpenAI, Anthropic, Google, and more.",
};

export const revalidate = 3600;

export default async function NewsPage() {
  let items: Awaited<ReturnType<typeof fetchFeedItems>> = [];
  try {
    items = await fetchFeedItems("news");
  } catch {
    // leave empty
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-extrabold text-white sm:text-4xl">
        Frontier AI News
      </h1>
      <p className="mt-2 text-gray-400">
        Updates from the leading AI research labs — stay on top of what powers
        vibecoding and autonomous agents.
      </p>

      {items.length > 0 ? (
        <div className="mt-8 grid gap-4">
          {items.map((item, i) => (
            <FeedCard key={`${item.link}-${i}`} item={item} />
          ))}
        </div>
      ) : (
        <p className="mt-12 text-center text-gray-500">
          Unable to load news feeds right now. Check back shortly.
        </p>
      )}
    </div>
  );
}
