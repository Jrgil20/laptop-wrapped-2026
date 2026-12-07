import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  Flame,
  Moon,
  Terminal,
  Activity,
} from "lucide-react";
import type { MonthlyMetric, PeriodSummary, SystemProfile } from "../data/wrappedData";

interface HeroSectionProps {
  readonly system: SystemProfile;
  readonly period: PeriodSummary;
  readonly monthly: readonly MonthlyMetric[];
}

function useAnimatedValue(target: number, decimals = 0, durationMs = 1100): string {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(target * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target, durationMs]);

  return decimals > 0
    ? value.toFixed(decimals)
    : Math.round(value).toLocaleString("en-US");
}

export function HeroSection({ system, period, monthly }: HeroSectionProps) {
  const daysDisplay = useAnimatedValue(period.totalDays);
  const bootsDisplay = useAnimatedValue(period.totalBoots);
  const hoursDisplay = useAnimatedValue(period.totalHours, 1);
  const commitsDisplay = useAnimatedValue(period.totalCommits);

  const sources = system.sources?.length
    ? system.sources
    : ["wtmp", "historial de shell", "git"];
  const osShort = system.osName.split(" ")[0] || "Linux";
  const bootsPerDay = (period.totalBoots / Math.max(period.totalDays, 1)).toFixed(1);
  const peakCommitMonth = monthly.reduce<MonthlyMetric | undefined>(
    (best, item) => (!best || item.commits > best.commits ? item : best),
    undefined
  );
  const peakCommitNote =
    period.totalCommits > 0 && peakCommitMonth && peakCommitMonth.commits > 0
      ? `${Math.round((peakCommitMonth.commits / period.totalCommits) * 100)}% en ${peakCommitMonth.label.toLowerCase()}`
      : "Sin commits";
  const peakHourLabel = `${String(period.peakHour).padStart(2, "0")}:00`;

  const scrollToPulse = () => {
    const el = document.getElementById("pulse");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="hero"
      className="telemetry-grid relative flex min-h-[calc(100vh-58px)] items-center overflow-hidden border-b border-[#334155]/70 px-4 py-16 sm:px-6 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 h-96 w-96 rounded-full bg-[#22C55E]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-80 w-80 rounded-full bg-[#38BDF8]/8 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#334155] bg-[#0E1223]/90 px-3.5 py-1.5 font-mono text-xs text-[#94A3B8]"
        >
          <span className="inline-block h-2 w-2 rounded-full bg-[#22C55E]" />
          <span>TELEMETRÍA VERIFICADA</span>
          <span className="text-[#334155]">|</span>
          <span className="text-[#F8FAFC]">
            {period.startDate} → {period.endDate}
          </span>
        </motion.div>

        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#22C55E] uppercase">
              00 // Resumen anual de máquina
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-[#F8FAFC] sm:text-5xl lg:text-6xl">
              {system.label}
              <span className="mt-1 block text-[#94A3B8] font-light">
                Wrapped {system.year}
              </span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#94A3B8] sm:text-lg">
              {period.totalDays} días de{" "}
              <span className="font-medium text-[#F8FAFC]">
                {system.osName} ({system.desktop})
              </span>{" "}
              destilados directo desde{" "}
              {sources.map((source, idx) => (
                <span key={source}>
                  {idx > 0 && (idx === sources.length - 1 ? " y " : ", ")}
                  <code className="font-mono text-sm text-[#22C55E]">{source}</code>
                </span>
              ))}
              .
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={scrollToPulse}
                className="inline-flex cursor-pointer items-center gap-2.5 rounded-lg bg-[#22C55E] px-5 py-3 font-mono text-sm font-semibold text-[#020617] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#16A34A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8FAFC]"
              >
                Comenzar recorrido
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </button>
              <div className="inline-flex items-center gap-2 rounded-lg border border-[#334155] bg-[#0E1223] px-4 py-3 font-mono text-xs text-[#94A3B8]">
                <Terminal className="h-4 w-4 text-[#22C55E]" aria-hidden="true" />
                <span>
                  {system.osName} · {system.desktop}
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="lg:col-span-5"
          >
            <div className="rounded-xl border border-[#334155] bg-[#0E1223]/95 p-5 shadow-2xl">
              <div className="flex items-center justify-between border-b border-[#334155]/80 pb-3">
                <span className="font-mono text-xs font-semibold tracking-wider text-[#94A3B8] uppercase">
                  Resumen de actividad
                </span>
                <span className="rounded bg-[#1A1E2F] px-2 py-0.5 font-mono text-[11px] text-[#22C55E]">
                  {period.totalDays} días
                </span>
              </div>

              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex items-start justify-between gap-3">
                  <dt className="flex items-center gap-2 text-[#94A3B8]">
                    <Terminal className="h-4 w-4 text-[#22C55E]" aria-hidden="true" />
                    Entorno
                  </dt>
                  <dd className="text-right font-mono text-xs text-[#F8FAFC]">
                    {system.osName} ({system.desktop})
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <dt className="flex items-center gap-2 text-[#94A3B8]">
                    <Activity className="h-4 w-4 text-[#22C55E]" aria-hidden="true" />
                    Ritmo diario
                  </dt>
                  <dd className="text-right font-mono text-xs tabular-nums text-[#F8FAFC]">
                    ~{period.avgHoursPerDay} h/día · media {period.avgSessionHours} h/sesión
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <dt className="flex items-center gap-2 text-[#94A3B8]">
                    <Flame className="h-4 w-4 text-[#22C55E]" aria-hidden="true" />
                    Maratón récord
                  </dt>
                  <dd className="text-right font-mono text-xs tabular-nums text-[#F8FAFC]">
                    {period.longestMarathon} ({period.sessionsOver8h} sesiones +8h)
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <dt className="flex items-center gap-2 text-[#94A3B8]">
                    <Moon className="h-4 w-4 text-[#22C55E]" aria-hidden="true" />
                    Nocturnidad
                  </dt>
                  <dd className="text-right font-mono text-xs tabular-nums text-[#F8FAFC]">
                    {period.nocturnalPct}% commits (22h–05h) · pico {peakHourLabel}
                  </dd>
                </div>
              </dl>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.24 }}
          className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4"
        >
          <div className="rounded-xl border border-[#334155] bg-[#0E1223] p-4 sm:p-5">
            <span className="font-mono text-xs text-[#94A3B8] uppercase">
              Días en {osShort}
            </span>
            <p className="mt-2 font-mono text-2xl font-bold tabular-nums text-[#F8FAFC] sm:text-3xl">
              {daysDisplay}
            </p>
            <p className="mt-1 text-xs text-[#94A3B8]">Desde {period.startDate}</p>
          </div>
          <div className="rounded-xl border border-[#334155] bg-[#0E1223] p-4 sm:p-5">
            <span className="font-mono text-xs text-[#94A3B8] uppercase">
              Arranques totales
            </span>
            <p className="mt-2 font-mono text-2xl font-bold tabular-nums text-[#F8FAFC] sm:text-3xl">
              {bootsDisplay}
            </p>
            <p className="mt-1 text-xs text-[#94A3B8]">~{bootsPerDay} por día</p>
          </div>
          <div className="rounded-xl border border-[#334155] bg-[#0E1223] p-4 sm:p-5">
            <span className="font-mono text-xs text-[#94A3B8] uppercase">
              Horas encendida
            </span>
            <p className="mt-2 font-mono text-2xl font-bold tabular-nums text-[#22C55E] sm:text-3xl">
              {hoursDisplay}h
            </p>
            <p className="mt-1 text-xs text-[#94A3B8]">~{period.avgHoursPerDay} h/día</p>
          </div>
          <div className="rounded-xl border border-[#334155] bg-[#0E1223] p-4 sm:p-5">
            <span className="font-mono text-xs text-[#94A3B8] uppercase">
              Commits en {system.reposDirLabel ?? "repos"}
            </span>
            <p className="mt-2 font-mono text-2xl font-bold tabular-nums text-[#F8FAFC] sm:text-3xl">
              {commitsDisplay}
            </p>
            <p className="mt-1 text-xs text-[#94A3B8]">{peakCommitNote}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
