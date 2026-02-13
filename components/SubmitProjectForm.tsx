"use client";

import { useState } from "react";

export default function SubmitProjectForm({
  onSuccess,
}: {
  onSuccess?: () => void;
}) {
  const [repoUrl, setRepoUrl] = useState("");
  const [author, setAuthor] = useState("");
  const [description, setDescription] = useState("");
  const [tagsInput, setTagsInput] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          repoUrl: repoUrl.trim(),
          author: author.trim(),
          description: description.trim() || undefined,
          tags: tagsInput
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean),
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Submission failed");
      }

      setStatus("success");
      setRepoUrl("");
      setAuthor("");
      setDescription("");
      setTagsInput("");
      onSuccess?.();
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error ? err.message : "Something went wrong."
      );
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-white/10 bg-gray-900/60 p-6 space-y-4"
    >
      <h2 className="text-xl font-bold text-white">Share Your Project</h2>
      <p className="text-sm text-gray-400">
        Paste a public GitHub repo URL to add your project to the showcase.
        We&apos;ll pull in stars, language, and description automatically.
      </p>

      {/* Repo URL */}
      <div>
        <label htmlFor="repoUrl" className="mb-1 block text-sm font-medium text-gray-300">
          GitHub Repo URL <span className="text-red-400">*</span>
        </label>
        <input
          id="repoUrl"
          type="url"
          required
          placeholder="https://github.com/owner/repo"
          value={repoUrl}
          onChange={(e) => setRepoUrl(e.target.value)}
          className="w-full rounded-lg border border-white/10 bg-gray-800 px-3 py-2 text-sm text-white placeholder-gray-500 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
        />
      </div>

      {/* Author */}
      <div>
        <label htmlFor="author" className="mb-1 block text-sm font-medium text-gray-300">
          Your Name / Handle <span className="text-red-400">*</span>
        </label>
        <input
          id="author"
          type="text"
          required
          placeholder="e.g. janedoe"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          className="w-full rounded-lg border border-white/10 bg-gray-800 px-3 py-2 text-sm text-white placeholder-gray-500 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
        />
      </div>

      {/* Description (optional override) */}
      <div>
        <label htmlFor="desc" className="mb-1 block text-sm font-medium text-gray-300">
          Description{" "}
          <span className="text-gray-500 font-normal">(optional — defaults to repo description)</span>
        </label>
        <textarea
          id="desc"
          rows={3}
          placeholder="Brief description of your project..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full rounded-lg border border-white/10 bg-gray-800 px-3 py-2 text-sm text-white placeholder-gray-500 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 resize-none"
        />
      </div>

      {/* Tags */}
      <div>
        <label htmlFor="tags" className="mb-1 block text-sm font-medium text-gray-300">
          Tags{" "}
          <span className="text-gray-500 font-normal">(comma-separated, e.g. mcp, a2a, vibecoding)</span>
        </label>
        <input
          id="tags"
          type="text"
          placeholder="mcp, a2a, vibecoding"
          value={tagsInput}
          onChange={(e) => setTagsInput(e.target.value)}
          className="w-full rounded-lg border border-white/10 bg-gray-800 px-3 py-2 text-sm text-white placeholder-gray-500 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={status === "submitting"}
        className="rounded-full bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {status === "submitting" ? "Submitting..." : "Submit Project"}
      </button>

      {/* Feedback */}
      {status === "success" && (
        <p className="text-sm text-green-400">
          Project submitted! It&apos;s now live on the showcase.
        </p>
      )}
      {status === "error" && (
        <p className="text-sm text-red-400">{errorMsg}</p>
      )}
    </form>
  );
}
