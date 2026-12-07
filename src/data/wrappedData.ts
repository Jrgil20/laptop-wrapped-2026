export interface SystemProfile {
  readonly label: string;
  readonly osName: string;
  readonly desktop: string;
}

export interface PeriodSummary {
  readonly startDate: string;
  readonly endDate: string;
  readonly totalDays: number;
  readonly totalBoots: number;
  readonly closedSessions: number;
  readonly totalHours: number;
  readonly avgHoursPerDay: number;
  readonly avgSessionHours: number;
  readonly longestMarathon: string;
  readonly topMarathons: readonly string[];
  readonly sessionsOver8h: number;
  readonly sessionsUnder30m: number;
  readonly engramSessions: number;
  readonly engramObservations: number;
  readonly engramProjects: string;
  readonly totalBashCommands: number;
  readonly totalCommits: number;
  readonly peakHour: number;
  readonly peakHourCommits: number;
  readonly nocturnalCommits: number;
  readonly nocturnalPct: number;
  readonly peakDow: string;
  readonly peakDowCommits: number;
}

export interface MonthlyMetric {
  readonly key: string;
  readonly label: string;
  readonly shortLabel: string;
  readonly boots: number;
  readonly commits: number;
  readonly highlight?: string;
}

export interface DayOfWeekMetric {
  readonly index: number;
  readonly label: string;
  readonly shortLabel: string;
  readonly boots: number;
  readonly commits: number;
}

export interface HourlyCommit {
  readonly hour: number;
  readonly label: string;
  readonly commits: number;
  readonly isNocturnal: boolean;
}

export type CommandCategory = "agent" | "dev" | "system";

export interface CommandStat {
  readonly command: string;
  readonly count: number;
  readonly category: CommandCategory;
  readonly note: string;
}

export interface RepoStat {
  readonly name: string;
  readonly commits: number;
  readonly firstMonth: string;
  readonly lastMonth: string;
  readonly spanLabel: string;
  readonly focus: string;
}

export interface StorageItem {
  readonly path: string;
  readonly sizeGb: number;
  readonly label: string;
  readonly pillarId: "dev" | "uni" | "gaming";
}

export interface UsagePillar {
  readonly id: "dev" | "uni" | "gaming";
  readonly title: string;
  readonly sharePct: number;
  readonly subtitle: string;
  readonly summary: string;
  readonly highlights: readonly string[];
  readonly stack: readonly string[];
}

export interface DetoxComparison {
  readonly date: string;
  readonly docPath: string;
  readonly freedTotalGb: number;
  readonly rootBeforeGb: number;
  readonly rootBeforePct: number;
  readonly rootAfterGb: number;
  readonly rootAfterPct: number;
  readonly rootTodayGb: number;
  readonly rootTodayPct: number;
  readonly cacheBeforeGb: number;
  readonly cacheAfterMb: number;
  readonly dockerImagesBefore: number;
  readonly dockerImagesAfter: number;
  readonly dockerBuildCacheFreedGb: number;
  readonly sdMigration: string;
  readonly sdAudioCount: number;
  readonly sdArtistCount: number;
  readonly sdDocsCount: number;
  readonly purgedApps: readonly { readonly name: string; readonly detail: string }[];
}

export interface TimelineMilestone {
  readonly id: string;
  readonly dateLabel: string;
  readonly title: string;
  readonly badge: string;
  readonly description: string;
  readonly artifacts: readonly string[];
}

export interface WrappedData {
  readonly system: SystemProfile;
  readonly period: PeriodSummary;
  readonly monthly: readonly MonthlyMetric[];
  readonly byDayOfWeek: readonly DayOfWeekMetric[];
  readonly commitsByHour: readonly HourlyCommit[];
  readonly topCommands: readonly CommandStat[];
  readonly repos: readonly RepoStat[];
  readonly storageItems: readonly StorageItem[];
  readonly pillars: readonly UsagePillar[];
  readonly detox: DetoxComparison;
  readonly timeline: readonly TimelineMilestone[];
  readonly archetype: {
    readonly title: string;
    readonly subtitle: string;
    readonly mantra: string;
    readonly traits: readonly string[];
  };
}

const RAW_HOURLY_COMMITS: readonly number[] = [
  54, 84, 52, 31, 28, 37, 27, 15, 45, 36, 47, 60, 51, 44, 28, 45, 36, 54, 33, 52, 50, 42, 25, 45,
];

