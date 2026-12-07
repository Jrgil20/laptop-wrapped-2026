# Laptop Wrapped 2026

Interactive dark-editorial telemetry story summarizing Linux workstation activity — session pulse, shell habits, circadian commit rhythm, disk footprint, and workflow milestones — reproducible on any Linux laptop with zero hardware specs or host identifiers exposed.

Live demo: [jrgil20.github.io/laptop-wrapped-2026](https://jrgil20.github.io/laptop-wrapped-2026/)

## Generate your own Wrapped (Linux)

```bash
git clone https://github.com/Jrgil20/laptop-wrapped-2026.git
cd laptop-wrapped-2026
pnpm install
pnpm run generate
pnpm run dev
```

Build your static bundle when ready:

```bash
pnpm run build
pnpm run preview
```

> [!NOTE]
> `pnpm run generate` writes directly to `src/data/wrapped.json` on your machine. Deploy to your own GitHub Pages fork (`vite.config.ts` reads `GITHUB_REPOSITORY` automatically in GitHub Actions) or keep the generated site local.

## Collector options

| Flag | Default | Description |
|---|---|---|
| `--year <YYYY>` | Current year | Target calendar year to analyze |
| `--repos-dir <path>` | Auto-detected (`~/Develop`, `~/Projects`, `~/code`, etc.) | Directory containing git repositories (repeatable or comma-separated) |
| `--author <pattern>` | `git config --global user.email` | Filter commits by author name or email |
| `--all-authors` | `false` | Count commits from all authors in scanned repos |
| `--out <path>` | `src/data/wrapped.json` | Output JSON destination |
| `--dry-run` | `false` | Print collection summary without writing files |

## Data sources

| Source | What it reads |
|---|---|
| `/etc/os-release` + `$XDG_CURRENT_DESKTOP` | Distro name and desktop environment |
| `last -F reboot` (fallback `journalctl --list-boots`) | Boot count, session lengths, marathons, and daily averages |
| `~/.bash_history`, `~/.zsh_history`, or `fish_history` | Command counts and top CLI tools |
| `git log` across local repositories | Hourly, daily, and monthly commit patterns + top repos |
| `du -sk ~/*` | Top-level `~/` storage footprint (sanitized as `~/...`) |

## Chapters

| Chapter | Section | Focus |
|---|---|---|
| `00` | Origen | Period overview, OS environment, and core activity counters |
| `01` | Pulso | Monthly boots vs. commits, marathons, and daily runtime |
| `02` | Terminal | Top shell commands by category and workflow balance |
| `03` | Código | Hourly commit clock, day-of-week distribution, and top repos |
| `04` | Uso | Work/study/gaming pillars and `~/` directory footprint |
| `05` | Detox / Historia | Optional cleanup comparison and chronological milestones |
| `06` | Arquetipo | Interactive theme switcher, clipboard summary, and snapshot card |

## Tech stack

| Layer | Choice |
|---|---|
| Framework | React 19 + TypeScript |
| Build | Vite 6 |
| Collector | Zero-dependency Node.js ESM (`scripts/collect-linux.mjs`) |
| Styling | Tailwind CSS v4 |
| Motion & Icons | Framer Motion + Lucide React |
| Deployment | GitHub Pages via `.github/workflows/deploy.yml` |

## Privacy

Hardware specifications, BIOS and kernel versions, disk and battery models, encryption schemes, hostnames, and local usernames are never collected by `scripts/collect-linux.mjs` and are omitted from the repository.
