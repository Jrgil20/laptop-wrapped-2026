#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const MONTHS_ES = [
  { label: "Enero", shortLabel: "Ene" },
  { label: "Febrero", shortLabel: "Feb" },
  { label: "Marzo", shortLabel: "Mar" },
  { label: "Abril", shortLabel: "Abr" },
  { label: "Mayo", shortLabel: "May" },
  { label: "Junio", shortLabel: "Jun" },
  { label: "Julio", shortLabel: "Jul" },
  { label: "Agosto", shortLabel: "Ago" },
  { label: "Septiembre", shortLabel: "Sep" },
  { label: "Octubre", shortLabel: "Oct" },
  { label: "Noviembre", shortLabel: "Nov" },
  { label: "Diciembre", shortLabel: "Dic" },
];

const DOW_ES = [
  { index: 1, label: "Lunes", shortLabel: "Lun" },
  { index: 2, label: "Martes", shortLabel: "Mar" },
  { index: 3, label: "Miércoles", shortLabel: "Mié" },
  { index: 4, label: "Jueves", shortLabel: "Jue" },
  { index: 5, label: "Viernes", shortLabel: "Vie" },
  { index: 6, label: "Sábado", shortLabel: "Sáb" },
  { index: 7, label: "Domingo", shortLabel: "Dom" },
];

const AGENT_COMMANDS = new Set([
  "agy",
  "claude",
  "opencode",
  "codex",
  "aider",
  "gemini",
  "kimi",
  "cline",
]);

const DEV_COMMANDS = new Set([
  "pnpm",
  "npm",
  "yarn",
  "bun",
  "git",
  "docker",
  "podman",
  "curl",
  "wget",
  "python",
  "python3",
  "pip",
  "pipx",
  "uv",
  "node",
  "deno",
  "cargo",
  "rustc",
  "go",
  "make",
  "cmake",
  "nvim",
  "vim",
  "vi",
  "nano",
  "code",
  "lazygit",
  "yazi",
  "ssh",
  "gh",
  "kubectl",
  "terraform",
]);

const COMMAND_NOTES = {
  sudo: "Control administrativo de paquetes y sistema",
  agy: "Orquestación de tareas en Antigravity CLI",
  claude: "Sesiones de ingeniería asistida en terminal",
  opencode: "Delegación acotada de tareas en OpenCode",
  codex: "Asistencia de código en terminal",
  pnpm: "Gestión de dependencias y scripts JS/TS",
  npm: "Ejecución y gestión de paquetes Node",
  bun: "Runtime y gestor rápido JS/TS",
  git: "Control de versiones en línea de comandos",
  docker: "Contenedores y entornos reproducibles",
  podman: "Contenedores sin daemon en Linux",
  curl: "Consultas HTTP y pruebas de endpoints",
  python3: "Automatización y scripts en Python",
  python: "Ejecución de scripts en Python",
  clear: "Limpieza frecuente del buffer de terminal",
  exit: "Cierres limpios de sesión de shell",
  ls: "Inspección rápida de archivos y directorios",
  cd: "Navegación directa entre proyectos",
  cat: "Lectura rápida de archivos en consola",
  rg: "Búsqueda ultrarrápida en código fuente",
  grep: "Filtrado de texto y registros",
  gh: "Interacción CLI con repositorios GitHub",
  nvim: "Edición modal directo en terminal",
  vim: "Edición rápida de archivos en consola",
  lazygit: "Interfaz TUI para staging y commits",
  yazi: "Gestor de archivos TUI",
};

const DEFAULT_REPO_CANDIDATES = [
  "Develop",
  "Projects",
  "projects",
  "code",
  "Code",
  "dev",
  "src",
  "workspace",
  "repos",
];

function printHelp() {
  console.log(`Usage: node scripts/collect-linux.mjs [options]

Collects local Linux workstation activity into src/data/wrapped.json
without recording hardware specs, kernel/BIOS versions, or hostnames.

Options:
  --year <YYYY>         Target year (default: current year)
  --repos-dir <path>    Directory containing git repos (repeatable or comma-separated)
  --author <pattern>    Filter git commits by author email/name
  --all-authors         Include commits from all authors in scanned repos
  --out <path>          Output JSON path (default: src/data/wrapped.json)
  --dry-run             Print summary JSON to stdout without writing a file
  --help                Show this help message
`);
}

