"use client";

import { useMemo, useState } from "react";
import type { Project } from "@/lib/types";
import ProjectCard from "./ProjectCard";

type SortKey = "recent" | "stars" | "name";

export default function ProjectBrowser({
  projects,
}: {
  projects: Project[];
}) {
  const [query, setQuery] = useState("");
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [activeLang, setActiveLang] = useState<string | null>(null);
  const [sort, setSort] = useState<SortKey>("recent");

  // ── Derive unique tags and languages from the full list ──────
  const allTags = useMemo(() => {
    const set = new Set<string>();
    projects.forEach((p) => p.tags.forEach((t) => set.add(t)));
    return Array.from(set).sort();
  }, [projects]);

  const allLanguages = useMemo(() => {
    const set = new Set<string>();
    projects.forEach((p) => {
      if (p.language) set.add(p.language);
    });
    return Array.from(set).sort();
  }, [projects]);

  // ── Filter + sort ────────────────────────────────────────────
  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();

    let result = projects.filter((p) => {
      // Tag filter
      if (activeTag && !p.tags.includes(activeTag)) return false;
      // Language filter
      if (activeLang && p.language !== activeLang) return false;
      // Search query
      if (q) {
        const haystack = [
          p.title,
          p.owner,
          p.repo,
          p.author,
          p.description,
          ...p.tags,
          p.language ?? "",
        ]
          .join(" ")
          .toLowerCase();
        return haystack.includes(q);
      }
      return true;
    });

    // Sort
    if (sort === "stars") {
      result = [...result].sort((a, b) => (b.stars ?? 0) - (a.stars ?? 0));
    } else if (sort === "name") {
      result = [...result].sort((a, b) =>
        a.title.toLowerCase().localeCompare(b.title.toLowerCase())
      );
    }
    // "recent" is already the default order from the server

    return result;
  }, [projects, query, activeTag, activeLang, sort]);

  function clearFilters() {
    setQuery("");
    setActiveTag(null);
    setActiveLang(null);
    setSort("recent");
  }

  const hasFilters =
    query.length > 0 || activeTag !== null || activeLang !== null;

  return (
    <div>
      {/* ── Search bar ────────────────────────────────────── */}
      <div className="relative">
        <svg
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z"
          />
        </svg>
        <input
          type="text"
          placeholder="Search by repo, user, tag, language..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full rounded-lg border border-white/10 bg-gray-800 py-2.5 pl-10 pr-3 text-sm text-white placeholder-gray-500 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
        />
        {query.length > 0 && (
          <button
            onClick={() => setQuery("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
            aria-label="Clear search"
          >
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {/* ── Filters row ───────────────────────────────────── */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        {/* Sort dropdown */}
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as SortKey)}
          className="rounded-lg border border-white/10 bg-gray-800 px-3 py-1.5 text-xs text-gray-300 outline-none focus:border-indigo-500"
        >
          <option value="recent">Newest first</option>
          <option value="stars">Most stars</option>
          <option value="name">Name A-Z</option>
        </select>

        {/* Divider */}
        <span className="mx-1 hidden h-5 w-px bg-white/10 sm:inline-block" />

        {/* Language pills */}
        {allLanguages.map((lang) => (
          <button
            key={lang}
            onClick={() =>
              setActiveLang(activeLang === lang ? null : lang)
            }
            className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
              activeLang === lang
                ? "bg-indigo-600 text-white"
                : "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white"
            }`}
          >
            {lang}
          </button>
        ))}

        {/* Divider */}
        {allLanguages.length > 0 && allTags.length > 0 && (
          <span className="mx-1 hidden h-5 w-px bg-white/10 sm:inline-block" />
        )}

        {/* Tag pills */}
        {allTags.map((tag) => (
          <button
            key={tag}
            onClick={() =>
              setActiveTag(activeTag === tag ? null : tag)
            }
            className={`rounded-full px-3 py-1 text-[10px] uppercase tracking-wider font-medium transition-colors ${
              activeTag === tag
                ? "bg-indigo-600 text-white"
                : "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white"
            }`}
          >
            {tag}
          </button>
        ))}

        {/* Clear all */}
        {hasFilters && (
          <button
            onClick={clearFilters}
            className="ml-auto text-xs text-gray-500 hover:text-white transition-colors"
          >
            Clear filters
          </button>
        )}
      </div>

      {/* ── Results count ─────────────────────────────────── */}
      <p className="mt-4 text-sm text-gray-500">
        {filtered.length === projects.length
          ? `${projects.length} project${projects.length !== 1 ? "s" : ""}`
          : `${filtered.length} of ${projects.length} projects`}
      </p>

      {/* ── Project cards ─────────────────────────────────── */}
      {filtered.length > 0 ? (
        <div className="mt-3 grid gap-4">
          {filtered.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      ) : (
        <div className="mt-8 flex flex-col items-center gap-2 py-10 text-center">
          <p className="text-gray-500">
            No projects match your filters.
          </p>
          <button
            onClick={clearFilters}
            className="text-sm text-indigo-400 hover:text-indigo-300 transition-colors"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
}
