"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

interface JoinStep {
  number: string;
  text: string;
}

const joinSteps: JoinStep[] = [
  {
    number: "01",
    text: "Choose your partnership (and your sector, if you are a Sector Chair or Sector Partner).",
  },
  {
    number: "02",
    text: "Sign a Letter of Intent with Onelife.",
  },
  {
    number: "03",
    text: "Sign the partnership agreement and pay the first instalment.",
  },
  {
    number: "04",
    text: "We announce the partnership through IMPEX and OTI.",
  },
];

export function HowToJoinBanner() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion || isPaused) return;
    const interval = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % joinSteps.length);
    }, 3400);
    return () => window.clearInterval(interval);
  }, [reduceMotion, isPaused]);

  const activeStep = joinSteps[activeIndex];

  return (
    <section id="how-to-join" className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-12">
        <div
          className="relative overflow-hidden rounded-xl text-white shadow-lg"
          style={{
            background:
              "linear-gradient(125deg, #5B3318 0%, #8A4D24 22%, #39395F 56%, #2845B8 84%, #C67B4E 100%)",
          }}
        >
          {/* Soft ambient light overlays */}
          <div
            className="pointer-events-none absolute inset-0"
            aria-hidden="true"
            style={{
              background:
                "radial-gradient(circle at 22% 92%, rgba(28, 63, 214, 0.72), transparent 52%), radial-gradient(circle at 92% 10%, rgba(235, 152, 92, 0.55), transparent 45%)",
            }}
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-10 px-7 py-12 sm:px-12 lg:grid-cols-12 lg:gap-12 lg:px-16 lg:py-16">
            {/* Left Column: Heading, Contact Line, CTA & Slide Dots */}
            <div className="lg:col-span-6">
              <p className="font-heading text-xs font-semibold uppercase tracking-[0.22em] text-white/80">
                Onboarding · IMPEX 2027
              </p>

              <h2 className="mt-3 font-heading text-4xl font-normal leading-[1.08] tracking-tight text-white sm:text-5xl">
                How to join
              </h2>

              <p className="mt-5 max-w-md text-sm leading-relaxed text-white/85 sm:text-base">
                <strong className="font-semibold text-white">Contact:</strong>{" "}
                Maria Masiri, Convenor, IMPEX 2027 ·{" "}
                <a
                  href="mailto:mariamasiri@onelife.co.zm"
                  className="underline decoration-white/40 underline-offset-4 transition hover:text-white hover:decoration-white"
                >
                  mariamasiri@onelife.co.zm
                </a>{" "}
                ·{" "}
                <a
                  href="tel:+260961888009"
                  className="whitespace-nowrap transition hover:text-white"
                >
                  +260 961 888 009
                </a>{" "}
                ·{" "}
                <a
                  href="https://www.onelife.co.zm"
                  target="_blank"
                  rel="noreferrer"
                  className="underline decoration-white/40 underline-offset-4 transition hover:text-white hover:decoration-white"
                >
                  www.onelife.co.zm
                </a>
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-6">
                <Link
                  href="#partner-enquiry"
                  className="inline-flex items-center justify-center rounded-lg border border-white/40 bg-white/10 px-6 py-3 font-heading text-xs font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-xs transition hover:border-white hover:bg-white/20"
                >
                  GET STARTED
                </Link>

                {/* Step Progress Pills */}
                <div
                  className="flex items-center gap-2"
                  role="tablist"
                  aria-label="Onboarding steps"
                >
                  {joinSteps.map((step, index) => {
                    const isActive = index === activeIndex;
                    return (
                      <button
                        key={step.number}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={`Show Step ${step.number}`}
                        onClick={() => setActiveIndex(index)}
                        className={`h-2 rounded-full transition-all duration-300 ${
                          isActive
                            ? "w-6 bg-white"
                            : "w-2 bg-white/35 hover:bg-white/65"
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Column: Single Card Per View Auto-Slideshow */}
            <div
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              className="lg:col-span-6"
            >
              <div className="relative min-h-[260px] overflow-hidden rounded-xl border border-white/25 bg-white/[0.12] p-8 shadow-xl backdrop-blur-md sm:min-h-[290px] sm:p-10">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStep.number}
                    initial={
                      reduceMotion
                        ? { opacity: 1, x: 0 }
                        : { opacity: 0, x: 32 }
                    }
                    animate={{ opacity: 1, x: 0 }}
                    exit={
                      reduceMotion
                        ? { opacity: 0, x: 0 }
                        : { opacity: 0, x: -32 }
                    }
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="flex h-full min-h-[200px] flex-col justify-between sm:min-h-[220px]"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-heading text-xs font-semibold uppercase tracking-[0.22em] text-white/80">
                        Step {activeStep.number} of 0{joinSteps.length}
                      </span>
                      <span className="font-heading text-3xl font-bold text-white/25 sm:text-4xl">
                        {activeStep.number}
                      </span>
                    </div>

                    <p className="mt-8 font-heading text-xl font-medium leading-snug text-white sm:text-2xl">
                      {activeStep.text}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}