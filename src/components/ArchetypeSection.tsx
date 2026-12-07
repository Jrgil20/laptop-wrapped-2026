import { useState } from "react";
import { motion } from "framer-motion";
import { Award, Check, Copy, ArrowUp, Network } from "lucide-react";
import type { WrappedData } from "../data/wrappedData";

interface ArchetypeSectionProps {
  readonly data: WrappedData;
}

interface AccentTheme {
  readonly id: "emerald" | "cyan" | "amber";
  readonly label: string;
  readonly hex: string;
  readonly ringClass: string;
  readonly textClass: string;
  readonly bgSoftClass: string;
  readonly borderClass: string;
}

const ACCENT_THEMES: readonly AccentTheme[] = [
  {
    id: "emerald",
    label: "Terminal Emerald",
    hex: "#22C55E",
    ringClass: "focus-visible:outline-[#22C55E]",
    textClass: "text-[#22C55E]",
    bgSoftClass: "bg-[#22C55E]/15",
    borderClass: "border-[#22C55E]/50",
  },
  {
    id: "cyan",
    label: "COSMIC Cyan",
    hex: "#38BDF8",
    ringClass: "focus-visible:outline-[#38BDF8]",
    textClass: "text-[#38BDF8]",
    bgSoftClass: "bg-[#38BDF8]/15",
    borderClass: "border-[#38BDF8]/50",
  },
  {
    id: "amber",
    label: "Amber TTY",
    hex: "#F59E0B",
    ringClass: "focus-visible:outline-[#F59E0B]",
    textClass: "text-[#F59E0B]",
    bgSoftClass: "bg-[#F59E0B]/15",
    borderClass: "border-[#F59E0B]/50",
  },
];

