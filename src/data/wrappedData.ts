import rawWrappedData from "./wrapped.json";

export interface SystemProfile {
  readonly label: string;
  readonly year: number;
  readonly osName: string;
  readonly desktop: string;
  readonly historyFile?: string;
  readonly terminalPrompt?: string;
  readonly reposDirLabel?: string;
  readonly sources?: readonly string[];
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
  readonly engramSessions?: number;
  readonly engramObservations?: number;
  readonly engramProjects?: string;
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
  readonly detox?: DetoxComparison;
  readonly timeline?: readonly TimelineMilestone[];
  readonly archetype: {
    readonly title: string;
    readonly subtitle: string;
    readonly mantra: string;
    readonly traits: readonly string[];
    readonly bridgeLabel?: string;
  };
}

export const WRAPPED_DATA: WrappedData = rawWrappedData as WrappedData;