function parseArgs(argv) {
  const options = {
    year: new Date().getFullYear(),
    reposDirs: [],
    author: "",
    allAuthors: false,
    out: "src/data/wrapped.json",
    dryRun: false,
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--help" || arg === "-h") {
      printHelp();
      process.exit(0);
    } else if (arg === "--year" && argv[i + 1]) {
      const parsed = Number.parseInt(argv[++i], 10);
      if (!Number.isNaN(parsed) && parsed >= 2000 && parsed <= 2100) {
        options.year = parsed;
      }
    } else if (arg === "--repos-dir" && argv[i + 1]) {
      const parts = argv[++i]
        .split(",")
        .map((p) => p.trim())
        .filter(Boolean);
      options.reposDirs.push(...parts);
    } else if (arg === "--author" && argv[i + 1]) {
      options.author = argv[++i];
    } else if (arg === "--all-authors") {
      options.allAuthors = true;
    } else if (arg === "--out" && argv[i + 1]) {
      options.out = argv[++i];
    } else if (arg === "--dry-run") {
      options.dryRun = true;
    }
  }

  return options;
}

function execSafe(command, args, timeout = 8000) {
  try {
    return execFileSync(command, args, {
      encoding: "utf8",
      timeout,
      stdio: ["ignore", "pipe", "ignore"],
      env: { ...process.env, LC_ALL: "C" },
    });
  } catch {
    return "";
  }
}

function toDisplayHomePath(absPath, homeDir) {
  if (absPath === homeDir) return "~";
  if (absPath.startsWith(`${homeDir}/`)) {
    return `~/${absPath.slice(homeDir.length + 1)}`;
  }
  return path.basename(absPath);
}

