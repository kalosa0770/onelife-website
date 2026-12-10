"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { AMBER, heroSlides } from "../data";

const FALLBACK_HERO_BG = "/images/impex/savings-group.jpg";

export function HeroSlideshow() {
  const [slideIdx, setSlideIdx] = useState(0);
  const [brokenSlides, setBrokenSlides] = useState<Record<string, boolean>>({});
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion || heroSlides.length < 2) return;
    const interval = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % heroSlides.length);
    }, 5500);
    return () => window.clearInterval(interval);
  }, [reduceMotion]);

  const markBroken = (src: string) => {
    setBrokenSlides((prev) => (prev[src] ? prev : { ...prev, [src]: true }));
  };

  return (
    <section className="relative flex min-h-[82svh] flex-col justify-center overflow-hidden bg-[#0E0F12] text-white">
      {/* Dedicated background image + crossfading slide layers */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <Image
          src={FALLBACK_HERO_BG}
          alt=""
          fill
          priority
          sizes="100vw"
          onError={() => markBroken(FALLBACK_HERO_BG)}
          className="object-cover object-center opacity-35"
        />

        {heroSlides.map((slide, idx) => {
          const isActive = idx === slideIdx;
          const imgSrc = brokenSlides[slide.src] ? FALLBACK_HERO_BG : slide.src;
          return (
            <motion.div
              key={`${slide.src}-${idx}`}
              initial={false}
              animate={{
                opacity: isActive ? 0.55 : 0,
                scale: reduceMotion ? 1 : isActive ? 1.04 : 1,
              }}
              transition={{
                opacity: { duration: 1.1, ease: "easeInOut" },
                scale: { duration: 6.5, ease: "linear" },
              }}
              className="absolute inset-0"
            >
              <Image
                src={imgSrc}
                alt={slide.alt}
                fill
                priority={idx === 0}
                sizes="100vw"
                onError={() => markBroken(slide.src)}
                className="object-cover object-center"
              />
            </motion.div>
          );
        })}

        <div className="absolute inset-0 bg-gradient-to-r from-[#0E0F12]/90 via-[#0E0F12]/65 to-[#0E0F12]/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E0F12]/90 via-transparent to-[#0E0F12]/50" />
      </div>

      {/* Split Hero Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-4 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p
              className="mb-4 font-heading text-xs font-semibold uppercase tracking-[0.22em]"
              style={{ color: AMBER }}
            >
              IMPEX 2027 · Lusaka, Q4 2027
            </p>
            <h1 className="font-heading text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[4.25rem]">
              <span className="block">Fund today.</span>
              <span className="block">Trade across</span>
              <span className="block">borders tomorrow.</span>
            </h1>
          </div>

          <div className="lg:col-span-5 lg:pl-6">
            <div className="border-l-2 pl-6" style={{ borderColor: AMBER }}>
              <p className="text-base leading-relaxed text-white/85 sm:text-lg">
                At IMPEX, we connect ready businesses with capital and markets
                across Southern Africa—operating all year long and converging in
                Lusaka in Q4 2027.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-6">
                <Link
                  href="#partnerships"
                  className="group inline-flex items-center gap-1.5 font-heading text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:opacity-85"
                >
                  <span>Explore Partnerships</span>
                  <ChevronRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    style={{ color: AMBER }}
                  />
                </Link>

                <Link
                  href="#register"
                  className="inline-flex items-center gap-1 font-heading text-xs font-semibold uppercase tracking-[0.18em] text-white/70 transition hover:text-white"
                >
                  <span>Register</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}