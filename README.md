# VibeOps Community Site

The community hub for **vibecoding**, **AO integration**, **A2A protocol**, and **MCP tooling** -- built by the community, for the community.

This is the companion website for the [VibeOps Slack community](https://vibeops.community). It provides a shared home for events, curated content, frontier AI news, and a project showcase where members can share their work and find collaborators.

---

## Features

- **Event Calendar** -- Community events (standups, workshops, hackathons) grouped by month with tags and time zones.
- **Content Feed** -- Aggregated RSS from community content providers, sorted by date.
- **Frontier AI News** -- Latest updates from OpenAI, Anthropic, Google AI, and other leading labs.
- **Community Projects** -- A GitHub project showcase with submission form, search, tag/language filtering, and sort. Auto-fetches repo metadata (stars, language, description) from the GitHub API.
- **About / Topics** -- Explainers for Vibecoding, AO, A2A, and MCP.
- **Slack CTA** -- Prominent calls-to-action linking to the VibeOps Slack everywhere.

---

## Tech Stack

| Layer       | Technology                        |
| ----------- | --------------------------------- |
| Framework   | [Next.js](https://nextjs.org) 16 (App Router) |
| Language    | TypeScript                        |
| Styling     | [Tailwind CSS](https://tailwindcss.com) v4 |
| RSS Parsing | [rss-parser](https://www.npmjs.com/package/rss-parser) |
| Deployment  | [Vercel](https://vercel.com) (or any Node host) |

---

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Setup

```bash
# Clone the repo
git clone https://github.com/vibeops-community/vibeops-site.git
cd vibeops-site

# Install dependencies
npm install

# Copy the example env file and fill in your values
cp .env.example .env.local

# Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Variables

See [`.env.example`](.env.example) for all available variables. The only required one is:

| Variable                  | Description                          | Required |
| ------------------------- | ------------------------------------ | -------- |
| `NEXT_PUBLIC_SLACK_INVITE` | Public Slack invite URL for CTAs     | Yes      |

---

## Project Structure

```
vibeops-site/
├── app/                    # Next.js App Router pages
│   ├── page.tsx            # Home
│   ├── about/page.tsx      # About / Topics
│   ├── events/page.tsx     # Event Calendar
│   ├── feed/page.tsx       # Content Feed (RSS)
│   ├── news/page.tsx       # Frontier AI News (RSS)
│   ├── projects/page.tsx   # Community Projects
│   ├── api/projects/       # REST API for project submissions
│   ├── layout.tsx          # Root layout (Header + Footer)
│   └── globals.css         # Global styles / Tailwind config
├── components/             # Reusable React components
│   ├── Header.tsx          # Sticky nav + Slack CTA
│   ├── Footer.tsx          # Site-wide footer
│   ├── SlackCTA.tsx        # "Join the community" block
│   ├── EventCard.tsx       # Single event display
│   ├── EventList.tsx       # Event group with heading
│   ├── FeedCard.tsx        # RSS feed item card
│   ├── ProjectCard.tsx     # GitHub project card
│   ├── ProjectBrowser.tsx  # Search + filter + sort for projects
│   └── SubmitProjectForm.tsx # Project submission form
├── data/                   # Static data (editable by contributors)
│   ├── events.json         # Community events
│   ├── projects.json       # Submitted GitHub projects
│   └── rss-sources.json    # RSS feed URLs (content + news)
├── lib/                    # Server utilities and types
│   ├── types.ts            # TypeScript interfaces
│   ├── events.ts           # Event loading/sorting helpers
│   ├── rss.ts              # RSS fetch + merge
│   └── projects.ts         # Project CRUD + GitHub API
└── .env.example            # Example environment variables
```

---

## How to Contribute

We welcome contributions of all kinds! See [CONTRIBUTING.md](CONTRIBUTING.md) for the full guide.

**Quick start:**

1. Fork the repo
2. Create a feature branch (`git checkout -b feature/my-feature`)
3. Make your changes
4. Run `npm run build` to verify everything compiles
5. Open a Pull Request

### Easy first contributions

- **Add an event**: Edit `data/events.json` and add your community event.
- **Add an RSS source**: Edit `data/rss-sources.json` to include a new content provider or news source.
- **Improve a topic explainer**: Edit `app/about/page.tsx` to refine the Vibecoding, AO, A2A, or MCP descriptions.
- **Fix a bug or improve the UI**: Check the [open issues](https://github.com/vibeops-community/vibeops-site/issues).

---

## Community

- **Slack**: [Join the VibeOps Slack](https://vibeops.community)
- **Issues**: [GitHub Issues](https://github.com/vibeops-community/vibeops-site/issues) for bugs and feature requests
- **Discussions**: [GitHub Discussions](https://github.com/vibeops-community/vibeops-site/discussions) for ideas and questions

---

## License

This project is open source under the [MIT License](LICENSE).