export function ArchetypeSection({ data }: ArchetypeSectionProps) {
  const [themeId, setThemeId] = useState<AccentTheme["id"]>("emerald");
  const [copied, setCopied] = useState(false);

  const activeTheme =
    ACCENT_THEMES.find((t) => t.id === themeId) ?? ACCENT_THEMES[0];

  const peakHourLabel = `${String(data.period.peakHour).padStart(2, "0")}:00`;
  const historyFile = data.system.historyFile ?? ".bash_history";
  const topRepo = data.repos[0];
  const topCommandsLabel = data.topCommands
    .slice(0, 5)
    .map((c) => `${c.command} (${c.count})`)
    .join(", ");
  const topCliCompact =
    data.topCommands
      .slice(0, 4)
      .map((c) => c.command)
      .join(" · ") || "—";

  const handleCopySummary = async () => {
    const summaryLines = [
      `${data.system.label} Wrapped ${data.system.year} (${data.period.startDate} → ${data.period.endDate})`,
      `Arquetipo: ${data.archetype.title}`,
      `• ${data.period.totalDays} días en ${data.system.osName} (${data.system.desktop})`,
      `• ${data.period.totalBoots} arranques | ${data.period.totalHours}h encendida (~${data.period.avgHoursPerDay} h/día) | Maratón: ${data.period.longestMarathon}`,
      `• Terminal (${historyFile}): ${data.period.totalBashCommands} cmds | Top: ${topCommandsLabel || "—"}`,
      `• Código: ${data.period.totalCommits} commits en ${data.system.reposDirLabel ?? "repos"} | Pico: ${peakHourLabel} (${data.period.peakHourCommits}) & ${data.period.peakDow} (${data.period.peakDowCommits})${topRepo ? ` | Top repo: ${topRepo.name} (${topRepo.commits})` : ""}`,
      ...(data.detox
        ? [
            `• Detox (${data.detox.date}): ~${data.detox.freedTotalGb} GB liberados (${data.detox.rootBeforeGb} GB → ${data.detox.rootAfterGb} GB)`,
          ]
        : []),
    ];
    const summaryText = summaryLines.join("\n");

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="archetype" className="px-4 py-16 sm:px-6 lg:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#22C55E] uppercase">
              06 // Cierre y arquetipo {data.system.year}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
              Tu tarjeta de identidad de sistema
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {ACCENT_THEMES.map((theme) => (
              <button
                key={theme.id}
                type="button"
                onClick={() => setThemeId(theme.id)}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-md border px-3 py-1.5 font-mono text-xs transition-colors ${
                  theme.id === activeTheme.id
                    ? `${theme.borderClass} ${theme.bgSoftClass} text-[#F8FAFC]`
                    : "border-[#334155] bg-[#0E1223] text-[#94A3B8] hover:text-[#F8FAFC]"
                }`}
              >
                <span
                  style={{ backgroundColor: theme.hex }}
                  className="h-2.5 w-2.5 rounded-full"
                />
                {theme.label}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          style={{ borderColor: `${activeTheme.hex}66` }}
          className="relative mt-8 overflow-hidden rounded-2xl border bg-[#0E1223] p-6 shadow-2xl sm:p-10"
        >
          <div
            aria-hidden="true"
            style={{ backgroundColor: `${activeTheme.hex}18` }}
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full blur-3xl"
          />

          <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-xs ${activeTheme.borderClass} ${activeTheme.bgSoftClass} ${activeTheme.textClass}`}
              >
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{data.archetype.subtitle}</span>
              </div>

              <h3 className="mt-4 text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
                {data.archetype.title}
              </h3>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#94A3B8]">
                {data.archetype.mantra}
              </p>

              <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {data.archetype.traits.map((trait) => (
                  <div
                    key={trait}
                    className="rounded-lg border border-[#334155] bg-[#020617]/70 px-3.5 py-2.5 font-mono text-xs text-[#F8FAFC]"
                  >
                    {trait}
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  style={{ backgroundColor: activeTheme.hex }}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg px-5 py-3 font-mono text-sm font-semibold text-[#020617] transition-opacity duration-200 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F8FAFC]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      Resumen copiado al portapapeles
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      Copiar resumen Wrapped
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#334155] bg-[#1A1E2F] px-4 py-3 font-mono text-xs text-[#F8FAFC] transition-colors hover:border-[#94A3B8]"
                >
                  <ArrowUp className="h-4 w-4" aria-hidden="true" />
                  Volver arriba
                </button>
              </div>
            </div>

            <div className="rounded-xl border border-[#334155] bg-[#020617]/85 p-5 font-mono text-xs lg:col-span-5">
              <div className="flex items-center justify-between border-b border-[#334155] pb-3">
                <span className="text-[#94A3B8]">SUMMARY_SNAPSHOT.JSON</span>
                <Network
                  style={{ color: activeTheme.hex }}
                  className="h-4 w-4"
                  aria-hidden="true"
                />
              </div>
              <dl className="mt-4 space-y-2.5">
                <div className="flex justify-between gap-2">
                  <dt className="text-[#94A3B8]">os</dt>
                  <dd className="text-[#F8FAFC]">{data.system.osName}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[#94A3B8]">desktop</dt>
                  <dd className="text-[#F8FAFC]">{data.system.desktop}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[#94A3B8]">uptime_total</dt>
                  <dd className="tabular-nums text-[#F8FAFC]">
                    {data.period.totalHours}h ({data.period.totalBoots} boots)
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[#94A3B8]">commits</dt>
                  <dd className="tabular-nums text-[#F8FAFC]">
                    {data.period.totalCommits} (pico {peakHourLabel})
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[#94A3B8]">top_repo</dt>
                  <dd className="text-[#F8FAFC]">
                    {topRepo ? `${topRepo.name} (${topRepo.commits} commits)` : "—"}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[#94A3B8]">top_cli</dt>
                  <dd className="text-[#F8FAFC]">{topCliCompact}</dd>
                </div>
                {data.archetype.bridgeLabel && (
                  <div className="flex justify-between gap-2">
                    <dt className="text-[#94A3B8]">bridge</dt>
                    <dd style={{ color: activeTheme.hex }}>
                      {data.archetype.bridgeLabel}
                    </dd>
                  </div>
                )}
              </dl>
            </div>
          </div>
        </motion.div>

        <footer className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-[#334155]/60 pt-6 font-mono text-xs text-[#94A3B8]">
          <span>
            Datos reales recopilados el {data.period.endDate} · Sin métricas simuladas
          </span>
          <span>Diseñado con ui-ux-pro-max + dev-ai-toolkit</span>
        </footer>
      </div>
    </section>
  );
}
