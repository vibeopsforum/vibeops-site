import Link from "next/link";
import { getUpcomingEvents } from "@/lib/events";
import { getProjects } from "@/lib/projects";
import EventCard from "@/components/EventCard";
import ProjectCard from "@/components/ProjectCard";
import SlackCTA from "@/components/SlackCTA";
import { fetchFeedItems } from "@/lib/rss";

export const revalidate = 3600; // re-fetch RSS every hour

export default async function HomePage() {
  const upcomingEvents = getUpcomingEvents().slice(0, 3);
  const recentProjects = (await getProjects()).slice(0, 3);

  let latestContent: Awaited<ReturnType<typeof fetchFeedItems>> = [];
  try {
    latestContent = (await fetchFeedItems("content")).slice(0, 4);
  } catch {
    // leave empty
  }

  let latestNews: Awaited<ReturnType<typeof fetchFeedItems>> = [];
  try {
    latestNews = (await fetchFeedItems("news")).slice(0, 4);
  } catch {
    // leave empty
  }

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="py-20 text-center sm:py-28">
        <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
          Build the future with{" "}
          <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            vibecoding
          </span>
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-400 sm:text-xl">
          The VibeOps community is where builders explore AI-native development,
          AO integration, the A2A protocol, and MCP tooling&mdash;together.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/events"
            className="rounded-full bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-500"
          >
            View Events
          </Link>
          <Link
            href="/about"
            className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-gray-200 transition-colors hover:bg-white/5"
          >
            Learn More
          </Link>
        </div>
      </section>

      {/* ── Topics grid ──────────────────────────────────── */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            title: "Vibecoding",
            desc: "AI-assisted development workflows that turn ideas into products fast.",
            icon: "V",
          },
          {
            title: "AO Integration",
            desc: "Weave autonomous agents into your products for smarter automation.",
            icon: "AO",
          },
          {
            title: "A2A Protocol",
            desc: "Agent-to-Agent communication for composable, multi-agent systems.",
            icon: "A2A",
          },
          {
            title: "MCP Tooling",
            desc: "Model Context Protocol servers that give AI models real-world tools.",
            icon: "MCP",
          },
        ].map((t) => (
          <div
            key={t.title}
            className="rounded-xl border border-white/10 bg-gray-900/60 p-6 transition-colors hover:border-indigo-500/30"
          >
            <span className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-600/20 text-xs font-bold text-indigo-400">
              {t.icon}
            </span>
            <h3 className="text-base font-semibold text-white">{t.title}</h3>
            <p className="mt-1 text-sm text-gray-400">{t.desc}</p>
          </div>
        ))}
      </section>

      {/* ── Upcoming events ──────────────────────────────── */}
      <section className="mt-16">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">Upcoming Events</h2>
          <Link
            href="/events"
            className="text-sm text-indigo-400 hover:text-indigo-300"
          >
            View all &rarr;
          </Link>
        </div>
        {upcomingEvents.length > 0 ? (
          <div className="grid gap-4">
            {upcomingEvents.map((ev) => (
              <EventCard key={ev.id} event={ev} />
            ))}
          </div>
        ) : (
          <p className="py-6 text-gray-500">
            No upcoming events — check back soon!
          </p>
        )}
      </section>

      {/* ── Community Projects ─────────────────────────────── */}
      {recentProjects.length > 0 && (
        <section className="mt-16">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-white">Community Projects</h2>
            <Link
              href="/projects"
              className="text-sm text-indigo-400 hover:text-indigo-300"
            >
              Browse all &rarr;
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {recentProjects.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        </section>
      )}

      {/* ── Latest content ───────────────────────────────── */}
      {latestContent.length > 0 && (
        <section className="mt-16">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-white">Latest from the Community</h2>
            <Link
              href="/feed"
              className="text-sm text-indigo-400 hover:text-indigo-300"
            >
              View feed &rarr;
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {latestContent.map((item, i) => (
              <a
                key={i}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-xl border border-white/10 bg-gray-900/60 px-5 py-4 transition-colors hover:border-indigo-500/40"
              >
                <span className="text-xs font-medium text-indigo-400">
                  {item.sourceName}
                </span>
                <h3 className="mt-1 text-sm font-semibold text-white group-hover:text-indigo-300 transition-colors">
                  {item.title}
                </h3>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* ── AI News ──────────────────────────────────────── */}
      {latestNews.length > 0 && (
        <section className="mt-16">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-white">Frontier AI Labs</h2>
            <Link
              href="/news"
              className="text-sm text-indigo-400 hover:text-indigo-300"
            >
              All news &rarr;
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {latestNews.map((item, i) => (
              <a
                key={i}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-xl border border-white/10 bg-gray-900/60 px-5 py-4 transition-colors hover:border-indigo-500/40"
              >
                <span className="text-xs font-medium text-indigo-400">
                  {item.sourceName}
                </span>
                <h3 className="mt-1 text-sm font-semibold text-white group-hover:text-indigo-300 transition-colors">
                  {item.title}
                </h3>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* ── Slack CTA ────────────────────────────────────── */}
      <section className="my-20">
        <SlackCTA />
      </section>
    </div>
  );
}
