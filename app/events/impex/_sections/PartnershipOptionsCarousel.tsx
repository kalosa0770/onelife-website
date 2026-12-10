"use client";

import { useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { AMBER } from "../data";

const SECTION_BG_IMAGE = "/images/impex/carousel-bg.jpg";

export interface PartnershipOption {
  partnership: string;
  feeUsd: string;
  places: string;
  bestFor: string;
  category: "Institutional & Finance" | "Sector & Editorial" | "Event & Exhibition";
}

export const partnershipOptions: PartnershipOption[] = [
  {
    partnership: "AfCFTA Founding Partner",
    feeUsd: "$75,000",
    places: "1",
    bestFor: "A continental institution or bank (subject to AfCFTA Secretariat approval)",
    category: "Institutional & Finance",
  },
  {
    partnership: "Continental Partner",
    feeUsd: "$50,000",
    places: "2",
    bestFor: "Pan-African companies and development finance institutions",
    category: "Institutional & Finance",
  },
  {
    partnership: "Trade Finance Partner",
    feeUsd: "$35,000",
    places: "2",
    bestFor: "Banks, Private Credit and trade-finance houses that wish to finance deals made at IMPEX",
    category: "Institutional & Finance",
  },
  {
    partnership: "Payment Partner",
    feeUsd: "$30,000",
    places: "2",
    bestFor: "Payments and fintech infrastructure providers",
    category: "Institutional & Finance",
  },
  {
    partnership: "Business Readiness Partner",
    feeUsd: "By agreement",
    places: "1",
    bestFor: "A professional services firm that helps businesses get investment-ready",
    category: "Institutional & Finance",
  },
  {
    partnership: "Sector Chair",
    feeUsd: "$25,000",
    places: "6 (one per sector)",
    bestFor: "The lead company in a sector",
    category: "Sector & Editorial",
  },
  {
    partnership: "Publication Partner",
    feeUsd: "$20,000",
    places: "3",
    bestFor: "Year-round association with OTI, Onelife's trade publication",
    category: "Sector & Editorial",
  },
  {
    partnership: "Sector Partner",
    feeUsd: "$15,000",
    places: "Up to 3 per sector",
    bestFor: "Specialist suppliers, logistics firms and service providers in a sector",
    category: "Sector & Editorial",
  },
  {
    partnership: "Women in Trade Sponsor",
    feeUsd: "$15,000",
    places: "1",
    bestFor: "Sponsor of the women-in-trade programme",
    category: "Event & Exhibition",
  },
  {
    partnership: "Gala Dinner Co-Sponsor",
    feeUsd: "$12,000",
    places: "2",
    bestFor: "Visibility and mentions at the IMPEX Gala",
    category: "Event & Exhibition",
  },
  {
    partnership: "Networking Cocktail Sponsor",
    feeUsd: "$6,000",
    places: "3",
    bestFor: "Visibility and mentions at networking events",
    category: "Event & Exhibition",
  },
  {
    partnership: "Speaker Sponsor",
    feeUsd: "$5,000",
    places: "6",
    bestFor: "A named session or speaker",
    category: "Event & Exhibition",
  },
  {
    partnership: "Exhibition stand, large (30 sqm)",
    feeUsd: "$4,000",
    places: "—",
    bestFor: "Major Exhibitors",
    category: "Event & Exhibition",
  },
  {
    partnership: "Exhibition stand, standard (9 sqm)",
    feeUsd: "$2,000",
    places: "—",
    bestFor: "Medium Exhibitors requiring a standard stand",
    category: "Event & Exhibition",
  },
];

export function PartnershipOptionsCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [bgBroken, setBgBroken] = useState(false);
  const reduceMotion = useReducedMotion();

  const total = partnershipOptions.length;
  const prevIndex = (activeIndex - 1 + total) % total;
  const nextIndex = (activeIndex + 1) % total;

  const goToIndex = (targetIndex: number) => {
    if (targetIndex === activeIndex) return;
    const forwardDistance = (targetIndex - activeIndex + total) % total;
    const backwardDistance = (activeIndex - targetIndex + total) % total;
    setDirection(forwardDistance <= backwardDistance ? 1 : -1);
    setActiveIndex(targetIndex);
  };

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex(prevIndex);
  };

  const handleNext = () => {
    setDirection(1);
    setActiveIndex(nextIndex);
  };

  const activeOption = partnershipOptions[activeIndex];
  const prevOption = partnershipOptions[prevIndex];
  const nextOption = partnershipOptions[nextIndex];

  const slideVariants: Variants = {
    enter: (dir: 1 | -1) =>
      reduceMotion
        ? { opacity: 1, x: 0, scale: 1 }
        : { opacity: 0, x: dir * 56, scale: 0.985 },
    center: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: { duration: 0.36, ease: [0.22, 1, 0.36, 1] as const },
    },
    exit: (dir: 1 | -1) =>
      reduceMotion
        ? { opacity: 0, x: 0, scale: 1 }
        : {
            opacity: 0,
            x: dir * -56,
            scale: 0.985,
            transition: { duration: 0.28, ease: [0.4, 0, 1, 1] as const },
          },
  };

  return (
    <section
      id="partnerships"
      className="relative overflow-x-clip border-y border-white/10 bg-[#0A0D16] text-white"
    >
      {/* Section Background Image + Dark Scrim */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        {!bgBroken && (
          <Image
            src={SECTION_BG_IMAGE}
            alt=""
            fill
            sizes="100vw"
            onError={() => setBgBroken(true)}
            className="object-cover object-center opacity-100"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0D16]/90 via-[#0A0D16]/85 to-[#0A0D16]/95" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-8 lg:px-12 lg:py-20">
        {/* Section Heading */}
        <h2 className="font-heading text-3xl font-normal tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
          Partnership options
        </h2>

        {/* Center Animated Card + Left/Right Dimmed Peeking Cards */}
        <div className="relative mt-10 flex items-center justify-center gap-4 sm:gap-6">
          {/* Left Peeking Card */}
          <motion.button
            key={`prev-${prevOption.partnership}`}
            type="button"
            onClick={handlePrev}
            whileHover={reduceMotion ? undefined : { x: -3 }}
            aria-label={`Previous option: ${prevOption.partnership}`}
            className="hidden h-[290px] w-40 shrink-0 flex-col justify-between overflow-hidden rounded-xl border border-white/15 bg-gradient-to-br from-[#1B3B8B]/70 via-[#11245A]/75 to-[#091333]/85 p-5 text-left text-white/50 opacity-65 transition hover:border-amber-400/50 hover:opacity-85 md:flex lg:w-52"
          >
            <p className="truncate font-heading text-sm font-semibold">
              {prevOption.partnership}
            </p>
            <div>
              <p className="font-heading text-lg font-bold">{prevOption.feeUsd}</p>
              <p className="mt-1 truncate text-xs">{prevOption.bestFor}</p>
            </div>
          </motion.button>

          {/* Center Animated Active Card */}
          <div className="relative min-h-[290px] w-full max-w-4xl">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={activeOption.partnership}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="relative flex min-h-[290px] w-full flex-col justify-between overflow-hidden rounded-xl border border-[#2547A8]/60 bg-gradient-to-br from-[#0F2468] via-[#0B1B4D] to-[#071133] p-7 text-white shadow-2xl sm:p-10 lg:p-12"
              >
                {/* Subtle mosaic block accents inspired by the reference card */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-25"
                  aria-hidden="true"
                  style={{
                    backgroundImage:
                      "linear-gradient(135deg, rgba(255,255,255,0.12) 25%, transparent 25%), linear-gradient(225deg, rgba(37,99,235,0.28) 25%, transparent 25%)",
                    backgroundSize: "96px 96px",
                  }}
                />

                <div className="relative z-10 flex h-full flex-col justify-between gap-8">
                  <div>
                    <p
                      className="font-heading text-xs font-semibold uppercase tracking-[0.2em]"
                      style={{ color: AMBER }}
                    >
                      {activeOption.category}
                    </p>

                    <div className="mt-3 flex flex-wrap items-baseline justify-between gap-4">
                      <h3 className="font-heading text-2xl font-bold tracking-tight text-white sm:text-3xl">
                        {activeOption.partnership}
                      </h3>
                      <span
                        className="font-heading text-xl font-bold sm:text-2xl"
                        style={{ color: AMBER }}
                      >
                        {activeOption.feeUsd}
                      </span>
                    </div>

                    <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
                      “{activeOption.bestFor}.”
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-4 text-xs uppercase tracking-[0.14em] text-white/80">
                    <span>
                      <strong className="font-semibold text-white">FEE (USD):</strong>{" "}
                      {activeOption.feeUsd}
                    </span>
                    <span>
                      <strong className="font-semibold text-white">PLACES:</strong>{" "}
                      {activeOption.places}
                    </span>
                    <a
                      href="#partner-enquiry"
                      className="font-semibold underline underline-offset-4 transition hover:opacity-80"
                      style={{ color: AMBER }}
                    >
                      Enquire →
                    </a>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Peeking Card */}
          <motion.button
            key={`next-${nextOption.partnership}`}
            type="button"
            onClick={handleNext}
            whileHover={reduceMotion ? undefined : { x: 3 }}
            aria-label={`Next option: ${nextOption.partnership}`}
            className="hidden h-[290px] w-40 shrink-0 flex-col justify-between overflow-hidden rounded-xs border border-white/15 bg-gradient-to-br from-[#1B3B8B]/70 via-[#11245A]/75 to-[#091333]/85 p-5 text-left text-white/50 opacity-65 transition hover:border-amber-400/50 hover:opacity-85 md:flex lg:w-52"
          >
            <p className="truncate font-heading text-sm font-semibold">
              {nextOption.partnership}
            </p>
            <div>
              <p className="font-heading text-lg font-bold">{nextOption.feeUsd}</p>
              <p className="mt-1 truncate text-xs">{nextOption.bestFor}</p>
            </div>
          </motion.button>
        </div>

        {/* Bottom Controls: Active Amber Pill/Dots on Left + Circular Prev/Next Buttons on Right */}
        <div className="mx-auto mt-7 flex max-w-4xl items-center justify-between gap-4">
          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Partnership options"
          >
            {partnershipOptions.map((option, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={option.partnership}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Show ${option.partnership}`}
                  onClick={() => goToIndex(index)}
                  className={`h-2 rounded-full transition-all ${
                    isActive ? "w-5" : "w-2 bg-white/25 hover:bg-white/50"
                  }`}
                  style={isActive ? { backgroundColor: AMBER } : undefined}
                />
              );
            })}
          </div>

          <div className="flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous partnership option"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:border-amber-400/60 hover:bg-white/15"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next partnership option"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:border-amber-400/60 hover:bg-white/15"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}