function formatDateYmd(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function formatDurationClock(minutes) {
  const totalMins = Math.max(0, Math.round(minutes));
  const h = Math.floor(totalMins / 60);
  const m = totalMins % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

function formatMarathonLabel(minutes) {
  const totalMins = Math.max(0, Math.round(minutes));
  const h = Math.floor(totalMins / 60);
  const m = totalMins % 60;
  return `${h}h ${String(m).padStart(2, "0")}m`;
}

function collectOsInfo() {
  let osName = "Linux";
  try {
    const content = fs.readFileSync("/etc/os-release", "utf8");
    const prettyMatch = content.match(/^PRETTY_NAME=(?:"([^"]+)"|(.+))$/m);
    const nameMatch = content.match(/^NAME=(?:"([^"]+)"|(.+))$/m);
    const rawName = (prettyMatch?.[1] || prettyMatch?.[2] || nameMatch?.[1] || nameMatch?.[2] || "").trim();
    if (rawName) {
      osName = rawName;
    }
  } catch {
    // Keep default fallback
  }

  const rawDesktop =
    process.env.XDG_CURRENT_DESKTOP ||
    process.env.DESKTOP_SESSION ||
    "TTY / Shell";
  const desktop = rawDesktop.split(":").filter(Boolean).pop() || "Linux";

  return { osName, desktop };
}

function collectSessions(year) {
  const monthlyBoots = Array(12).fill(0);
  const dowBoots = Array(7).fill(0);
  const durationsMin = [];
  const bootDates = [];
  let closedSessions = 0;
  let totalBoots = 0;

  const lastOutput = execSafe("last", ["-F", "reboot"], 10000);
  const lines = lastOutput.split("\n");
  const datePattern =
    "([A-Z][a-z]{2}\\s+[A-Z][a-z]{2}\\s+\\d+\\s+\\d{2}:\\d{2}:\\d{2}\\s+\\d{4})";
  const lineRegex = new RegExp(
    `^reboot\\s+system boot\\s+\\S+\\s+${datePattern}(?:\\s+-\\s+${datePattern}|\\s+still running)?`
  );

  const now = new Date();

  for (const line of lines) {
    const match = line.match(lineRegex);
    if (!match) continue;

    const start = new Date(match[1]);
    if (Number.isNaN(start.getTime()) || start.getFullYear() !== year) {
      continue;
    }

    totalBoots++;
    bootDates.push(start);
    monthlyBoots[start.getMonth()]++;
    const dowIdx = (start.getDay() + 6) % 7;
    dowBoots[dowIdx]++;

    if (match[2]) {
      const end = new Date(match[2]);
      if (!Number.isNaN(end.getTime()) && end >= start) {
        closedSessions++;
        durationsMin.push((end.getTime() - start.getTime()) / 60000);
      }
    } else if (line.includes("still running") && year === now.getFullYear() && now >= start) {
      durationsMin.push((now.getTime() - start.getTime()) / 60000);
    }
  }

  if (totalBoots === 0) {
    const journalOutput = execSafe("journalctl", ["--list-boots", "--no-pager"], 8000);
    for (const line of journalOutput.split("\n")) {
      const m = line.match(/(\d{4}-\d{2}-\d{2})\s+(\d{2}:\d{2}:\d{2})/);
      if (!m) continue;
      const start = new Date(`${m[1]}T${m[2]}`);
      if (Number.isNaN(start.getTime()) || start.getFullYear() !== year) continue;
      totalBoots++;
      bootDates.push(start);
      monthlyBoots[start.getMonth()]++;
      dowBoots[(start.getDay() + 6) % 7]++;
    }
  }

  bootDates.sort((a, b) => a.getTime() - b.getTime());
  const startDate = bootDates[0]
    ? formatDateYmd(bootDates[0])
    : `${year}-01-01`;
  const endDate = bootDates[bootDates.length - 1]
    ? formatDateYmd(bootDates[bootDates.length - 1])
    : formatDateYmd(now);

  const startMs = new Date(`${startDate}T00:00:00`).getTime();
  const endMs = new Date(`${endDate}T00:00:00`).getTime();
  const totalDays = Math.max(1, Math.round((endMs - startMs) / 86400000) + 1);

  const totalMinutes = durationsMin.reduce((acc, m) => acc + m, 0);
  const totalHours = Number((totalMinutes / 60).toFixed(1));
  const avgHoursPerDay = Number((totalHours / totalDays).toFixed(1));
  const avgSessionHours =
    durationsMin.length > 0
      ? Number((totalHours / durationsMin.length).toFixed(2))
      : 0;

  const sortedDurations = [...durationsMin].sort((a, b) => b - a);
  const maxDurationMin = sortedDurations[0] ?? 0;

  return {
    startDate,
    endDate,
    totalDays,
    totalBoots,
    closedSessions,
    totalHours,
    avgHoursPerDay,
    avgSessionHours,
    longestMarathon: formatMarathonLabel(maxDurationMin),
    topMarathons: sortedDurations.slice(0, 5).map(formatDurationClock),
    sessionsOver8h: durationsMin.filter((m) => m >= 480).length,
    sessionsUnder30m: durationsMin.filter((m) => m < 30).length,
    monthlyBoots,
    dowBoots,
    sourceLabel: lastOutput.trim() ? "wtmp" : "journalctl",
  };
}

function extractCommandToken(rawLine) {
  const parts = rawLine.trim().split(/\s+/);
  for (const part of parts) {
    if (!part) continue;
    if (/^[A-Za-z_][A-Za-z0-9_]*=/.test(part)) continue;
    const base = path.basename(part);
    if (/^[a-zA-Z0-9._+-]+$/.test(base)) {
      return base;
    }
    return "";
  }
  return "";
}

function classifyCommand(cmd) {
  if (AGENT_COMMANDS.has(cmd)) return "agent";
  if (DEV_COMMANDS.has(cmd)) return "dev";
  return "system";
}

function collectShellHistory(homeDir) {
  const candidates = [
    {
      label: ".bash_history",
      file: path.join(homeDir, ".bash_history"),
      parse: (content) =>
        content
          .split("\n")
          .filter((l) => l.trim() && !l.trim().startsWith("#"))
          .map(extractCommandToken),
    },
    {
      label: ".zsh_history",
      file: path.join(homeDir, ".zsh_history"),
      parse: (content) =>
        content
          .split("\n")
          .filter((l) => l.trim() && !l.trim().startsWith("#"))
          .map((l) => l.replace(/^:\s*\d+:\d+;/, ""))
          .map(extractCommandToken),
    },
    {
      label: "fish_history",
      file: path.join(homeDir, ".local/share/fish/fish_history"),
      parse: (content) =>
        content
          .split("\n")
          .filter((l) => l.trim().startsWith("- cmd:"))
          .map((l) => l.replace(/^\s*-\s*cmd:\s*/, ""))
          .map(extractCommandToken),
    },
  ];

  let best = { label: ".bash_history", tokens: [] };

  for (const candidate of candidates) {
    try {
      if (!fs.existsSync(candidate.file)) continue;
      const content = fs.readFileSync(candidate.file, "utf8");
      const tokens = candidate.parse(content).filter(Boolean);
      if (tokens.length > best.tokens.length) {
        best = { label: candidate.label, tokens };
      }
    } catch {
      // Ignore unreadable history files
    }
  }

  const counts = new Map();
  for (const token of best.tokens) {
    counts.set(token, (counts.get(token) ?? 0) + 1);
  }

  const topCommands = [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 12)
    .map(([command, count]) => ({
      command,
      count,
      category: classifyCommand(command),
      note: COMMAND_NOTES[command] ?? "Uso frecuente en sesión de terminal",
    }));

  return {
    historyFile: best.label,
    totalCommands: best.tokens.length,
    topCommands,
  };
}

function findGitRepos(rootDir, maxDepth = 3) {
  const repos = [];
  const skip = new Set([
    "node_modules",
    ".cache",
    "dist",
    "build",
    "target",
    "vendor",
    ".venv",
  ]);

  function walk(dir, depth) {
    if (depth > maxDepth) return;
    let entries = [];
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }

    if (entries.some((e) => e.name === ".git")) {
      repos.push(dir);
      return;
    }

    for (const entry of entries) {
      if (!entry.isDirectory()) continue;
      if (entry.name.startsWith(".") || skip.has(entry.name)) continue;
      walk(path.join(dir, entry.name), depth + 1);
    }
  }

  walk(rootDir, 0);
  return repos;
}

function collectGitActivity(homeDir, year, requestedDirs, authorOpt, allAuthors) {
  const dirs = [];
  if (requestedDirs.length > 0) {
    for (const dir of requestedDirs) {
      const resolved = dir.startsWith("~/")
        ? path.join(homeDir, dir.slice(2))
        : path.resolve(dir);
      if (fs.existsSync(resolved)) dirs.push(resolved);
    }
  } else {
    for (const candidate of DEFAULT_REPO_CANDIDATES) {
      const full = path.join(homeDir, candidate);
      if (fs.existsSync(full)) dirs.push(full);
    }
  }

  const reposDirLabel =
    dirs.length === 1
      ? toDisplayHomePath(dirs[0], homeDir)
      : dirs.length > 1
        ? dirs.map((d) => toDisplayHomePath(d, homeDir)).join(", ")
        : "repos";

  let author = "";
  if (!allAuthors) {
    if (authorOpt) {
      author = authorOpt;
    } else {
      author =
        execSafe("git", ["config", "--global", "user.email"]).trim() ||
        execSafe("git", ["config", "--global", "user.name"]).trim();
    }
  }

  const repoPaths = [...new Set(dirs.flatMap((d) => findGitRepos(d, 3)))];
  const monthlyCommits = Array(12).fill(0);
  const dowCommits = Array(7).fill(0);
  const hourlyCommits = Array(24).fill(0);
  const repoStats = [];

  for (const repoPath of repoPaths) {
    const args = [
      "-C",
      repoPath,
      "log",
      `--since=${year}-01-01T00:00:00`,
      `--until=${year}-12-31T23:59:59`,
      "--format=%aI",
    ];
    if (author) {
      args.push(`--author=${author}`);
    }

    const logOutput = execSafe("git", args, 8000).trim();
    if (!logOutput) continue;

    const lines = logOutput.split("\n").filter(Boolean);
    let repoCommits = 0;
    let minMonth = 11;
    let maxMonth = 0;

    for (const iso of lines) {
      const match = iso.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):/);
      if (!match) continue;
      const commitYear = Number.parseInt(match[1], 10);
      if (commitYear !== year) continue;

      const monthIdx = Number.parseInt(match[2], 10) - 1;
      const dayNum = Number.parseInt(match[3], 10);
      const hour = Number.parseInt(match[4], 10);
      const dowDate = new Date(Date.UTC(commitYear, monthIdx, dayNum));
      const dowIdx = (dowDate.getUTCDay() + 6) % 7;

      repoCommits++;
      monthlyCommits[monthIdx]++;
      dowCommits[dowIdx]++;
      hourlyCommits[hour]++;
      if (monthIdx < minMonth) minMonth = monthIdx;
      if (monthIdx > maxMonth) maxMonth = monthIdx;
    }

    if (repoCommits > 0) {
      const firstMonth = `${year}-${String(minMonth + 1).padStart(2, "0")}`;
      const lastMonth = `${year}-${String(maxMonth + 1).padStart(2, "0")}`;
      const spanLabel =
        minMonth === maxMonth
          ? `${MONTHS_ES[minMonth].shortLabel} ${year}`
          : `${MONTHS_ES[minMonth].shortLabel} – ${MONTHS_ES[maxMonth].shortLabel}`;

      repoStats.push({
        name: path.basename(repoPath),
        commits: repoCommits,
        firstMonth,
        lastMonth,
        spanLabel,
        focus:
          repoCommits >= 100
            ? "Proyecto principal del período"
            : repoCommits >= 25
              ? "Iteración sostenida"
              : "Desarrollo puntual",
      });
    }
  }

  repoStats.sort((a, b) => b.commits - a.commits);

  const totalCommits = monthlyCommits.reduce((a, b) => a + b, 0);
  const nocturnalCommits = hourlyCommits.reduce(
    (sum, c, h) => (h >= 22 || h < 5 ? sum + c : sum),
    0
  );
  const nocturnalPct =
    totalCommits > 0 ? Math.round((nocturnalCommits / totalCommits) * 100) : 0;

  let peakHour = 0;
  for (let h = 1; h < 24; h++) {
    if (hourlyCommits[h] > hourlyCommits[peakHour]) peakHour = h;
  }

  let peakDowIdx = 0;
  for (let i = 1; i < 7; i++) {
    if (dowCommits[i] > dowCommits[peakDowIdx]) peakDowIdx = i;
  }

  return {
    reposDirLabel,
    totalCommits,
    monthlyCommits,
    dowCommits,
    hourlyCommits,
    nocturnalCommits,
    nocturnalPct,
    peakHour,
    peakHourCommits: hourlyCommits[peakHour] ?? 0,
    peakDow: DOW_ES[peakDowIdx].label,
    peakDowCommits: dowCommits[peakDowIdx] ?? 0,
    repos: repoStats.slice(0, 9),
  };
}

