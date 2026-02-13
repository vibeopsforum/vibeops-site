import { readFile, writeFile } from "fs/promises";
import path from "path";
import type { Project } from "./types";

const DATA_PATH = path.join(process.cwd(), "data", "projects.json");

export async function getProjects(): Promise<Project[]> {
  const raw = await readFile(DATA_PATH, "utf-8");
  const projects = JSON.parse(raw) as Project[];
  return projects.sort(
    (a, b) =>
      new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()
  );
}

export async function addProject(project: Project): Promise<void> {
  const projects = await getProjects();
  projects.unshift(project);
  await writeFile(DATA_PATH, JSON.stringify(projects, null, 2) + "\n", "utf-8");
}

/** Parse "owner/repo" from a GitHub URL */
export function parseGitHubUrl(url: string): { owner: string; repo: string } | null {
  try {
    const u = new URL(url);
    if (u.hostname !== "github.com") return null;
    const parts = u.pathname.replace(/^\//, "").replace(/\/$/, "").split("/");
    if (parts.length < 2) return null;
    return { owner: parts[0], repo: parts[1] };
  } catch {
    return null;
  }
}

/** Fetch public metadata from the GitHub API (no auth needed for public repos) */
export async function fetchGitHubMeta(
  owner: string,
  repo: string
): Promise<{
  stars: number;
  language: string | null;
  description: string | null;
  avatarUrl: string;
} | null> {
  try {
    const res = await fetch(`https://api.github.com/repos/${owner}/${repo}`, {
      headers: { Accept: "application/vnd.github+json" },
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    const data = await res.json();
    return {
      stars: data.stargazers_count ?? 0,
      language: data.language ?? null,
      description: data.description ?? null,
      avatarUrl: data.owner?.avatar_url ?? "",
    };
  } catch {
    return null;
  }
}
