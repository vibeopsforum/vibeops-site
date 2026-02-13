# Contributing to VibeOps Community Site

Thank you for your interest in contributing! This project is community-driven and we welcome contributions of all kinds -- from fixing a typo to building an entire new feature.

## Quick Start

```bash
# 1. Fork the repo on GitHub, then clone your fork
git clone https://github.com/YOUR_USERNAME/vibeops-site.git
cd vibeops-site

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env.local
# Edit .env.local with your values

# 4. Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the site.

## How to Contribute

### 1. Find something to work on

- Check the [open issues](https://github.com/vibeops-community/vibeops-site/issues) for bugs and feature requests.
- Look for issues labeled `good first issue` or `help wanted`.
- Have an idea? Open a [discussion](https://github.com/vibeops-community/vibeops-site/discussions) first to get feedback before starting a large change.

### 2. Create a branch

```bash
git checkout -b feature/my-feature
# or
git checkout -b fix/bug-description
```

Use a descriptive branch name. Prefixes like `feature/`, `fix/`, `docs/`, and `data/` are helpful.

### 3. Make your changes

- Follow the existing code style (TypeScript, Tailwind CSS utility classes).
- Keep components small and focused.
- If you add a new page, register it in the `Header.tsx` and `Footer.tsx` nav links.
- If you add new data fields, update the corresponding interface in `lib/types.ts`.

### 4. Verify your changes

```bash
# Make sure the project builds without errors
npm run build

# Run the linter
npm run lint
```

### 5. Commit and push

Write clear, concise commit messages that explain *why* the change was made.

```bash
git add .
git commit -m "Add filtering by language on the feed page"
git push origin feature/my-feature
```

### 6. Open a Pull Request

- Go to the original repo and open a PR from your fork/branch.
- Fill in the PR template with a summary and test plan.
- Link any related issues (e.g., "Closes #12").
- A maintainer will review your PR and may request changes.

## Easy First Contributions

No code required for these -- just edit a JSON file or page content:

| What                  | File                    | Description                                      |
| --------------------- | ----------------------- | ------------------------------------------------ |
| Add a community event | `data/events.json`      | Add an event object with title, date, location   |
| Add an RSS source     | `data/rss-sources.json` | Add a content provider or news source URL        |
| Improve topic content | `app/about/page.tsx`    | Refine the Vibecoding, AO, A2A, or MCP sections  |
| Fix a typo            | Any file                | Typos, grammar, and copy improvements are welcome |

## Data File Formats

### Events (`data/events.json`)

```json
{
  "id": "unique-id",
  "title": "Event Title",
  "date": "2026-03-15T14:00:00Z",
  "endDate": "2026-03-15T20:00:00Z",
  "timezone": "America/Chicago",
  "location": "Virtual",
  "url": "https://optional-event-link.com",
  "description": "Brief description of the event.",
  "tags": ["mcp", "hackathon"]
}
```

### RSS Sources (`data/rss-sources.json`)

```json
{
  "id": "source-id",
  "name": "Source Display Name",
  "url": "https://example.com/rss.xml",
  "type": "content"
}
```

`type` must be `"content"` (for the Feed page) or `"news"` (for the AI News page).

## Code Guidelines

- **TypeScript**: Use strict types. Avoid `any`.
- **Components**: Client components (`"use client"`) only when needed for interactivity; prefer server components.
- **Styling**: Use Tailwind utility classes. Avoid custom CSS unless necessary.
- **Data**: Keep static data in `data/*.json`. Use `lib/` helpers to load and transform it.
- **Accessibility**: Use semantic HTML, proper headings, and ARIA labels where appropriate.

## Code of Conduct

This project follows the [Contributor Covenant Code of Conduct](CODE_OF_CONDUCT.md). By participating, you agree to uphold it.

## Questions?

- Open a [GitHub Discussion](https://github.com/vibeops-community/vibeops-site/discussions)
- Ask in the [VibeOps Slack](https://vibeops.community)

Thank you for helping build the VibeOps community!
