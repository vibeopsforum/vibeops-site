import type { Project } from "@/lib/types";

function formatStars(n?: number): string {
  if (n == null) return "";
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return String(n);
}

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

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <a
      href={project.repoUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col gap-3 rounded-xl border border-white/10 bg-gray-900/60 p-5 transition-colors hover:border-indigo-500/40"
    >
      {/* Top row: avatar + repo name */}
      <div className="flex items-center gap-3">
        {project.avatarUrl && (
          <img
            src={project.avatarUrl}
            alt={project.owner}
            className="h-8 w-8 rounded-full bg-gray-800"
          />
        )}
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-base font-semibold text-white group-hover:text-indigo-300 transition-colors">
            {project.title}
          </h3>
          <span className="text-xs text-gray-500">
            by {project.author} &middot; {timeAgo(project.submittedAt)}
          </span>
        </div>
      </div>

      {/* Description */}
      <p className="text-sm leading-relaxed text-gray-400 line-clamp-2">
        {project.description}
      </p>

      {/* Bottom row: language, stars, tags */}
      <div className="flex flex-wrap items-center gap-2 text-xs">
        {project.language && (
          <span className="flex items-center gap-1 text-gray-400">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-indigo-500" />
            {project.language}
          </span>
        )}
        {project.stars != null && project.stars > 0 && (
          <span className="text-gray-400">
            &#9733; {formatStars(project.stars)}
          </span>
        )}
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-white/5 px-2 py-0.5 text-[10px] uppercase tracking-wider text-gray-400"
          >
            {tag}
          </span>
        ))}
      </div>
    </a>
  );
}
