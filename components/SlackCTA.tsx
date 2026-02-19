import { SLACK_INVITE_URL } from "@/lib/constants";

export default function SlackCTA() {
  const slackUrl = SLACK_INVITE_URL;

  return (
    <section className="rounded-2xl border border-indigo-500/20 bg-indigo-950/40 px-6 py-10 text-center sm:px-12">
      <h2 className="text-2xl font-bold text-white sm:text-3xl">
        Join the VibeOps Slack
      </h2>
      <p className="mx-auto mt-2 text-sm font-medium text-indigo-300">
        Over 500 members have joined!
      </p>
      <p className="mx-auto mt-3 max-w-lg text-gray-300">
        Connect with builders, share projects, get help, and stay in the loop on
        vibecoding, AO integration, A2A, and MCP.
      </p>
      <a
        href={slackUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-block rounded-full bg-indigo-600 px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-500"
      >
        Join the Community
      </a>
    </section>
  );
}
