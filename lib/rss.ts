import RSSParser from "rss-parser";
import type { FeedItem, RSSSource } from "./types";
import sourcesData from "@/data/rss-sources.json";

const parser = new RSSParser();

export function getRSSSources(): RSSSource[] {
  return sourcesData as RSSSource[];
}

export async function fetchFeedItems(
  type?: "content" | "news"
): Promise<FeedItem[]> {
  const sources = type
    ? getRSSSources().filter((s) => s.type === type)
    : getRSSSources();

  const results = await Promise.allSettled(
    sources.map(async (source) => {
      try {
        const feed = await parser.parseURL(source.url);
        return (feed.items ?? []).slice(0, 15).map<FeedItem>((item) => ({
          title: item.title ?? "(untitled)",
          link: item.link ?? "#",
          pubDate: item.pubDate ?? item.isoDate ?? "",
          snippet:
            item.contentSnippet?.slice(0, 200) ??
            item.content?.replace(/<[^>]*>/g, "").slice(0, 200) ??
            "",
          sourceName: source.name,
          sourceType: source.type,
        }));
      } catch {
        console.warn(`Failed to fetch RSS from ${source.name}: ${source.url}`);
        return [] as FeedItem[];
      }
    })
  );

  const items = results.flatMap((r) =>
    r.status === "fulfilled" ? r.value : []
  );

  return items.sort(
    (a, b) => new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime()
  );
}
