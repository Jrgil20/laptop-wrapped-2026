import { useState } from "react";
import { motion } from "framer-motion";
import { Code2, GraduationCap, Gamepad2, HardDrive, CheckCircle2 } from "lucide-react";
import type { StorageItem, UsagePillar } from "../data/wrappedData";

interface UsageBreakdownSectionProps {
  readonly pillars: readonly UsagePillar[];
  readonly storageItems: readonly StorageItem[];
}

function getPillarIcon(id: UsagePillar["id"]) {
  switch (id) {
    case "dev":
      return Code2;
    case "uni":
      return GraduationCap;
    case "gaming":
      return Gamepad2;
  }
}

export function UsageBreakdownSection({
  pillars,
  storageItems,
}: UsageBreakdownSectionProps) {
  const [activeId, setActiveId] = useState<UsagePillar["id"]>("dev");
  const activePillar = pillars.find((p) => p.id === activeId) ?? pillars[0];
  const maxStorageGb = Math.max(...storageItems.map((s) => s.sizeGb), 1);

  return (
    <section
      id="usage"
      className="border-b border-[#334155]/70 px-4 py-16 sm:px-6 lg:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div>
          <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#22C55E] uppercase">
            04 // Cómo se ha usado
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl">
            Tres frentes activos en el mismo disco
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#94A3B8] sm:text-base">
            Balance estimado a partir del peso en disco, logs de paquetes y
            repositorios: ingeniería e IA al frente, universidad y electrónica en
            paralelo, y gaming cuando toca desconectar.
          </p>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {pillars.map((pillar) => {
            const Icon = getPillarIcon(pillar.id);
            const isActive = pillar.id === activePillar.id;
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => setActiveId(pillar.id)}
                className={`cursor-pointer rounded-xl border p-5 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22C55E] ${
                  isActive
                    ? "border-[#22C55E] bg-[#0E1223]"
                    : "border-[#334155] bg-[#0E1223]/55 hover:border-[#94A3B8]/60 hover:bg-[#0E1223]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-lg border ${
                      isActive
                        ? "border-[#22C55E]/40 bg-[#22C55E]/15 text-[#22C55E]"
                        : "border-[#334155] bg-[#1A1E2F] text-[#94A3B8]"
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-2xl font-bold tabular-nums text-[#F8FAFC]">
                    {pillar.sharePct}%
                  </span>
                </div>
                <h3 className="mt-3 font-semibold text-[#F8FAFC]">
                  {pillar.title}
                </h3>
                <p className="mt-1 text-xs text-[#94A3B8]">{pillar.subtitle}</p>
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <motion.div
            key={activePillar.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="rounded-xl border border-[#334155] bg-[#0E1223] p-5 sm:p-6 lg:col-span-7"
          >
            <div className="flex items-center justify-between border-b border-[#334155]/70 pb-4">
              <div>
                <span className="font-mono text-xs text-[#22C55E] uppercase">
                  Frente activo ({activePillar.sharePct}%)
                </span>
                <h3 className="mt-1 text-xl font-bold text-[#F8FAFC]">
                  {activePillar.title}
                </h3>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#94A3B8]">
              {activePillar.summary}
            </p>

            <ul className="mt-5 space-y-2.5">
              {activePillar.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[#F8FAFC]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#22C55E]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 border-t border-[#334155]/70 pt-4">
              <p className="font-mono text-xs text-[#94A3B8] uppercase">
                Herramientas y proyectos asociados
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {activePillar.stack.map((badge) => (
                  <span
                    key={badge}
                    className="rounded-md border border-[#334155] bg-[#1A1E2F] px-2.5 py-1 font-mono text-xs text-[#F8FAFC]"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          <div className="rounded-xl border border-[#334155] bg-[#0E1223] p-5 sm:p-6 lg:col-span-5">
            <div className="flex items-center justify-between border-b border-[#334155]/70 pb-4">
              <div className="flex items-center gap-2">
                <HardDrive className="h-4 w-4 text-[#22C55E]" aria-hidden="true" />
                <h3 className="font-mono text-sm font-semibold text-[#F8FAFC]">
                  Huella real en ~
                </h3>
              </div>
              <span className="font-mono text-xs text-[#94A3B8]">du -sh</span>
            </div>

            <div className="mt-5 space-y-4">
              {storageItems.map((item) => {
                const widthPct = Math.round((item.sizeGb / maxStorageGb) * 100);
                const matchesPillar = item.pillarId === activePillar.id;
                return (
                  <div key={item.path} className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 font-mono text-xs">
                      <span
                        className={
                          matchesPillar
                            ? "font-semibold text-[#22C55E]"
                            : "text-[#F8FAFC]"
                        }
                      >
                        {item.path}
                      </span>
                      <span className="tabular-nums text-[#94A3B8]">
                        {item.sizeGb.toFixed(1)} GB · {item.label}
                      </span>
                    </div>
                    <div className="h-2.5 overflow-hidden rounded-full bg-[#1A1E2F]">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${widthPct}%` }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.45 }}
                        className={`h-full rounded-full transition-colors duration-200 ${
                          matchesPillar ? "bg-[#22C55E]" : "bg-[#334155]"
                        }`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
