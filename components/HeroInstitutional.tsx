"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Newsreader, Plus_Jakarta_Sans } from "next/font/google";
import { AnimatePresence, motion, useReducedMotion, type Variants } from "framer-motion";
import { ChevronRight } from "lucide-react";

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["300", "400", "500"],
  variable: "--font-institutional-serif",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-institutional-sans",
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

const INTERVAL = 6000;
const EASE = [0.22, 1, 0.36, 1] as const;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.08 } },
};

export const HeroInstitutional = ({
  headline,
  images,
  eyebrow,
  stripStatement = "Where bold ideas meet regional trade & strategic execution.",
  stripCta = { label: "Contact Us", href: "/#contact" },
}: HeroProps) => {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const count = images.length;

  useEffect(() => {
    if (reduceMotion || count < 2) return;
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % count), INTERVAL);
    return () => window.clearTimeout(id);
  }, [index, count, reduceMotion]);

  return (
    <section id="home"
      className={`${newsreader.variable} ${plusJakartaSans.variable} relative isolate flex min-h-[calc(100svh-5rem)] flex-col justify-between overflow-hidden bg-[#1F1F22] lg:min-h-[calc(100svh-7.5rem)]`}
      style={{ fontFamily: "var(--font-institutional-sans)" }}
    >
      {/* Full-bleed background slideshow */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-[#1F1F22]">
        <AnimatePresence initial={false}>
          <motion.div
            key={images[index]}
            aria-hidden="true"
            className="absolute inset-0"
            initial={{ opacity: 0, scale: reduceMotion ? 1 : 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1.1, ease: "easeOut" },
              scale: { duration: (INTERVAL + 1100) / 1000, ease: "linear" },
            }}
          >
            <Image
              src={images[index]}
              alt=""
              fill
              priority={index === 0}
              sizes="100vw"
              className="object-cover object-center"
            />
          </motion.div>
        </AnimatePresence>

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/25" />
      </div>

      {/* Minimal hero content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-6 py-16 sm:px-8 lg:px-12 lg:py-24">
        <motion.div
          className="w-full max-w-2xl"
          initial="hidden"
          animate="visible"
          variants={stagger}
        >
          {eyebrow && (
            <motion.p
              variants={fadeUp}
              className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/80"
            >
              {eyebrow}
            </motion.p>
          )}

          <motion.h1
            variants={fadeUp}
            style={{ fontFamily: "var(--font-institutional-serif)" }}
            className="text-4xl font-light leading-[1.1] tracking-normal text-white sm:text-5xl lg:text-[3.5rem]"
          >
            {headline}
          </motion.h1>
        </motion.div>
      </div>

      {/* Bottom banner strip */}
      <div className="relative z-10 w-full bg-[#ED1C24] text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-6 py-3.5 sm:flex-row sm:items-center sm:px-8 lg:px-12">
          <p
            style={{ fontFamily: "var(--font-institutional-serif)" }}
            className="text-lg font-light tracking-normal text-white sm:text-xl"
          >
            {stripStatement}
          </p>
          <Link
            href={stripCta.href}
            className="inline-flex shrink-0 items-center gap-1.5 border border-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-white hover:text-[#ED1C24]"
          >
            <span>{stripCta.label}</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
};