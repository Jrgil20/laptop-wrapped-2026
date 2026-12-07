import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, Trash2, HardDrive, Layers } from "lucide-react";
import type { DetoxComparison, TimelineMilestone } from "../data/wrappedData";

interface DetoxSectionProps {
  readonly detox?: DetoxComparison;
  readonly timeline?: readonly TimelineMilestone[];
}

type DetoxStage = "before" | "after";

export function DetoxSection({ detox, timeline }: DetoxSectionProps) {
  const [stage, setStage] = useState<DetoxStage>("after");
  const [activeMilestoneId, setActiveMilestoneId] = useState<string>(
    timeline?.[Math.max(0, (timeline?.length ?? 1) - 2)]?.id ??
      timeline?.[0]?.id ??
      ""
  );

  const rootUsedGb = detox
    ? stage === "before"
      ? detox.rootBeforeGb
      : detox.rootAfterGb
    : 0;
  const rootPct = detox
    ? stage === "before"
      ? detox.rootBeforePct
      : detox.rootAfterPct
    : 0;
  const dockerImages = detox
    ? stage === "before"
      ? detox.dockerImagesBefore
      : detox.dockerImagesAfter
    : 0;
  const cacheLabel = detox
    ? stage === "before"
      ? `${detox.cacheBeforeGb} GB`
      : `${detox.cacheAfterMb} MB`
    : "0 MB";
  const docName = detox ? detox.docPath.split("/").pop() ?? detox.docPath : "";

  return (
    <section
      id="detox"
      className="border-b border-[#334155]/70 px-4 py-16 sm:px-6 lg:py-24"
    >
      <div className="mx-auto max-w-6xl">
        {detox ? (
          <>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#22C55E] uppercase">
                  05 // Plot twist e historia cronológica
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
                  El gran detox del {detox.date}: ~{detox.freedTotalGb} GB liberados
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                  Documentado en{" "}
                  <code className="font-mono text-[#F8FAFC]">{docName}</code>:
                  purga de IDEs y navegadores redundantes, poda de Docker y
                  migración de la tarjeta SD a{" "}
                  <code className="font-mono text-[#22C55E]">ext4</code>.
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Comparativa de limpieza"
                className="inline-flex rounded-lg border border-[#334155] bg-[#0E1223] p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={stage === "before"}
                  onClick={() => setStage("before")}
                  className={`cursor-pointer rounded-md px-3.5 py-2 font-mono text-xs font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22C55E] ${
                    stage === "before"
                      ? "bg-[#EF4444] text-[#020617]"
                      : "text-[#94A3B8] hover:text-[#F8FAFC]"
                  }`}
                >
                  Antes ({detox.date})
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={stage === "after"}
                  onClick={() => setStage("after")}
                  className={`cursor-pointer rounded-md px-3.5 py-2 font-mono text-xs font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22C55E] ${
                    stage === "after"
                      ? "bg-[#22C55E] text-[#020617]"
                      : "text-[#94A3B8] hover:text-[#F8FAFC]"
                  }`}
                >
                  Después (Limpio)
                </button>
              </div>
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-12">
              <div className="rounded-xl border border-[#334155] bg-[#0E1223] p-5 sm:p-6 lg:col-span-6">
                <div className="flex items-center justify-between border-b border-[#334155]/70 pb-4">
                  <div className="flex items-center gap-2">
                    <HardDrive className="h-4 w-4 text-[#22C55E]" aria-hidden="true" />
                    <h3 className="font-mono text-sm font-semibold text-[#F8FAFC]">
                      Impacto directo en almacenamiento y Docker
                    </h3>
                  </div>
                  <span className="rounded bg-[#22C55E]/15 px-2 py-0.5 font-mono text-xs font-semibold text-[#22C55E]">
                    Hoy: {detox.rootTodayGb} GB ({detox.rootTodayPct}%)
                  </span>
                </div>

                <div className="mt-5 space-y-5">
                  <div>
                    <div className="flex items-center justify-between font-mono text-xs">
                      <span className="text-[#94A3B8]">Uso del disco raíz</span>
                      <span className="font-semibold tabular-nums text-[#F8FAFC]">
                        {rootUsedGb} GB ({rootPct}%)
                      </span>
                    </div>
                    <div className="mt-2 h-3 overflow-hidden rounded-full bg-[#1A1E2F]">
                      <motion.div
                        initial={false}
                        animate={{ width: `${rootPct}%` }}
                        transition={{ duration: 0.35 }}
                        className={`h-full rounded-full ${
                          stage === "before" ? "bg-[#EF4444]" : "bg-[#22C55E]"
                        }`}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div className="rounded-lg border border-[#334155]/70 bg-[#1A1E2F] p-3">
                      <span className="font-mono text-[11px] text-[#94A3B8]">~/.cache</span>
                      <p className="mt-1 font-mono text-lg font-bold tabular-nums text-[#F8FAFC]">
                        {cacheLabel}
                      </p>
                    </div>
                    <div className="rounded-lg border border-[#334155]/70 bg-[#1A1E2F] p-3">
                      <span className="font-mono text-[11px] text-[#94A3B8]">
                        Imágenes Docker
                      </span>
                      <p className="mt-1 font-mono text-lg font-bold tabular-nums text-[#F8FAFC]">
                        {dockerImages}
                      </p>
                    </div>
                    <div className="rounded-lg border border-[#334155]/70 bg-[#1A1E2F] p-3">
                      <span className="font-mono text-[11px] text-[#94A3B8]">
                        Build cache
                      </span>
                      <p className="mt-1 font-mono text-lg font-bold tabular-nums text-[#F8FAFC]">
                        {stage === "before"
                          ? `${detox.dockerBuildCacheFreedGb} GB`
                          : "0 GB"}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-lg border border-[#334155] bg-[#020617]/70 p-4">
                    <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[#F8FAFC]">
                      <Sparkles className="h-4 w-4 text-[#22C55E]" aria-hidden="true" />
                      <span>Tarjeta SD: {detox.sdMigration}</span>
                    </div>
                    <p className="mt-1.5 text-xs text-[#94A3B8]">
                      {detox.sdAudioCount} audios legibles en {detox.sdArtistCount} artistas
                      + {detox.sdDocsCount} documentos clasificados con verificación SHA-256.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-[#334155] bg-[#0E1223] p-5 sm:p-6 lg:col-span-6">
                <div className="flex items-center gap-2 border-b border-[#334155]/70 pb-4">
                  <Trash2 className="h-4 w-4 text-[#EF4444]" aria-hidden="true" />
                  <h3 className="font-mono text-sm font-semibold text-[#F8FAFC]">
                    Software purgado para quedar 100% terminal-first
                  </h3>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {detox.purgedApps.map((app) => (
                    <div
                      key={app.name}
                      className="rounded-lg border border-[#334155]/80 bg-[#020617]/60 p-3.5"
                    >
                      <p className="font-mono text-sm font-semibold text-[#F8FAFC]">
                        {app.name}
                      </p>
                      <p className="mt-1 text-xs text-[#94A3B8]">{app.detail}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-5 rounded-lg border border-[#334155] bg-[#1A1E2F]/70 p-4 text-xs leading-relaxed text-[#94A3B8]">
                  También se retiraron los repositorios de Microsoft y Cursor en{" "}
                  <code className="font-mono text-[#F8FAFC]">
                    /etc/apt/sources.list.d/
                  </code>{" "}
                  y el procedimiento completo quedó encapsulado como skill{" "}
                  <code className="font-mono text-[#22C55E]">file-organization</code>{" "}
                  en <code className="font-mono text-[#F8FAFC]">dev-ai-toolkit</code>.
                </div>
              </div>
            </div>
          </>
        ) : (
          <div>
            <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#22C55E] uppercase">
              05 // Historia cronológica
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
              Hitos de actividad del equipo
            </h2>
          </div>
        )}

        {timeline && timeline.length > 0 && (
          <div className="mt-8 rounded-xl border border-[#334155] bg-[#0E1223] p-5 sm:p-6">
            <div className="flex items-center gap-2 border-b border-[#334155]/70 pb-4">
              <Layers className="h-4 w-4 text-[#22C55E]" aria-hidden="true" />
              <h3 className="font-mono text-sm font-semibold text-[#F8FAFC]">
                Línea de tiempo del período
              </h3>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {timeline.map((milestone) => {
                const isSelected = milestone.id === activeMilestoneId;
                return (
                  <button
                    key={milestone.id}
                    type="button"
                    onClick={() => setActiveMilestoneId(milestone.id)}
                    className={`flex cursor-pointer flex-col justify-between rounded-lg border p-4 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22C55E] ${
                      isSelected
                        ? "border-[#22C55E] bg-[#1A1E2F]"
                        : "border-[#334155]/70 bg-[#020617]/50 hover:border-[#334155] hover:bg-[#1A1E2F]/60"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] text-[#22C55E]">
                          {milestone.dateLabel}
                        </span>
                        <span className="rounded bg-[#0E1223] px-2 py-0.5 font-mono text-[10px] text-[#94A3B8]">
                          {milestone.badge}
                        </span>
                      </div>
                      <h4 className="mt-2 font-semibold text-[#F8FAFC]">
                        {milestone.title}
                      </h4>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#94A3B8]">
                        {milestone.description}
                      </p>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {milestone.artifacts.map((artifact) => (
                        <span
                          key={artifact}
                          className="rounded border border-[#334155] bg-[#0E1223] px-1.5 py-0.5 font-mono text-[10px] text-[#F8FAFC]"
                        >
                          {artifact}
                        </span>
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
