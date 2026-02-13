import type { Metadata } from "next";
import SlackCTA from "@/components/SlackCTA";

export const metadata: Metadata = {
  title: "About",
  description:
    "What is VibeOps? Learn about vibecoding, AO integration, A2A, and MCP.",
};

const TOPICS = [
  {
    title: "Vibecoding",
    body: `Vibecoding is the practice of building software in tight collaboration with AI coding assistants. Instead of writing every line by hand, you describe intent, iterate on AI-generated code, and ship faster than ever. VibeOps is the community where vibecoding practitioners share patterns, tools, and projects.`,
  },
  {
    title: "AO Integration",
    body: `AO (Autonomous Operations) brings AI-powered agents into your product stack. From intelligent automation to self-healing infrastructure, AO integration lets teams embed autonomous decision-making into workflows and products. The VibeOps community explores real-world AO patterns and architectures.`,
  },
  {
    title: "A2A Protocol",
    body: `The Agent-to-Agent (A2A) protocol defines how autonomous agents discover, communicate, and collaborate with each other. It enables composable multi-agent systems where specialized agents hand off tasks, negotiate, and coordinate — all over a standard, open protocol.`,
  },
  {
    title: "MCP Tooling",
    body: `The Model Context Protocol (MCP) gives AI models a standardized way to call external tools, read data, and take actions in the real world. MCP tool servers expose capabilities — from database queries to API calls — that any compatible model can invoke. VibeOps members build, share, and discuss MCP servers and integrations.`,
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      {/* ── Intro ─────────────────────────────────────────── */}
      <h1 className="text-3xl font-extrabold text-white sm:text-4xl">
        About VibeOps
      </h1>
      <div className="mt-4 space-y-4 text-gray-300 leading-relaxed">
        <p>
          VibeOps is a community of builders, engineers, and enthusiasts who are
          shaping the next era of software development. We believe the best
          products will be built <em>with</em> AI, not just <em>for</em> AI —
          and we&apos;re here to figure out how, together.
        </p>
        <p>
          This site is a companion to the{" "}
          <strong className="text-white">VibeOps Slack community</strong>. Here
          you&apos;ll find community events, curated content feeds, and the
          latest news from frontier AI labs — all in one place.
        </p>
      </div>

      {/* ── Topic cards ───────────────────────────────────── */}
      <section className="mt-14">
        <h2 className="text-2xl font-bold text-white">What We Cover</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {TOPICS.map((t) => (
            <div
              key={t.title}
              className="rounded-xl border border-white/10 bg-gray-900/60 p-6"
            >
              <h3 className="text-lg font-semibold text-indigo-400">
                {t.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-400">
                {t.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Values ────────────────────────────────────────── */}
      <section className="mt-14">
        <h2 className="text-2xl font-bold text-white">Community Values</h2>
        <ul className="mt-4 space-y-3 text-gray-300">
          {[
            "Open knowledge sharing — what we learn, we share.",
            "Builders first — show your work, get real feedback.",
            "Inclusive and welcoming — everyone starts somewhere.",
            "Practical over theoretical — ship, iterate, learn.",
          ].map((v, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="mt-1 inline-block h-2 w-2 flex-shrink-0 rounded-full bg-indigo-500" />
              {v}
            </li>
          ))}
        </ul>
      </section>

      {/* ── Slack ─────────────────────────────────────────── */}
      <section className="mt-16">
        <SlackCTA />
      </section>
    </div>
  );
}
