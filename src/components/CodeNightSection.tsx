import { useState } from "react";
import { motion } from "framer-motion";
import { GitCommitHorizontal, Moon, Calendar, FolderGit2 } from "lucide-react";
import type {
  DayOfWeekMetric,
  HourlyCommit,
  PeriodSummary,
  RepoStat,
  SystemProfile,
} from "../data/wrappedData";

interface CodeNightSectionProps {
  readonly system: SystemProfile;
  readonly period: PeriodSummary;
  readonly commitsByHour: readonly HourlyCommit[];
  readonly byDayOfWeek: readonly DayOfWeekMetric[];
  readonly repos: readonly RepoStat[];
}

type RepoSort = "commits" | "recent";

export function CodeNightSection({
  system,
  period,
  commitsByHour,
  byDayOfWeek,
  repos,
}: CodeNightSectionProps) {
  const [selectedHour, setSelectedHour] = useState<HourlyCommit>(
    commitsByHour[period.peakHour] ?? commitsByHour[0]
  );
  const [repoSort, setRepoSort] = useState<RepoSort>("commits");
  const [selectedRepo, setSelectedRepo] = useState<RepoStat | undefined>(repos[0]);

  const peakHourLabel = `${String(period.peakHour).padStart(2, "0")}:00`;
  const reposDirLabel = system.reposDirLabel ?? "repos";

  const maxHourCommits = Math.max(...commitsByHour.map((h) => h.commits), 1);
  const maxDowCommits = Math.max(...byDayOfWeek.map((d) => d.commits), 1);
  const maxRepoCommits = Math.max(...repos.map((r) => r.commits), 1);

  const sortedRepos = [...repos].sort((a, b) => {
    if (repoSort === "commits") {
      return b.commits - a.commits;
    }
    return b.lastMonth.localeCompare(a.lastMonth) || b.commits - a.commits;
  });

  return (
    <section
      id="code-night"
      className="border-b border-[#334155]/70 px-4 py-16 sm:px-6 lg:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div>
          <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#22C55E] uppercase">
            03 // Modo código y nocturnidad
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
            Hora pico: {peakHourLabel} · Día de guerra: {period.peakDow}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#94A3B8] sm:text-base">
            De los {period.totalCommits.toLocaleString("en-US")} commits en{" "}
            <code className="font-mono text-[#F8FAFC]">{reposDirLabel}</code>, el{" "}
            <span className="font-semibold text-[#22C55E]">
              {period.nocturnalPct}% ({period.nocturnalCommits} commits)
            </span>{" "}
            ocurrió entre las 22:00 y las 05:00.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="rounded-xl border border-[#334155] bg-[#0E1223] p-5 sm:p-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#334155]/70 pb-4">
              <div className="flex items-center gap-2">
                <Moon className="h-4 w-4 text-[#22C55E]" aria-hidden="true" />
                <h3 className="font-mono text-sm font-semibold text-[#F8FAFC]">
                  Reloj circadiano (commits por hora · 00h–23h)
                </h3>
              </div>
              <div className="rounded-md bg-[#1A1E2F] px-2.5 py-1 font-mono text-xs">
                <span className="text-[#94A3B8]">{selectedHour.label}: </span>
                <span className="font-semibold tabular-nums text-[#22C55E]">
                  {selectedHour.commits} commits
                </span>
              </div>
            </div>

            <div className="mt-6 grid h-48 grid-cols-12 items-end gap-1 sm:grid-cols-24 sm:gap-1.5">
              {commitsByHour.map((item) => {
                const heightPct = Math.max(
                  6,
                  Math.round((item.commits / maxHourCommits) * 100)
                );
                const isSelected = selectedHour.hour === item.hour;
                const isPeak = item.hour === period.peakHour;

                return (
                  <button
                    key={item.hour}
                    type="button"
                    onClick={() => setSelectedHour(item)}
                    onMouseEnter={() => setSelectedHour(item)}
                    aria-label={`${item.label}: ${item.commits} commits`}
                    className="group flex h-full cursor-pointer flex-col items-center justify-end gap-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22C55E]"
                  >
                    <div className="flex h-36 w-full items-end rounded-t bg-[#1A1E2F]/50">
                      <motion.div
                        initial={{ height: 0 }}
                        whileInView={{ height: `${heightPct}%` }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.45, delay: item.hour * 0.015 }}
                        className={`w-full rounded-t transition-colors duration-150 ${
                          isPeak
                            ? "bg-[#22C55E]"
                            : isSelected
                            ? "bg-[#F8FAFC]"
                            : item.isNocturnal
                            ? "bg-[#38BDF8]/80 group-hover:bg-[#38BDF8]"
                            : "bg-[#334155] group-hover:bg-[#94A3B8]"
                        }`}
                      />
                    </div>
                    <span className="font-mono text-[10px] tabular-nums text-[#94A3B8]">
                      {item.hour % 3 === 0 ? String(item.hour).padStart(2, "0") : ""}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#334155]/60 pt-3 font-mono text-[11px] text-[#94A3B8]">
              <div className="flex items-center gap-4">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm bg-[#22C55E]" />
                  Pico {peakHourLabel} ({period.peakHourCommits})
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm bg-[#38BDF8]/80" />
                  Franja nocturna 22h–05h
                </span>
              </div>
              <span className="tabular-nums">Total: {period.totalCommits} commits</span>
            </div>
          </div>

          <div className="rounded-xl border border-[#334155] bg-[#0E1223] p-5 sm:p-6 lg:col-span-5">
            <div className="flex items-center gap-2 border-b border-[#334155]/70 pb-4">
              <Calendar className="h-4 w-4 text-[#22C55E]" aria-hidden="true" />
              <h3 className="font-mono text-sm font-semibold text-[#F8FAFC]">
                Semana: arranques vs. commits
              </h3>
            </div>

            <div className="mt-4 space-y-3">
              {byDayOfWeek.map((day) => {
                const commitPct = Math.max(
                  4,
                  Math.round((day.commits / maxDowCommits) * 100)
                );
                const isPeak = day.label === period.peakDow;
                return (
                  <div key={day.index} className="space-y-1">
                    <div className="flex items-center justify-between font-mono text-xs">
                      <span
                        className={
                          isPeak ? "font-semibold text-[#22C55E]" : "text-[#F8FAFC]"
                        }
                      >
                        {day.label}
                      </span>
                      <span className="tabular-nums text-[#94A3B8]">
                        <strong className="text-[#F8FAFC]">{day.commits}</strong> commits ·{" "}
                        {day.boots} boots
                      </span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-[#1A1E2F]">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${commitPct}%` }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.45, delay: day.index * 0.04 }}
                        className={`h-full rounded-full ${
                          isPeak ? "bg-[#22C55E]" : "bg-[#38BDF8]/75"
                        }`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-[#334155] bg-[#0E1223] p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#334155]/70 pb-4">
            <div className="flex items-center gap-2">
              <FolderGit2 className="h-4 w-4 text-[#22C55E]" aria-hidden="true" />
              <h3 className="font-mono text-sm font-semibold text-[#F8FAFC]">
                Ranking de repositorios en {reposDirLabel}
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setRepoSort("commits")}
                className={`cursor-pointer rounded-md border px-3 py-1 font-mono text-xs transition-colors ${
                  repoSort === "commits"
                    ? "border-[#22C55E] bg-[#22C55E]/15 text-[#22C55E]"
                    : "border-[#334155] bg-[#1A1E2F] text-[#94A3B8] hover:text-[#F8FAFC]"
                }`}
              >
                Por commits
              </button>
              <button
                type="button"
                onClick={() => setRepoSort("recent")}
                className={`cursor-pointer rounded-md border px-3 py-1 font-mono text-xs transition-colors ${
                  repoSort === "recent"
                    ? "border-[#22C55E] bg-[#22C55E]/15 text-[#22C55E]"
                    : "border-[#334155] bg-[#1A1E2F] text-[#94A3B8] hover:text-[#F8FAFC]"
                }`}
              >
                Más recientes
              </button>
            </div>
          </div>

          {sortedRepos.length === 0 ? (
            <p className="mt-5 font-mono text-xs text-[#94A3B8]">
              No se detectaron repositorios git con commits en este período.
            </p>
          ) : (
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {sortedRepos.map((repo, idx) => {
                const barPct = Math.max(
                  4,
                  Math.round((repo.commits / maxRepoCommits) * 100)
                );
                const isSelected = selectedRepo?.name === repo.name;

              return (
                <button
                  key={repo.name}
                  type="button"
                  onClick={() => setSelectedRepo(repo)}
                  className={`cursor-pointer rounded-lg border p-4 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22C55E] ${
                    isSelected
                      ? "border-[#22C55E]/60 bg-[#1A1E2F]"
                      : "border-[#334155]/70 bg-[#020617]/60 hover:border-[#334155] hover:bg-[#1A1E2F]/60"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-sm font-semibold text-[#F8FAFC]">
                      {idx + 1}. {repo.name}
                    </span>
                    <span className="rounded bg-[#0E1223] px-2 py-0.5 font-mono text-[11px] text-[#94A3B8]">
                      {repo.spanLabel}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-[#94A3B8]">{repo.focus}</p>
                  <div className="mt-3 flex items-center gap-2.5">
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#1A1E2F]">
                      <div
                        style={{ width: `${barPct}%` }}
                        className="h-full rounded-full bg-[#22C55E]"
                      />
                    </div>
                    <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold tabular-nums text-[#F8FAFC]">
                      <GitCommitHorizontal className="h-3.5 w-3.5 text-[#22C55E]" aria-hidden="true" />
                      {repo.commits}
                    </span>
                  </div>
                </button>
              );
            })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
