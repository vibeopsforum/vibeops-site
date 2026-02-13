// ── Event ──────────────────────────────────────────────────────────
export interface CalendarEvent {
  id: string;
  title: string;
  date: string; // ISO 8601
  endDate?: string;
  timezone?: string;
  location?: string;
  url?: string;
  description?: string;
  tags?: string[];
}

// ── RSS source ─────────────────────────────────────────────────────
export interface RSSSource {
  id: string;
  name: string;
  url: string;
  type: "content" | "news";
}

// ── Parsed feed item ───────────────────────────────────────────────
export interface FeedItem {
  title: string;
  link: string;
  pubDate: string;
  snippet: string;
  sourceName: string;
  sourceType: "content" | "news";
}

// ── Community project ──────────────────────────────────────────────
export interface Project {
  id: string;
  repoUrl: string;
  owner: string;
  repo: string;
  title: string;
  description: string;
  author: string;
  tags: string[];
  submittedAt: string; // ISO 8601
  stars?: number;
  language?: string;
  avatarUrl?: string;
}
