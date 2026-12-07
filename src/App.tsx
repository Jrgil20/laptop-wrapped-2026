import { MotionConfig } from "framer-motion";
import { WRAPPED_DATA } from "./data/wrappedData";
import { StoryNav, type ChapterItem } from "./components/StoryNav";
import { HeroSection } from "./components/HeroSection";
import { PulseSection } from "./components/PulseSection";
import { TerminalSection } from "./components/TerminalSection";
import { CodeNightSection } from "./components/CodeNightSection";
import { UsageBreakdownSection } from "./components/UsageBreakdownSection";
import { DetoxSection } from "./components/DetoxSection";
import { ArchetypeSection } from "./components/ArchetypeSection";

const hasHistoryChapter = Boolean(
  WRAPPED_DATA.detox || (WRAPPED_DATA.timeline && WRAPPED_DATA.timeline.length > 0)
);

const CHAPTERS: readonly ChapterItem[] = [
  { id: "hero", indexLabel: "00", title: "Origen" },
  { id: "pulse", indexLabel: "01", title: "Pulso" },
  { id: "terminal", indexLabel: "02", title: "Terminal" },
  { id: "code-night", indexLabel: "03", title: "Código" },
  { id: "usage", indexLabel: "04", title: "Uso" },
  ...(hasHistoryChapter
    ? [
        {
          id: "detox",
          indexLabel: "05",
          title: WRAPPED_DATA.detox ? "Detox" : "Historia",
        },
      ]
    : []),
  { id: "archetype", indexLabel: "06", title: "Arquetipo" },
];

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#020617] text-[#F8FAFC]">
        <StoryNav chapters={CHAPTERS} year={WRAPPED_DATA.system.year} />
        <main>
          <HeroSection
            system={WRAPPED_DATA.system}
            period={WRAPPED_DATA.period}
            monthly={WRAPPED_DATA.monthly}
          />
          <PulseSection
            period={WRAPPED_DATA.period}
            monthly={WRAPPED_DATA.monthly}
          />
          <TerminalSection
            system={WRAPPED_DATA.system}
            commands={WRAPPED_DATA.topCommands}
            period={WRAPPED_DATA.period}
          />
          <CodeNightSection
            system={WRAPPED_DATA.system}
            period={WRAPPED_DATA.period}
            commitsByHour={WRAPPED_DATA.commitsByHour}
            byDayOfWeek={WRAPPED_DATA.byDayOfWeek}
            repos={WRAPPED_DATA.repos}
          />
          <UsageBreakdownSection
            pillars={WRAPPED_DATA.pillars}
            storageItems={WRAPPED_DATA.storageItems}
          />
          {hasHistoryChapter && (
            <DetoxSection
              detox={WRAPPED_DATA.detox}
              timeline={WRAPPED_DATA.timeline}
            />
          )}
          <ArchetypeSection data={WRAPPED_DATA} />
        </main>
      </div>
    </MotionConfig>
  );
}
