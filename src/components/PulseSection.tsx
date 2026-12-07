import { useState } from "react";
import { motion } from "framer-motion";
import { Activity, Clock, Flame, Zap } from "lucide-react";
import type { MonthlyMetric, PeriodSummary } from "../data/wrappedData";

interface PulseSectionProps {
  readonly period: PeriodSummary;
  readonly monthly: readonly MonthlyMetric[];
}

type PulseMode = "boots" | "commits";

export function PulseSection({ period, monthly }: PulseSectionProps) {
  const peakBootMonth = monthly.reduce<MonthlyMetric | undefined>(
    (best, item) => (!best || item.boots > best.boots ? item : best),
    undefined
  );
  const peakCommitMonth = monthly.reduce<MonthlyMetric | undefined>(
    (best, item) => (!best || item.commits > best.commits ? item : best),
    undefined
  );

  const [mode, setMode] = useState<PulseMode>("boots");
  const [selectedKey, setSelectedKey] = useState<string>(
    peakCommitMonth?.key ?? monthly[monthly.length - 1]?.key ?? ""
  );

  const maxValue = Math.max(
    ...monthly.map((m) => (mode === "boots" ? m.boots : m.commits)),
    1
  );

  const selectedMonth =
    monthly.find((m) => m.key === selectedKey) ?? monthly[monthly.length - 1];

  return (
    <section
      id="pulse"
      className="border-b border-[#334155]/70 px-4 py-16 sm:px-6 lg:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#22C55E] uppercase">
              01 // El pulso de la máquina
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
              Estación de trabajo principal, todos los días
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#94A3B8] sm:text-base">
              {period.closedSessions} sesiones registradas en{" "}
              <code className="font-mono text-[#F8FAFC]">wtmp</code> con una
              duración media de {period.avgSessionHours} horas. Entre arranques
              relámpago y maratones sin apagar.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Métrica mensual"
            className="inline-flex rounded-lg border border-[#334155] bg-[#0E1223] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === "boots"}
              onClick={() => {
                setMode("boots");
                if (peakBootMonth) setSelectedKey(peakBootMonth.key);
              }}
              className={`cursor-pointer rounded-md px-3.5 py-2 font-mono text-xs font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22C55E] ${
                mode === "boots"
                  ? "bg-[#22C55E] text-[#020617]"
                  : "text-[#94A3B8] hover:text-[#F8FAFC]"
              }`}
            >
              Arranques por mes
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "commits"}
              onClick={() => {
                setMode("commits");
                if (peakCommitMonth) setSelectedKey(peakCommitMonth.key);
              }}
              className={`cursor-pointer rounded-md px-3.5 py-2 font-mono text-xs font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22C55E] ${
                mode === "commits"
                  ? "bg-[#22C55E] text-[#020617]"
                  : "text-[#94A3B8] hover:text-[#F8FAFC]"
              }`}
            >
              Commits por mes
            </button>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="rounded-xl border border-[#334155] bg-[#0E1223] p-5 sm:p-6 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#334155]/70 pb-4">
              <div>
                <h3 className="font-mono text-sm font-semibold text-[#F8FAFC]">
                  {mode === "boots"
                    ? `Distribución mensual de arranques (${period.totalBoots.toLocaleString("en-US")} total)`
                    : `Distribución mensual de commits (${period.totalCommits.toLocaleString("en-US")} total)`}
                </h3>
                <p className="mt-0.5 text-xs text-[#94A3B8]">
                  Haz clic o pasa el cursor sobre cualquier barra para ver el detalle
                </p>
              </div>
              {selectedMonth && (
                <div className="rounded-lg border border-[#334155] bg-[#1A1E2F] px-3 py-1.5 font-mono text-xs">
                  <span className="text-[#94A3B8]">{selectedMonth.label}: </span>
                  <span className="font-semibold tabular-nums text-[#22C55E]">
                    {mode === "boots"
                      ? `${selectedMonth.boots} boots`
                      : `${selectedMonth.commits} commits`}
                  </span>
                </div>
              )}
            </div>

            <div
              style={{
                gridTemplateColumns: `repeat(${Math.max(monthly.length, 1)}, minmax(0, 1fr))`,
              }}
              className="mt-6 grid h-64 items-end gap-2 sm:gap-3"
            >
              {monthly.map((item) => {
                const value = mode === "boots" ? item.boots : item.commits;
                const heightPct = Math.max(4, Math.round((value / maxValue) * 100));
                const isSelected = item.key === selectedMonth?.key;
                const isPeak =
                  (mode === "boots" && item.key === peakBootMonth?.key && item.boots > 0) ||
                  (mode === "commits" && item.key === peakCommitMonth?.key && item.commits > 0);

                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setSelectedKey(item.key)}
                    onMouseEnter={() => setSelectedKey(item.key)}
                    className="group flex h-full cursor-pointer flex-col items-center justify-end gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22C55E]"
                  >
                    <span className="font-mono text-[11px] tabular-nums text-[#94A3B8] transition-colors group-hover:text-[#F8FAFC]">
                      {value}
                    </span>
                    <div className="flex h-44 w-full items-end rounded-t-md bg-[#1A1E2F]/60 p-0.5">
                      <motion.div
                        initial={false}
                        animate={{ height: `${heightPct}%` }}
                        transition={{ duration: 0.35, ease: "easeOut" }}
                        className={`w-full rounded-t-sm transition-colors duration-200 ${
                          isSelected || isPeak
                            ? "bg-[#22C55E]"
                            : "bg-[#334155] group-hover:bg-[#94A3B8]"
                        }`}
                      />
                    </div>
                    <span
                      className={`font-mono text-xs ${
                        isSelected ? "font-semibold text-[#22C55E]" : "text-[#94A3B8]"
                      }`}
                    >
                      {item.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>

            {selectedMonth?.highlight && (
              <div className="mt-5 flex items-center gap-2 rounded-lg border border-[#22C55E]/30 bg-[#22C55E]/10 px-3.5 py-2.5 text-xs text-[#F8FAFC]">
                <Zap className="h-4 w-4 shrink-0 text-[#22C55E]" aria-hidden="true" />
                <span>
                  <strong className="font-mono">{selectedMonth.label}:</strong>{" "}
                  {selectedMonth.highlight}
                </span>
              </div>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
            <div className="rounded-xl border border-[#334155] bg-[#0E1223] p-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[#94A3B8] uppercase">
                  Récord de maratón
                </span>
                <Flame className="h-4 w-4 text-[#F59E0B]" aria-hidden="true" />
              </div>
              <p className="mt-2 font-mono text-3xl font-bold tabular-nums text-[#F8FAFC]">
                {period.longestMarathon}
              </p>
              <p className="mt-1 text-xs text-[#94A3B8]">
                Top 5 sesiones: {period.topMarathons.join(" · ")}
              </p>
            </div>

            <div className="rounded-xl border border-[#334155] bg-[#0E1223] p-5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[#94A3B8] uppercase">
                  Sesiones extremas
                </span>
                <Clock className="h-4 w-4 text-[#22C55E]" aria-hidden="true" />
              </div>
              <div className="mt-3 grid grid-cols-2 gap-3">
                <div className="rounded-lg bg-[#1A1E2F] p-3">
                  <p className="font-mono text-xl font-bold tabular-nums text-[#F8FAFC]">
                    {period.sessionsOver8h}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#94A3B8]">Maratones +8h</p>
                </div>
                <div className="rounded-lg bg-[#1A1E2F] p-3">
                  <p className="font-mono text-xl font-bold tabular-nums text-[#F8FAFC]">
                    {period.sessionsUnder30m}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#94A3B8]">Rápidas &lt;30m</p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-[#334155] bg-[#0E1223] p-5 sm:col-span-2 lg:col-span-1">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[#94A3B8] uppercase">
                  Ritmo diario
                </span>
                <Activity className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
              </div>
              <p className="mt-2 font-mono text-2xl font-bold tabular-nums text-[#F8FAFC]">
                {period.totalHours.toLocaleString("en-US")}h totales
              </p>
              <p className="mt-1 text-xs text-[#94A3B8]">
                Promedio de {period.avgHoursPerDay} h/día durante {period.totalDays} días
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
