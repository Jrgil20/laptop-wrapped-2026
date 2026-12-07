import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Laptop, ChevronUp, ChevronDown } from "lucide-react";

export interface ChapterItem {
  readonly id: string;
  readonly indexLabel: string;
  readonly title: string;
}

interface StoryNavProps {
  readonly chapters: readonly ChapterItem[];
  readonly year: number;
}

export function StoryNav({ chapters, year }: StoryNavProps) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const [activeId, setActiveId] = useState<string>(chapters[0]?.id ?? "hero");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    for (const chapter of chapters) {
      const el = document.getElementById(chapter.id);
      if (!el) continue;
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              setActiveId(chapter.id);
            }
          }
        },
        { rootMargin: "-35% 0px -45% 0px", threshold: 0.05 }
      );
      observer.observe(el);
      observers.push(observer);
    }

    return () => {
      for (const observer of observers) {
        observer.disconnect();
      }
    };
  }, [chapters]);

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "BUTTON")
      ) {
        return;
      }

      const currentIdx = chapters.findIndex((c) => c.id === activeId);
      if (currentIdx === -1) return;

      if (event.key === "ArrowRight" || event.key === "PageDown") {
        const next = chapters[Math.min(chapters.length - 1, currentIdx + 1)];
        if (next && next.id !== activeId) {
          event.preventDefault();
          jumpTo(next.id);
        }
      } else if (event.key === "ArrowLeft" || event.key === "PageUp") {
        const prev = chapters[Math.max(0, currentIdx - 1)];
        if (prev && prev.id !== activeId) {
          event.preventDefault();
          jumpTo(prev.id);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeId, chapters]);

  const activeIndex = Math.max(
    0,
    chapters.findIndex((c) => c.id === activeId)
  );

  return (
    <header className="sticky top-0 z-50 border-b border-[#334155]/80 bg-[#020617]/85 backdrop-blur-md">
      <motion.div
        style={{ scaleX }}
        className="h-[2px] origin-left bg-[#22C55E]"
        aria-hidden="true"
      />
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <button
          type="button"
          onClick={() => jumpTo("hero")}
          className="flex cursor-pointer items-center gap-2.5 text-left transition-opacity duration-200 hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22C55E]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#334155] bg-[#0E1223] text-[#22C55E]">
            <Laptop className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <span className="block font-mono text-xs font-semibold tracking-wider text-[#F8FAFC] uppercase">
              Laptop
            </span>
            <span className="block font-mono text-[11px] text-[#94A3B8]">
              WRAPPED {year}
            </span>
          </div>
        </button>

        <nav
          aria-label="Capítulos del Wrapped"
          className="hidden items-center gap-1 lg:flex"
        >
          {chapters.map((chapter) => {
            const isActive = chapter.id === activeId;
            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => jumpTo(chapter.id)}
                className={`cursor-pointer rounded-md px-2.5 py-1.5 font-mono text-xs transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22C55E] ${
                  isActive
                    ? "border border-[#22C55E]/40 bg-[#22C55E]/15 text-[#22C55E]"
                    : "border border-transparent text-[#94A3B8] hover:bg-[#1A1E2F] hover:text-[#F8FAFC]"
                }`}
              >
                <span className="mr-1 opacity-60">{chapter.indexLabel}</span>
                {chapter.title}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5">
          <span className="mr-1 font-mono text-xs tabular-nums text-[#94A3B8] lg:hidden">
            {String(activeIndex + 1).padStart(2, "0")}/
            {String(chapters.length).padStart(2, "0")}
          </span>
          <button
            type="button"
            aria-label="Capítulo anterior"
            disabled={activeIndex === 0}
            onClick={() => {
              const prev = chapters[Math.max(0, activeIndex - 1)];
              if (prev) jumpTo(prev.id);
            }}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-[#334155] bg-[#0E1223] text-[#94A3B8] transition-colors duration-200 hover:border-[#22C55E]/50 hover:text-[#F8FAFC] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22C55E]"
          >
            <ChevronUp className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Siguiente capítulo"
            disabled={activeIndex === chapters.length - 1}
            onClick={() => {
              const next = chapters[Math.min(chapters.length - 1, activeIndex + 1)];
              if (next) jumpTo(next.id);
            }}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-[#334155] bg-[#0E1223] text-[#94A3B8] transition-colors duration-200 hover:border-[#22C55E]/50 hover:text-[#F8FAFC] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22C55E]"
          >
            <ChevronDown className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
