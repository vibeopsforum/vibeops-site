import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "crypto";
import {
  getProjects,
  addProject,
  parseGitHubUrl,
  fetchGitHubMeta,
} from "@/lib/projects";
import type { Project } from "@/lib/types";

// GET /api/projects — return all projects
export async function GET() {
  const projects = await getProjects();
  return NextResponse.json(projects);
}

// POST /api/projects — submit a new project
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { repoUrl, author, tags, description } = body as {
      repoUrl?: string;
      author?: string;
      tags?: string[];
      description?: string;
    };

    // ── Validate ──────────────────────────────────────────────────
    if (!repoUrl || typeof repoUrl !== "string") {
      return NextResponse.json(
        { error: "repoUrl is required" },
        { status: 400 }
      );
    }

    const parsed = parseGitHubUrl(repoUrl.trim());
    if (!parsed) {
      return NextResponse.json(
        { error: "Invalid GitHub URL. Must be https://github.com/owner/repo" },
        { status: 400 }
      );
    }

    if (!author || typeof author !== "string" || author.trim().length === 0) {
      return NextResponse.json(
        { error: "author is required" },
        { status: 400 }
      );
    }

    // ── Check for duplicates ──────────────────────────────────────
    const existing = await getProjects();
    const normalUrl = `https://github.com/${parsed.owner}/${parsed.repo}`.toLowerCase();
    if (existing.some((p) => p.repoUrl.toLowerCase() === normalUrl)) {
      return NextResponse.json(
        { error: "This project has already been submitted." },
        { status: 409 }
      );
    }

    // ── Fetch GitHub metadata ─────────────────────────────────────
    const meta = await fetchGitHubMeta(parsed.owner, parsed.repo);

    const project: Project = {
      id: `proj-${randomUUID().slice(0, 8)}`,
      repoUrl: `https://github.com/${parsed.owner}/${parsed.repo}`,
      owner: parsed.owner,
      repo: parsed.repo,
      title: `${parsed.owner}/${parsed.repo}`,
      description:
        description?.trim() || meta?.description || "No description provided.",
      author: author.trim(),
      tags: Array.isArray(tags)
        ? tags.map((t: string) => t.trim().toLowerCase()).filter(Boolean)
        : [],
      submittedAt: new Date().toISOString(),
      stars: meta?.stars,
      language: meta?.language ?? undefined,
      avatarUrl: meta?.avatarUrl,
    };

    await addProject(project);

    return NextResponse.json(project, { status: 201 });
  } catch (err) {
    console.error("POST /api/projects error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