function classifyStoragePillar(displayPath) {
  const lower = displayPath.toLowerCase();
  if (
    lower.includes("steam") ||
    lower.includes("flatpak") ||
    lower.includes("games") ||
    lower.includes("videos") ||
    lower.includes("music")
  ) {
    return "gaming";
  }
  if (
    lower.includes("doc") ||
    lower.includes("arduino") ||
    lower.includes("uni") ||
    lower.includes("obsidian")
  ) {
    return "uni";
  }
  return "dev";
}

function collectDiskFootprint(homeDir) {
  const candidates = new Set();
  try {
    for (const entry of fs.readdirSync(homeDir, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      if (entry.name.startsWith(".")) continue;
      candidates.add(path.join(homeDir, entry.name));
    }
  } catch {
    // Ignore unreadable home
  }

  for (const hidden of [
    ".steam",
    ".local/share/flatpak",
    ".cargo",
    ".ollama",
    ".cache",
  ]) {
    const full = path.join(homeDir, hidden);
    if (fs.existsSync(full)) candidates.add(full);
  }

  const items = [];
  for (const target of candidates) {
    const out = execSafe("du", ["-sk", target], 5000).trim();
    const kb = Number.parseInt(out.split(/\s+/)[0] ?? "", 10);
    if (Number.isNaN(kb)) continue;
    const sizeGb = Number((kb / (1024 * 1024)).toFixed(1));
    if (sizeGb < 0.2) continue;

    const displayPath = toDisplayHomePath(target, homeDir);
    const label = path.basename(target).replace(/^\./, "");
    items.push({
      path: displayPath,
      sizeGb,
      label: label.charAt(0).toUpperCase() + label.slice(1),
      pillarId: classifyStoragePillar(displayPath),
    });
  }

  items.sort((a, b) => b.sizeGb - a.sizeGb);
  return items.slice(0, 5);
}

function buildWrappedPayload(options) {
  const homeDir = os.homedir();
  const osInfo = collectOsInfo();
  const sessions = collectSessions(options.year);
  const shell = collectShellHistory(homeDir);
  const git = collectGitActivity(
    homeDir,
    options.year,
    options.reposDirs,
    options.author,
    options.allAuthors
  );
  const storageItems = collectDiskFootprint(homeDir);

  let firstActiveMonth = 11;
  let lastActiveMonth = 0;
  for (let m = 0; m < 12; m++) {
    if (sessions.monthlyBoots[m] > 0 || git.monthlyCommits[m] > 0) {
      if (m < firstActiveMonth) firstActiveMonth = m;
      if (m > lastActiveMonth) lastActiveMonth = m;
    }
  }
  if (firstActiveMonth > lastActiveMonth) {
    firstActiveMonth = 0;
    lastActiveMonth = 11;
  }

  let peakBootMonthIdx = firstActiveMonth;
  let peakCommitMonthIdx = firstActiveMonth;
  for (let m = firstActiveMonth; m <= lastActiveMonth; m++) {
    if (sessions.monthlyBoots[m] > sessions.monthlyBoots[peakBootMonthIdx]) {
      peakBootMonthIdx = m;
    }
    if (git.monthlyCommits[m] > git.monthlyCommits[peakCommitMonthIdx]) {
      peakCommitMonthIdx = m;
    }
  }

  const monthly = [];
  for (let m = firstActiveMonth; m <= lastActiveMonth; m++) {
    const boots = sessions.monthlyBoots[m];
    const commits = git.monthlyCommits[m];
    let highlight;
    if (m === peakCommitMonthIdx && git.totalCommits > 0) {
      const pct = Math.round((commits / git.totalCommits) * 100);
      highlight = `${pct}% de los commits del período (${commits})`;
    } else if (m === peakBootMonthIdx && boots > 0) {
      highlight = `Mes con más arranques (${boots})`;
    }

    monthly.push({
      key: `${options.year}-${String(m + 1).padStart(2, "0")}`,
      label: MONTHS_ES[m].label,
      shortLabel: MONTHS_ES[m].shortLabel,
      boots,
      commits,
      ...(highlight ? { highlight } : {}),
    });
  }

  const byDayOfWeek = DOW_ES.map((d, idx) => ({
    index: d.index,
    label: d.label,
    shortLabel: d.shortLabel,
    boots: sessions.dowBoots[idx],
    commits: git.dowCommits[idx],
  }));

  const commitsByHour = git.hourlyCommits.map((commits, hour) => ({
    hour,
    label: `${String(hour).padStart(2, "0")}:00`,
    commits,
    isNocturnal: hour >= 22 || hour < 5,
  }));

  const devStorageGb = storageItems
    .filter((s) => s.pillarId === "dev")
    .reduce((acc, s) => acc + s.sizeGb, 0);
  const uniStorageGb = storageItems
    .filter((s) => s.pillarId === "uni")
    .reduce((acc, s) => acc + s.sizeGb, 0);
  const gamingStorageGb = storageItems
    .filter((s) => s.pillarId === "gaming")
    .reduce((acc, s) => acc + s.sizeGb, 0);

  const devWeight = Math.max(20, git.totalCommits > 0 ? 55 : 40);
  const gamingWeight = gamingStorageGb > 0 ? 20 : 15;
  const uniWeight = 100 - devWeight - gamingWeight;

  const pillars = [
    {
      id: "dev",
      title: "Desarrollo y Terminal",
      sharePct: devWeight,
      subtitle: "El motor principal del equipo",
      summary: `Actividad de desarrollo registrada en ${git.reposDirLabel} e historial de comandos en ${shell.historyFile}.`,
      highlights: [
        `${git.totalCommits} commits distribuidos en ${git.repos.length} repositorios activos`,
        `${shell.totalCommands} comandos registrados en ~/${shell.historyFile}`,
        `${devStorageGb.toFixed(1)} GB en carpetas principales de desarrollo`,
      ],
      stack: shell.topCommands.slice(0, 6).map((c) => c.command),
    },
    {
      id: "uni",
      title: "Estudio, Docs y Notas",
      sharePct: uniWeight,
      subtitle: "Documentación y trabajo diario",
      summary: "Espacio dedicado a material académico, apuntes y archivos de consulta.",
      highlights: [
        `${uniStorageGb.toFixed(1)} GB en carpetas de documentos y estudio`,
        `Promedio de ${sessions.avgHoursPerDay} h/día durante ${sessions.totalDays} días`,
      ],
      stack: ["Obsidian", "Markdown", "CLI"],
    },
    {
      id: "gaming",
      title: "Ocio, Multimedia y Apps",
      sharePct: gamingWeight,
      subtitle: "Entretenimiento y utilidades",
      summary: "Uso de almacenamiento en aplicaciones, multimedia y librerías locales.",
      highlights: [
        `${gamingStorageGb.toFixed(1)} GB en multimedia, Flatpak o juegos`,
        `${sessions.sessionsUnder30m} sesiones rápidas menores a 30 minutos`,
      ],
      stack: storageItems
        .filter((s) => s.pillarId === "gaming")
        .map((s) => s.label),
    },
  ];

  const topRepo = git.repos[0];
  const topCmd = shell.topCommands[0];
  const timeline = [
    {
      id: "start",
      dateLabel: sessions.startDate,
      title: `Inicio de actividad ${options.year}`,
      badge: "Origen",
      description: `Primer registro de sesión detectado en ${sessions.sourceLabel} sobre ${osInfo.osName}.`,
      artifacts: [osInfo.osName.split(" ")[0] || "Linux", sessions.sourceLabel],
    },
    {
      id: "peak-boots",
      dateLabel: `${MONTHS_ES[peakBootMonthIdx].shortLabel} ${options.year}`,
      title: "Mes con más arranques",
      badge: `${sessions.monthlyBoots[peakBootMonthIdx]} boots`,
      description: `Pico mensual de actividad de encendido con ${sessions.monthlyBoots[peakBootMonthIdx]} sesiones iniciadas.`,
      artifacts: [MONTHS_ES[peakBootMonthIdx].label, `${sessions.totalBoots} total`],
    },
    ...(git.totalCommits > 0
      ? [
          {
            id: "peak-commits",
            dateLabel: `${MONTHS_ES[peakCommitMonthIdx].shortLabel} ${options.year}`,
            title: "Sprint principal de código",
            badge: `${git.monthlyCommits[peakCommitMonthIdx]} commits`,
            description: topRepo
              ? `Mayor ritmo de commits del año, liderado por ${topRepo.name} (${topRepo.commits} commits).`
              : "Mayor concentración mensual de commits del período.",
            artifacts: [
              MONTHS_ES[peakCommitMonthIdx].label,
              ...(topRepo ? [topRepo.name] : []),
            ],
          },
        ]
      : []),
    {
      id: "close",
      dateLabel: sessions.endDate,
      title: "Corte del reporte",
      badge: `${sessions.totalHours}h`,
      description: `Cierre del snapshot con ${sessions.totalHours} horas acumuladas y ${git.totalCommits} commits.`,
      artifacts: [shell.historyFile, "git"],
    },
  ];

  const isNocturnal = git.nocturnalPct >= 25;
  const peakHourLabel = `${String(git.peakHour).padStart(2, "0")}:00`;

  const payload = {
    system: {
      label: "Laptop",
      year: options.year,
      osName: osInfo.osName,
      desktop: osInfo.desktop,
      historyFile: shell.historyFile,
      terminalPrompt: `dev@laptop:~ — ${osInfo.desktop.toLowerCase()}`,
      reposDirLabel: git.reposDirLabel,
      sources: [sessions.sourceLabel, shell.historyFile, "git", "du"],
    },
    period: {
      startDate: sessions.startDate,
      endDate: sessions.endDate,
      totalDays: sessions.totalDays,
      totalBoots: sessions.totalBoots,
      closedSessions: sessions.closedSessions,
      totalHours: sessions.totalHours,
      avgHoursPerDay: sessions.avgHoursPerDay,
      avgSessionHours: sessions.avgSessionHours,
      longestMarathon: sessions.longestMarathon,
      topMarathons: sessions.topMarathons,
      sessionsOver8h: sessions.sessionsOver8h,
      sessionsUnder30m: sessions.sessionsUnder30m,
      totalBashCommands: shell.totalCommands,
      totalCommits: git.totalCommits,
      peakHour: git.peakHour,
      peakHourCommits: git.peakHourCommits,
      nocturnalCommits: git.nocturnalCommits,
      nocturnalPct: git.nocturnalPct,
      peakDow: git.peakDow,
      peakDowCommits: git.peakDowCommits,
    },
    monthly,
    byDayOfWeek,
    commitsByHour,
    topCommands: shell.topCommands,
    repos: git.repos,
    storageItems,
    pillars,
    timeline,
    archetype: {
      title: isNocturnal
        ? "Búho Nocturno de Terminal"
        : "Constructor Metódico en Linux",
      subtitle: `Laptop Wrapped · Edición ${options.year}`,
      mantra: `${sessions.totalHours} horas de actividad, ${git.totalCommits} commits con pico a las ${peakHourLabel} (${git.peakDow}) y ${shell.totalCommands} comandos en ${shell.historyFile}.`,
      traits: [
        `${git.nocturnalPct}% de commits entre 22:00 y 05:00`,
        topCmd
          ? `Comando #1: ${topCmd.command} (${topCmd.count} usos)`
          : `${shell.totalCommands} comandos en terminal`,
        `${sessions.avgHoursPerDay} horas/día de máquina activa`,
        topRepo
          ? `Repo #1: ${topRepo.name} (${topRepo.commits} commits)`
          : `${git.repos.length} repositorios activos`,
      ],
    },
  };

  return payload;
}

function main() {
  const options = parseArgs(process.argv.slice(2));
  const payload = buildWrappedPayload(options);
  const serialized = `${JSON.stringify(payload, null, 2)}\n`;

  const username = os.userInfo().username;
  if (username && username.length > 2 && serialized.includes(username)) {
    throw new Error(
      "Privacy guard triggered: output contains local username. Aborting write."
    );
  }

  if (options.dryRun) {
    console.log(
      JSON.stringify(
        {
          system: payload.system,
          period: payload.period,
          monthsCount: payload.monthly.length,
          topCommandsCount: payload.topCommands.length,
          reposCount: payload.repos.length,
          storageItemsCount: payload.storageItems.length,
        },
        null,
        2
      )
    );
    return;
  }

  const outPath = path.resolve(options.out);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, serialized, "utf8");
  console.log(`Generated ${toDisplayHomePath(outPath, os.homedir())} (${payload.period.totalBoots} boots, ${payload.period.totalCommits} commits, ${payload.period.totalBashCommands} shell cmds).`);
}

main();
