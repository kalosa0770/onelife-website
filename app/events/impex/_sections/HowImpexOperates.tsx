"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { AMBER, cyclePillars } from "../data";

export function HowImpexOperates() {
  const [activePillar, setActivePillar] = useState(0);
  const [autoCycle, setAutoCycle] = useState(true);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion || !autoCycle || cyclePillars.length < 2) return;
    const timer = window.setInterval(() => {
      setActivePillar((prev) => (prev + 1) % cyclePillars.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [autoCycle, reduceMotion]);

  const selectPillar = (index: number) => {
    setActivePillar(index);
  };

  const handlePrev = () => {
    setActivePillar((prev) => (prev - 1 + cyclePillars.length) % cyclePillars.length);
  };

  const handleNext = () => {
    setActivePillar((prev) => (prev + 1) % cyclePillars.length);
  };

  const currentPillar = cyclePillars[activePillar];

  return (
    <section
      id="how-impex-operates"
      className="border-y border-charcoal/10 bg-white text-charcoal"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Title Only */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <p
              className="font-heading text-xs font-semibold uppercase tracking-[0.22em]"
              style={{ color: AMBER }}
            >
              How IMPEX Operates
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold leading-tight tracking-tight text-charcoal sm:text-4xl">
              A year-round deal engine
            </h2>
          </div>

          {/* Right Column: Image-Free Interactive Stage Slideshow Card */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-charcoal/15 bg-surface shadow-sm">
              {/* Top Slideshow Header & Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-charcoal/10 bg-white px-6 py-4 sm:px-8">
                <span
                  className="font-heading text-xs font-bold uppercase tracking-[0.2em]"
                  style={{ color: AMBER }}
                >
                  Slide 0{activePillar + 1} / 0{cyclePillars.length} · {currentPillar.title}
                </span>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous stage slide"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-charcoal/20 bg-white text-charcoal transition hover:border-charcoal hover:bg-surface"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next stage slide"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-charcoal/20 bg-white text-charcoal transition hover:border-charcoal hover:bg-surface"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setAutoCycle((prev) => !prev)}
                    aria-label={autoCycle ? "Pause stage slideshow" : "Play stage slideshow"}
                    aria-pressed={!autoCycle}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-charcoal/20 bg-white text-charcoal transition hover:border-charcoal hover:bg-surface"
                  >
                    {autoCycle ? (
                      <Pause className="h-3.5 w-3.5 fill-current" />
                    ) : (
                      <Play className="h-3.5 w-3.5 fill-current" />
                    )}
                  </button>
                </div>
              </div>

              {/* Animated Slide Content */}
              <div className="min-h-[220px] p-6 sm:p-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentPillar.step}
                    initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                  >
                    <div className="flex items-center justify-between gap-4 text-xs font-semibold uppercase tracking-wider text-slate-grey">
                      <span>Stage {currentPillar.step}</span>
                      <span>Year-Round Cycle</span>
                    </div>

                    <h3 className="mt-3 font-heading text-2xl font-bold text-charcoal sm:text-3xl">
                      {currentPillar.title}
                    </h3>
                    <p className="mt-3 text-base font-medium leading-relaxed text-charcoal/90">
                      {currentPillar.summary}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-grey">
                      {currentPillar.detail}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Slide Indicator Ticks */}
              <div className="flex items-center gap-2 border-t border-charcoal/10 bg-white px-6 py-4 sm:px-8">
                {cyclePillars.map((pillar, index) => {
                  const active = index === activePillar;
                  return (
                    <button
                      key={pillar.step}
                      type="button"
                      onClick={() => selectPillar(index)}
                      aria-label={`Show ${pillar.title}`}
                      className={`h-1.5 rounded-full transition-all ${
                        active ? "w-9 bg-charcoal" : "w-3.5 bg-charcoal/20 hover:bg-charcoal/45"
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}