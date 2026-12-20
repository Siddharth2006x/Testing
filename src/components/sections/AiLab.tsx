"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";

import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { labAreas, labDisclaimer } from "@/data/aiLab";
import { cn, useQualityTier } from "@/lib/utils";

/** Three.js is kept out of the initial bundle and loaded after the shell. */
const NeuralLabScene = dynamic(
  () =>
    import("@/components/three/scenes/NeuralLabScene").then(
      (m) => m.NeuralLabScene,
    ),
  { ssr: false },
);

export function AiLab() {
  const quality = useQualityTier();
  const [activeId, setActiveId] = useState<string | null>(null);

  const handleSceneHover = useCallback((id: string | null) => {
    setActiveId(id);
    document.body.style.cursor = id ? "pointer" : "";
  }, []);

  useEffect(() => () => void (document.body.style.cursor = ""), []);

  const active = labAreas.find((area) => area.id === activeId);

  return (
    <Section id="ai-lab" labelledBy="ai-lab-heading">
      <SectionHeading
        id="ai-lab-heading"
        eyebrow="AI Lab"
        title="An interactive map of what I am"
        highlight="exploring"
        description="Hover or focus any area to isolate its node in the network. The visualisation is generative and illustrative — it does not represent a trained model or a live dataset."
        icon="network"
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-8">
        {/* Interactive list */}
        <Reveal className="order-2 lg:order-1">
          <ul className="flex flex-col gap-2.5">
            {labAreas.map((area) => {
              const isActive = activeId === area.id;
              return (
                <li key={area.id}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveId(area.id)}
                    onMouseLeave={() => setActiveId(null)}
                    onFocus={() => setActiveId(area.id)}
                    onBlur={() => setActiveId(null)}
                    aria-pressed={isActive}
                    className={cn(
                      "group flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition-all duration-300",
                      isActive
                        ? "border-cyan/40 bg-cyan/[0.07] shadow-[0_20px_50px_-30px_rgba(56,225,255,0.9)]"
                        : "border-white/8 bg-white/[0.02] hover:border-white/16 hover:bg-white/[0.04]",
                    )}
                  >
                    <span
                      className={cn(
                        "grid size-10 shrink-0 place-items-center rounded-xl border transition-colors duration-300",
                        isActive
                          ? "border-cyan/40 bg-cyan/12 text-cyan"
                          : "border-white/10 bg-white/[0.04] text-muted group-hover:text-cyan/80",
                      )}
                    >
                      <Icon name={area.icon} className="size-[1.05rem]" />
                    </span>
                    <span className="flex-1">
                      <span
                        className={cn(
                          "block text-[0.95rem] font-medium transition-colors duration-300",
                          isActive ? "text-white" : "text-white/85",
                        )}
                      >
                        {area.title}
                      </span>
                      <span className="mt-1 block text-[0.8rem] leading-relaxed text-muted">
                        {area.description}
                      </span>
                    </span>
                    <span
                      aria-hidden
                      className={cn(
                        "mt-1 size-2 shrink-0 rounded-full transition-all duration-300",
                        isActive
                          ? "bg-cyan shadow-[0_0_12px_2px_rgba(56,225,255,0.7)]"
                          : "bg-white/15",
                      )}
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        </Reveal>

        {/* Visualisation */}
        <Reveal className="order-1 lg:order-2">
          <div className="glass sticky top-28 overflow-hidden rounded-[2rem] p-2">
            <div className="relative aspect-square overflow-hidden rounded-[1.6rem] bg-[radial-gradient(120%_100%_at_50%_20%,#081228_0%,#04070f_75%)] sm:aspect-[4/3.4] lg:aspect-square">
              <NeuralLabScene
                quality={quality}
                activeId={activeId}
                onHover={handleSceneHover}
              />

              <span className="pointer-events-none absolute top-4 left-4 font-mono text-[0.6rem] tracking-[0.24em] text-cyan/70 uppercase">
                network view
              </span>
              <span className="pointer-events-none absolute top-4 right-4 font-mono text-[0.6rem] tracking-[0.24em] text-muted/70 uppercase">
                {labAreas.length} nodes
              </span>

              <div className="pointer-events-none absolute inset-x-4 bottom-4">
                <div className="glass-strong flex items-center gap-3 rounded-2xl px-4 py-3">
                  <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-cyan/30 bg-cyan/10">
                    <Icon
                      name={active?.icon ?? "network"}
                      className="size-4 text-cyan"
                    />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-[0.82rem] font-medium text-white">
                      {active ? active.title : "Hover a node to inspect"}
                    </span>
                    <span className="block truncate text-[0.72rem] text-muted">
                      {active
                        ? "Active focus area"
                        : "Drag your cursor across the network"}
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          <p className="mt-3 flex items-start gap-2 text-[0.72rem] leading-relaxed text-muted/70">
            <Icon name="info" className="mt-0.5 size-3.5 shrink-0 text-cyan/60" />
            {labDisclaimer}
          </p>
        </Reveal>
      </div>
    </Section>
  );
}
