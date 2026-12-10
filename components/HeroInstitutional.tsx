"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Inter } from "next/font/google";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowRight, ChevronRight } from "lucide-react";

const inter = Inter({
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export interface HeroCta {
  label: string;
  href: string;
}

export interface HeroProps {
  headline: string;
  subheadline?: string;
  primaryCta?: HeroCta;
  secondaryCta?: HeroCta;
  images: string[];
  eyebrow?: string;
  stripStatement?: string;
  stripCta?: HeroCta;
}

const INTERVAL = 6500;
const EASE = [0.22, 1, 0.36, 1] as const;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE } },
};

const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

export const HeroInstitutional = ({
  headline,
  subheadline,
  primaryCta,
  secondaryCta,
  images,
  eyebrow,
  stripStatement = "Where bold ideas meet regional trade & strategic execution.",
  stripCta = { label: "Contact Us", href: "/#contact" },
}: HeroProps) => {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const count = images.length;

  useEffect(() => {
    if (reduceMotion || count < 2 || isPaused) return;
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % count), INTERVAL);
    return () => window.clearTimeout(id);
  }, [index, count, reduceMotion, isPaused]);

  const barText = subheadline || stripStatement;
  const mainAction = primaryCta || stripCta;

  return (
    <section
      id="home"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className={`${inter.className} relative isolate flex min-h-[calc(100svh-5rem)] flex-col justify-between overflow-hidden bg-[#141416] lg:min-h-[calc(100svh-6.5rem)]`}
    >
      {/* Full-bleed background slideshow */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-[#141416]">
        <AnimatePresence initial={false}>
          <motion.div
            key={images[index]}
            aria-hidden="true"
            className="absolute inset-0"
            initial={{ opacity: 0, scale: reduceMotion ? 1 : 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.0, ease: "easeOut" },
              scale: { duration: (INTERVAL + 1000) / 1000, ease: "linear" },
            }}
          >
            <Image
              src={images[index]}
              alt=""
              fill
              priority={index === 0}
              sizes="100vw"
              className="object-cover object-top"
            />
          </motion.div>
        </AnimatePresence>

        {/* Directional readability scrim */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/25" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/25" />
      </div>

      {/* Main editorial headline stage (clean & uncluttered) */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 py-16 sm:px-8 lg:px-12 lg:py-24">
        <motion.div
          className="max-w-3xl text-left"
          initial="hidden"
          animate="visible"
          variants={stagger}
        >
          {eyebrow && (
            <motion.div variants={fadeUp} className="mb-4 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#ED1C24]" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/90">
                {eyebrow}
              </p>
            </motion.div>
          )}

          <motion.h1
            variants={fadeUp}
            className="text-3xl font-medium leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]"
          >
            {headline}
          </motion.h1>
        </motion.div>

        {/* Minimalist slide indicators */}
        {count > 1 && (
          <div
            className="mt-10 flex items-center gap-2 sm:mt-12"
            role="tablist"
            aria-label="Hero slideshow slides"
          >
            {images.map((_, i) => {
              const active = i === index;
              return (
                <button
                  key={i}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Slide ${i + 1} of ${count}`}
                  onClick={() => setIndex(i)}
                  className={`h-1 transition-all duration-300 ${
                    active
                      ? "w-10 bg-[#ED1C24]"
                      : "w-5 bg-white/35 hover:bg-white/65"
                  }`}
                />
              );
            })}
          </div>
        )}
      </div>

      {/* Bottom red action bar: holds subheadline ("14+ years...") + buttons */}
      <div className="relative z-10 w-full border-t border-white/15 bg-[#ED1C24] text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-6 py-4 sm:px-8 lg:flex-row lg:items-center lg:gap-8 lg:px-12 lg:py-5">
          <p className="max-w-2xl text-sm font-normal leading-snug text-white/95 sm:text-base">
            {barText}
          </p>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {mainAction && (
              <Link
                href={mainAction.href}
                className="group inline-flex items-center gap-1.5 bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#ED1C24] transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>{mainAction.label}</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            )}

            {secondaryCta && (
              <Link
                href={secondaryCta.href}
                className="group inline-flex items-center gap-1.5 border border-white/85 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>{secondaryCta.label}</span>
                <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};