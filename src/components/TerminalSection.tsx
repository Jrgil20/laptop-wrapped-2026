import { useState } from "react";
import { motion } from "framer-motion";
import { BrainCircuit, RotateCcw, Terminal } from "lucide-react";
import type {
  CommandCategory,
  CommandStat,
  PeriodSummary,
} from "../data/wrappedData";

interface TerminalSectionProps {
  readonly commands: readonly CommandStat[];
  readonly period: PeriodSummary;
}

type FilterOption = "all" | CommandCategory;

const FILTER_LABELS: readonly { readonly id: FilterOption; readonly label: string }[] = [
  { id: "all", label: "Todos" },
  { id: "agent", label: "Agentes IA" },
  { id: "dev", label: "Dev & Infra" },
  { id: "system", label: "Sistema" },
];

export function TerminalSection({ commands, period }: TerminalSectionProps) {
  const [filter, setFilter] = useState<FilterOption>("all");
  const [selectedCmd, setSelectedCmd] = useState<CommandStat>(commands[1] ?? commands[0]);
  const [replaySeed, setReplaySeed] = useState(0);

  const visibleCommands =
    filter === "all"
      ? commands
      : commands.filter((item) => item.category === filter);

  const maxCount = Math.max(...commands.map((c) => c.count), 1);

  return (
    <section
      id="terminal"
      className="border-b border-[#334155]/70 px-4 py-16 sm:px-6 lg:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#22C55E] uppercase">
              02 // Terminal y agentes
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
              {period.totalBashCommands.toLocaleString("en-US")} comandos en{" "}
              <code className="font-mono text-[#22C55E]">.bash_history</code>
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#94A3B8] sm:text-base">
              Migración definitiva hacia una estación terminal-first: cero{" "}
              <code className="font-mono text-[#F8FAFC]">npm</code>, dominio absoluto de{" "}
              <code className="font-mono text-[#F8FAFC]">pnpm</code> y orquestación diaria con{" "}
              <code className="font-mono text-[#F8FAFC]">agy</code>,{" "}
              <code className="font-mono text-[#F8FAFC]">claude</code> y{" "}
              <code className="font-mono text-[#F8FAFC]">opencode</code>.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {FILTER_LABELS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`cursor-pointer rounded-md border px-3 py-1.5 font-mono text-xs transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22C55E] ${
                  filter === tab.id
                    ? "border-[#22C55E] bg-[#22C55E]/15 text-[#22C55E]"
                    : "border-[#334155] bg-[#0E1223] text-[#94A3B8] hover:text-[#F8FAFC]"
                }`}
              >
                {tab.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setReplaySeed((s) => s + 1)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#334155] bg-[#1A1E2F] px-3 py-1.5 font-mono text-xs text-[#F8FAFC] transition-colors duration-200 hover:border-[#22C55E]/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22C55E]"
            >
              <RotateCcw className="h-3.5 w-3.5 text-[#22C55E]" aria-hidden="true" />
              Replay
            </button>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="overflow-hidden rounded-xl border border-[#334155] bg-[#0E1223] lg:col-span-8">
            <div className="flex items-center justify-between border-b border-[#334155] bg-[#1A1E2F] px-4 py-2.5">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#EF4444]/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#22C55E]/80" />
                <span className="ml-2 font-mono text-xs text-[#94A3B8]">
                  dev@laptop:~ — cosmic-term
                </span>
              </div>
              <span className="font-mono text-[11px] text-[#22C55E]">
                HISTSIZE={period.totalBashCommands}
              </span>
            </div>

            <div className="p-4 sm:p-6">
              <p className="font-mono text-xs text-[#94A3B8]">
                <span className="text-[#22C55E]">$</span> awk &apos;&#123;print $1&#125;&apos; ~/.bash_history | sort | uniq -c | sort -rn
              </p>

              <div key={`${filter}-${replaySeed}`} className="mt-4 space-y-2.5">
                {visibleCommands.map((item, idx) => {
                  const pct = Math.max(8, Math.round((item.count / maxCount) * 100));
                  const isSelected = selectedCmd.command === item.command;

                  return (
                    <motion.button
                      key={item.command}
                      type="button"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.25, delay: idx * 0.03 }}
                      onClick={() => setSelectedCmd(item)}
                      className={`flex w-full cursor-pointer items-center gap-3 rounded-lg border px-3 py-2 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22C55E] ${
                        isSelected
                          ? "border-[#22C55E]/50 bg-[#1A1E2F]"
                          : "border-transparent bg-[#020617]/50 hover:border-[#334155] hover:bg-[#1A1E2F]/60"
                      }`}
                    >
                      <span className="w-6 font-mono text-xs tabular-nums text-[#94A3B8]">
                        #{idx + 1}
                      </span>
                      <span className="w-24 shrink-0 font-mono text-sm font-semibold text-[#F8FAFC]">
                        {item.command}
                      </span>
                      <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-[#1A1E2F]">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${pct}%` }}
                          transition={{ duration: 0.45, delay: idx * 0.03 }}
                          className={`h-full rounded-full ${
                            item.category === "agent"
                              ? "bg-[#22C55E]"
                              : item.category === "dev"
                              ? "bg-[#38BDF8]"
                              : "bg-[#94A3B8]"
                          }`}
                        />
                      </div>
                      <span className="w-12 text-right font-mono text-xs font-semibold tabular-nums text-[#F8FAFC]">
                        {item.count}
                      </span>
                    </motion.button>
                  );
                })}
              </div>

              <div className="mt-5 flex items-center justify-between gap-3 rounded-lg border border-[#334155] bg-[#020617] px-3.5 py-2.5 font-mono text-xs">
                <div className="flex items-center gap-2 text-[#F8FAFC]">
                  <Terminal className="h-4 w-4 text-[#22C55E]" aria-hidden="true" />
                  <span className="text-[#22C55E]">{selectedCmd.command}</span>
                  <span className="text-[#94A3B8]">— {selectedCmd.note}</span>
                </div>
                <span className="shrink-0 tabular-nums text-[#94A3B8]">
                  {selectedCmd.count} ejecuciones
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 lg:col-span-4">
            <div className="rounded-xl border border-[#334155] bg-[#0E1223] p-5 sm:p-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold tracking-wider text-[#22C55E] uppercase">
                  Memoria Engram
                </span>
                <BrainCircuit className="h-5 w-5 text-[#22C55E]" aria-hidden="true" />
              </div>
              <p className="mt-4 font-mono text-4xl font-bold tabular-nums text-[#F8FAFC]">
                {period.engramObservations}
              </p>
              <p className="mt-1 text-sm text-[#94A3B8]">
                observaciones guardadas en{" "}
                <span className="font-mono font-semibold text-[#F8FAFC]">
                  {period.engramSessions}
                </span>{" "}
                sesiones a través de {period.engramProjects} proyectos.
              </p>
              <div className="mt-5 space-y-2 border-t border-[#334155]/80 pt-4 font-mono text-xs text-[#94A3B8]">
                <div className="flex justify-between">
                  <span>agy + claude + opencode</span>
                  <span className="font-semibold tabular-nums text-[#22C55E]">174 cmds</span>
                </div>
                <div className="flex justify-between">
                  <span>pnpm vs npm</span>
                  <span className="font-semibold tabular-nums text-[#F8FAFC]">93 vs 0</span>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-[#334155] bg-[#0E1223] p-5">
              <p className="font-mono text-xs text-[#94A3B8] uppercase">Leyenda de flujo</p>
              <div className="mt-3 space-y-2 text-xs text-[#94A3B8]">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#22C55E]" />
                  <span>Agentes de IA (agy, claude, opencode)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#38BDF8]" />
                  <span>Toolchain &amp; Contenedores (pnpm, git, curl, docker)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#94A3B8]" />
                  <span>Control de sistema y shell (sudo, clear, exit)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