export const WRAPPED_DATA: WrappedData = {
  system: {
    label: "Laptop",
    osName: "Pop!_OS 24.04 LTS",
    desktop: "COSMIC",
  },
  period: {
    startDate: "2026-04-27",
    endDate: "2026-12-07",
    totalDays: 224,
    totalBoots: 514,
    closedSessions: 513,
    totalHours: 1556.4,
    avgHoursPerDay: 6.9,
    avgSessionHours: 3.03,
    longestMarathon: "23h 02m",
    topMarathons: ["23:02", "21:03", "21:03", "20:27", "20:17"],
    sessionsOver8h: 57,
    sessionsUnder30m: 172,
    engramSessions: 86,
    engramObservations: 250,
    engramProjects: "12+",
    totalBashCommands: 1777,
    totalCommits: 1021,
    peakHour: 1,
    peakHourCommits: 84,
    nocturnalCommits: 319,
    nocturnalPct: 31,
    peakDow: "Sábado",
    peakDowCommits: 431,
  },
  monthly: [
    { key: "2026-04", label: "Abril", shortLabel: "Abr", boots: 25, commits: 2, highlight: "Instalación Pop!_OS (27 abr)" },
    { key: "2026-05", label: "Mayo", shortLabel: "May", boots: 86, commits: 85, highlight: "Mes con más arranques (86)" },
    { key: "2026-06", label: "Junio", shortLabel: "Jun", boots: 64, commits: 12 },
    { key: "2026-07", label: "Julio", shortLabel: "Jul", boots: 81, commits: 54, highlight: "Inicio de dev-ai-toolkit y CapMark" },
    { key: "2026-08", label: "Agosto", shortLabel: "Ago", boots: 51, commits: 30 },
    { key: "2026-09", label: "Septiembre", shortLabel: "Sep", boots: 73, commits: 0 },
    { key: "2026-10", label: "Octubre", shortLabel: "Oct", boots: 66, commits: 698, highlight: "68% de los commits del año" },
    { key: "2026-11", label: "Noviembre", shortLabel: "Nov", boots: 54, commits: 89, highlight: "Stack terminal y gentle-ai" },
    { key: "2026-12", label: "Diciembre", shortLabel: "Dic", boots: 14, commits: 51, highlight: "Detox 56 GB y agent-bridge v0.2" },
  ],
  byDayOfWeek: [
    { index: 1, label: "Lunes", shortLabel: "Lun", boots: 93, commits: 39 },
    { index: 2, label: "Martes", shortLabel: "Mar", boots: 84, commits: 65 },
    { index: 3, label: "Miércoles", shortLabel: "Mié", boots: 77, commits: 61 },
    { index: 4, label: "Jueves", shortLabel: "Jue", boots: 93, commits: 202 },
    { index: 5, label: "Viernes", shortLabel: "Vie", boots: 73, commits: 43 },
    { index: 6, label: "Sábado", shortLabel: "Sáb", boots: 45, commits: 431 },
    { index: 7, label: "Domingo", shortLabel: "Dom", boots: 49, commits: 180 },
  ],
  commitsByHour: RAW_HOURLY_COMMITS.map((commits, hour) => ({
    hour,
    label: `${String(hour).padStart(2, "0")}:00`,
    commits,
    isNocturnal: hour >= 22 || hour < 5,
  })),
  topCommands: [
    { command: "sudo", count: 171, category: "system", note: "Control total de paquetes, red y sistema" },
    { command: "agy", count: 105, category: "agent", note: "Orquestación diaria en Antigravity CLI" },
    { command: "pnpm", count: 93, category: "dev", note: "Gestor único JS/TS, cero npm" },
    { command: "clear", count: 55, category: "system", note: "Disciplina de terminal limpia" },
    { command: "claude", count: 51, category: "agent", note: "Sesiones de ingeniería asistida" },
    { command: "exit", count: 50, category: "system", note: "Cierres limpios de shell" },
    { command: "echo", count: 37, category: "system", note: "Inspección rápida de variables y salida" },
    { command: "git", count: 31, category: "dev", note: "Control de versiones directo en CLI" },
    { command: "curl", count: 27, category: "dev", note: "Pruebas de endpoints y descargas" },
    { command: "docker", count: 22, category: "dev", note: "Contenedores y limpieza de build cache" },
    { command: "opencode", count: 18, category: "agent", note: "Delegación acotada de tareas en OpenCode" },
  ],
  repos: [
    { name: "mus3o", commits: 533, firstMonth: "2026-10", lastMonth: "2026-10", spanLabel: "Oct 2026", focus: "Sprint masivo de producto" },
    { name: "Dry-Cleaning", commits: 159, firstMonth: "2026-04", lastMonth: "2026-08", spanLabel: "Abr – Ago", focus: "Sistema comercial sostenido" },
    { name: "IA_Aplicada", commits: 129, firstMonth: "2026-10", lastMonth: "2026-12", spanLabel: "Oct – Dic", focus: "Proyectos universitarios de IA" },
    { name: "edge-clean-copilot", commits: 69, firstMonth: "2026-10", lastMonth: "2026-11", spanLabel: "Oct – Nov", focus: "Asistencia e inferencia local" },
    { name: "dev-ai-toolkit", commits: 68, firstMonth: "2026-07", lastMonth: "2026-12", spanLabel: "Jul – Dic", focus: "Skills, evals y pipeline anti-slop" },
    { name: "CapMark", commits: 40, firstMonth: "2026-07", lastMonth: "2026-11", spanLabel: "Jul – Nov", focus: "Iteración continua de verano a otoño" },
    { name: "tg-dev-bridge", commits: 13, firstMonth: "2026-10", lastMonth: "2026-10", spanLabel: "Oct 2026", focus: "Puente de flujo con Telegram" },
    { name: "TriUnityHR", commits: 5, firstMonth: "2026-10", lastMonth: "2026-10", spanLabel: "Oct 2026", focus: "Módulo de gestión RR.HH." },
    { name: "ucab-ia-aplicada-workshops", commits: 5, firstMonth: "2026-10", lastMonth: "2026-11", spanLabel: "Oct – Nov", focus: "Talleres académicos UCAB" },
  ],
  storageItems: [
    { path: "~/.steam", sizeGb: 15.0, label: "Steam", pillarId: "gaming" },
    { path: "~/Develop", sizeGb: 8.5, label: "Repositorios", pillarId: "dev" },
    { path: "~/.local/share/flatpak", sizeGb: 7.1, label: "Apps Flatpak", pillarId: "gaming" },
    { path: "~/models-staging", sizeGb: 5.7, label: "Modelos (qwen3.5-9b + reranker)", pillarId: "dev" },
    { path: "~/Android", sizeGb: 3.0, label: "Android SDK", pillarId: "dev" },
  ],
  pillars: [
    {
      id: "dev",
      title: "Desarrollo e IA en Terminal",
      sharePct: 60,
      subtitle: "El motor principal del equipo",
      summary: "Transición completa desde IDEs pesados hacia flujos terminal-first con agentes, memoria persistente en Engram y puente entre PCs.",
      highlights: [
        "8.5 GB en ~/Develop + 5.7 GB en ~/models-staging (qwen3.5-9b y reranker)",
        "11 imágenes Docker activas y Android SDK (3.0 GB)",
        "Túnel WireGuard wg0 + agent-bridge v0.2 hacia la PC Windows secundaria",
      ],
      stack: ["agy", "claude", "opencode", "pnpm", "bun", "Docker", "yazi", "lazygit", "delta", "Engram"],
    },
    {
      id: "uni",
      title: "Universidad y Electrónica",
      sharePct: 25,
      subtitle: "Ingeniería, cálculo y hardware",
      summary: "Material académico clasificado entre Home y tarjeta SD, junto con prácticas recientes de microcontroladores y simulación numérica.",
      highlights: [
        "~396 archivos universitarios en Documents + 198 documentos en la SD",
        "Prácticas en ~/Arduino: I2C_Scanner, Keypad_Mapper, ControlAcceso, SimonSays",
        "Cálculo científico y documentación diaria con Octave, GeoGebra y Obsidian",
      ],
      stack: ["Arduino", "Octave", "GeoGebra", "Obsidian", "IA_Aplicada", "UCAB Workshops"],
    },
    {
      id: "gaming",
      title: "Gaming, Multimedia y Red",
      sharePct: 15,
      subtitle: "Ocio y herramientas cotidianas",
      summary: "Mayor huella individual de almacenamiento en Steam, respaldada por streaming en GeForce NOW y biblioteca multimedia ordenada.",
      highlights: [
        "15.0 GB en ~/.steam (carpeta más pesada del home) + GeForce NOW",
        "167 audios legibles organizados en 73 carpetas de artista en la SD",
        "501 fotos, 48 videos y stack de privacidad (Proton VPN, Mullvad, Bitwarden)",
      ],
      stack: ["Steam", "GeForce NOW", "Vivaldi", "VLC", "OBS Studio", "Telegram", "Proton VPN", "Mullvad"],
    },
  ],
  detox: {
    date: "2026-12-03",
    docPath: "~/ORGANIZACION-2026-12-03.md",
    freedTotalGb: 56,
    rootBeforeGb: 137,
    rootBeforePct: 64,
    rootAfterGb: 81,
    rootAfterPct: 38,
    rootTodayGb: 89,
    rootTodayPct: 42,
    cacheBeforeGb: 1.6,
    cacheAfterMb: 46,
    dockerImagesBefore: 50,
    dockerImagesAfter: 11,
    dockerBuildCacheFreedGb: 24.35,
    sdMigration: "117 GB exFAT → ext4 (etiqueta data, montaje udisks)",
    sdAudioCount: 167,
    sdArtistCount: 73,
    sdDocsCount: 198,
    purgedApps: [
      { name: "VS Code 1.143.0", detail: "~1 GB + repos Microsoft" },
      { name: "Cursor 3.4.20", detail: "~874 MB + config" },
      { name: "Firefox 159", detail: "Perfil + caché" },
      { name: "Thunderbird 140", detail: "Caché IMAP" },
    ],
  },
  timeline: [
    {
      id: "install",
      dateLabel: "27 abr 2026",
      title: "Nacimiento en Pop!_OS 24.04",
      badge: "Origen",
      description: "Primer arranque a las 15:56. Se configuran lector de huella (fprintd), git, python3-pip, neofetch y conky.",
      artifacts: ["Pop!_OS 24.04", "fprintd", "git"],
    },
    {
      id: "may-base",
      dateLabel: "May 2026",
      title: "Base dev y llegada de Antigravity",
      badge: "86 boots",
      description: "Se instalan Docker (4 may), Octave (8 may), Antigravity (11 may) y lynis (15 may). Récord mensual de arranques.",
      artifacts: ["Docker CE", "Antigravity", "Octave"],
    },
    {
      id: "jun-jul",
      dateLabel: "Jun – Jul 2026",
      title: "Stack completo y primeros pilares",
      badge: "Tooling",
      description: "Entran Steam, lm-sensors, gh, git-lfs, OpenJDK 21 y Android SDK. Nacen dev-ai-toolkit (1 jul) y CapMark (5 jul).",
      artifacts: ["dev-ai-toolkit", "CapMark", "OpenJDK 21"],
    },
    {
      id: "aug-oct",
      dateLabel: "Ago – Oct 2026",
      title: "Explosión de commits y redes",
      badge: "698 commits",
      description: "Llegan codex, kimi, Engram (27 oct), Proton VPN y WireGuard (24 oct). Octubre concentra el 68% de los commits con mus3o (533).",
      artifacts: ["mus3o", "Engram", "WireGuard"],
    },
    {
      id: "nov-cli",
      dateLabel: "Nov 2026",
      title: "Consolidación CLI y agentes",
      badge: "Terminal-first",
      description: "Se agregan pipx, mullvad-vpn (7 nov) y el 17 nov se integra gentle-ai con Engram compartido, yazi, lazygit y delta.",
      artifacts: ["gentle-ai", "yazi + lazygit", "mullvad-vpn"],
    },
    {
      id: "dec-arduino",
      dateLabel: "2 dic 2026",
      title: "Arduino, Bun y OpenCode",
      badge: "Hardware",
      description: "Jornada de prácticas electrónicas en ~/Arduino junto con la adopción de bun y opencode para tareas acotadas.",
      artifacts: ["Arduino", "bun", "opencode"],
    },
    {
      id: "dec-detox",
      dateLabel: "3 dic 2026",
      title: "Gran Detox de ~56 GB",
      badge: "-56 GB",
      description: "Purga de VS Code, Cursor, Firefox y Thunderbird; poda de 24.35 GB de build cache en Docker; SD migrada a ext4 y clasificada.",
      artifacts: ["ORGANIZACION-2026-12-03.md", "ext4", "file-organization"],
    },
    {
      id: "dec-bridge",
      dateLabel: "4 – 7 dic 2026",
      title: "Puente multi-PC y cierre",
      badge: "En línea",
      description: "Instalación de perplexity, túnel WireGuard wg0 activo con la PC Windows secundaria y despliegue de agent-bridge v0.2.",
      artifacts: ["agent-bridge v0.2", "WireGuard wg0", "perplexity"],
    },
  ],
  archetype: {
    title: "Búho Nocturno de Agentes y Terminal",
    subtitle: "Laptop Wrapped · Edición 2026",
    mantra: "Mientras el resto duerme, ejecutas agy, pnpm y commits a la 1:00 AM un sábado, y cierras el año tendiendo un túnel WireGuard entre máquinas.",
    traits: [
      "31% de commits entre 22:00 y 05:00",
      "0 usos de npm frente a 93 de pnpm",
      "6.9 horas/día de máquina activa",
      "De IDEs pesados a terminal pura con agentes",
    ],
  },
};
