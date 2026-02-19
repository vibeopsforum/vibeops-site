import Link from "next/link";
import { SLACK_INVITE_URL } from "@/lib/constants";

export default function Footer() {
  const slackUrl = SLACK_INVITE_URL;

  return (
    <footer className="border-t border-white/10 bg-gray-950 text-gray-400">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 py-10 sm:flex-row sm:justify-between sm:px-6">
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <span className="text-sm font-semibold text-white">VibeOps Community</span>
          <span className="text-xs">Vibecoding &middot; AO &middot; A2A &middot; MCP</span>
        </div>

        <nav className="flex flex-wrap justify-center gap-4 text-sm">
          <Link href="/about" className="hover:text-white transition-colors">About</Link>
          <Link href="/events" className="hover:text-white transition-colors">Events</Link>
          <Link href="/projects" className="hover:text-white transition-colors">Projects</Link>
          <Link href="/feed" className="hover:text-white transition-colors">Feed</Link>
          <Link href="/news" className="hover:text-white transition-colors">AI News</Link>
          <a href={slackUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
            Slack
          </a>
        </nav>

        <span className="text-xs">&copy; {new Date().getFullYear()} VibeOps</span>
      </div>
    </footer>
  );
}
