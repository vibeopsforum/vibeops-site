import type { Metadata } from "next";
import { getProjects } from "@/lib/projects";
import ProjectBrowser from "@/components/ProjectBrowser";
import SubmitProjectForm from "@/components/SubmitProjectForm";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Community GitHub projects — browse and share vibecoding, AO, A2A, and MCP projects.",
};

export const dynamic = "force-dynamic"; // always show latest submissions

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-extrabold text-white sm:text-4xl">
        Community Projects
      </h1>
      <p className="mt-2 text-gray-400">
        Discover what the community is building &mdash; or share your own GitHub
        project to get feedback and collaborators.
      </p>

      {/* ── Layout: projects browser + submit form ────────── */}
      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_380px]">
        {/* Filterable project list */}
        <section>
          <ProjectBrowser projects={projects} />
        </section>

        {/* Sticky submit form */}
        <aside className="lg:sticky lg:top-20 lg:self-start">
          <SubmitProjectForm />
        </aside>
      </div>
    </div>
  );
}
