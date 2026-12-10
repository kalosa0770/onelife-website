"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { AMBER } from "../data";

interface FocusSector {
  title: string;
  summary: string;
  href: string;
  icon: React.ReactNode;
}

const focusSectors: FocusSector[] = [
  {
    title: "Agro-processing and storage",
    summary:
      "Scaling value addition, cold-chain and grain storage, and market linkages for agricultural producers across the region.",
    href: "#corridors",
    icon: (
      <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none" aria-hidden="true">
        <path
          d="M24 8L38 16V32L24 40L10 32V16L24 8Z"
          className="stroke-white/40 transition-colors duration-300 group-hover:stroke-amber-400/70"
          strokeWidth="1.5"
        />
        <path
          d="M24 8L38 16V32L24 40V8Z"
          className="fill-white/75 transition-colors duration-300 group-hover:fill-amber-500"
        />
        <path
          d="M16 22H24M16 27H24"
          className="stroke-white/60 transition-colors duration-300 group-hover:stroke-amber-300"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: "Battery materials",
    summary:
      "Advancing regional beneficiation and supply-chain readiness across critical minerals used in battery production.",
    href: "#corridors",
    icon: (
      <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none" aria-hidden="true">
        <rect
          x="10"
          y="15"
          width="25"
          height="18"
          rx="2"
          className="stroke-white/40 transition-colors duration-300 group-hover:stroke-amber-400/70"
          strokeWidth="1.5"
        />
        <rect
          x="35"
          y="20"
          width="3.5"
          height="8"
          rx="1"
          className="fill-white/50 transition-colors duration-300 group-hover:fill-amber-400"
        />
        <rect
          x="13"
          y="18"
          width="12"
          height="12"
          rx="1"
          className="fill-white/75 transition-colors duration-300 group-hover:fill-amber-500"
        />
      </svg>
    ),
  },
  {
    title: "Lobito Corridor",
    summary:
      "Unlocking faster cross-border movement of goods, commodities, and industrial inputs along the Zambia–Angola rail route.",
    href: "#corridors",
    icon: (
      <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none" aria-hidden="true">
        <circle
          cx="18"
          cy="24"
          r="10"
          className="stroke-white/40 transition-colors duration-300 group-hover:stroke-amber-400/70"
          strokeWidth="1.5"
        />
        <circle
          cx="30"
          cy="24"
          r="10"
          className="fill-white/75 transition-colors duration-300 group-hover:fill-amber-500"
        />
      </svg>
    ),
  },
  {
    title: "Mining supplies (Zambia)",
    summary:
      "Expanding local supplier participation, equipment sourcing, and industrial inputs serving Zambia's mining sector.",
    href: "#corridors",
    icon: (
      <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none" aria-hidden="true">
        <ellipse
          cx="24"
          cy="15"
          rx="12"
          ry="4.5"
          className="fill-white/80 transition-colors duration-300 group-hover:fill-amber-500"
        />
        <path
          d="M12 22C12 24.5 17.4 26.5 24 26.5C30.6 26.5 36 24.5 36 22"
          className="stroke-white/55 transition-colors duration-300 group-hover:stroke-amber-400"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M12 29C12 31.5 17.4 33.5 24 33.5C30.6 33.5 36 31.5 36 29"
          className="stroke-white/35 transition-colors duration-300 group-hover:stroke-amber-400/60"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: "Lithium processing (Zimbabwe)",
    summary:
      "Supporting downstream processing and cross-border trade pathways for lithium resources in Zimbabwe.",
    href: "#corridors",
    icon: (
      <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none" aria-hidden="true">
        <polygon
          points="24,8 37,18 32,36 16,36 11,18"
          className="stroke-white/40 transition-colors duration-300 group-hover:stroke-amber-400/70"
          strokeWidth="1.5"
        />
        <polygon
          points="24,8 37,18 32,36 24,36"
          className="fill-white/75 transition-colors duration-300 group-hover:fill-amber-500"
        />
      </svg>
    ),
  },
  {
    title: "Tobacco",
    summary:
      "Strengthening financing, processing, and trade execution across the regional tobacco value chain.",
    href: "#corridors",
    icon: (
      <svg viewBox="0 0 48 48" className="h-11 w-11" fill="none" aria-hidden="true">
        <path
          d="M24 36V12M24 12C15 12 11 19 11 26C11 31.5 16.5 36 24 36"
          className="stroke-white/40 transition-colors duration-300 group-hover:stroke-amber-400/70"
          strokeWidth="1.5"
        />
        <path
          d="M24 12C33 12 37 19 37 26C37 31.5 31.5 36 24 36V12Z"
          className="fill-white/75 transition-colors duration-300 group-hover:fill-amber-500"
        />
      </svg>
    ),
  },
];

export function SixSectors() {
  return (
    <section
      id="six-sectors"
      className="border-y border-white/10 bg-[#06080F] text-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div>
          <span
            className="inline-block rounded-sm bg-white/10 px-2.5 py-1 font-heading text-xs font-semibold uppercase tracking-[0.2em]"
            style={{ color: AMBER }}
          >
            Sector Focus
          </span>
          <h2 className="mt-4 font-heading text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            IMPEX focuses on six sectors
          </h2>
        </div>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {focusSectors.map((sector) => (
            <li key={sector.title}>
              <Link
                href={sector.href}
                className="group flex min-h-[340px] flex-col justify-between rounded-xl border border-white/15 bg-[#0C0F18] p-8 transition-all duration-300 hover:border-amber-500/80 hover:bg-gradient-to-br hover:from-amber-500/25 hover:via-amber-950/35 hover:to-[#0C0F18]"
              >
                {/* Top-left custom duotone icon */}
                <div>{sector.icon}</div>

                {/* Bottom-aligned title, summary, and LEARN MORE > action */}
                <div className="pt-12">
                  <h3 className="font-heading text-2xl font-semibold tracking-tight text-white">
                    {sector.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/75">
                    {sector.summary}
                  </p>
                  <div className="mt-6 inline-flex items-center gap-1.5 font-heading text-xs font-bold uppercase tracking-[0.16em] text-white">
                    <span>Learn More</span>
                    <ChevronRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      style={{ color: AMBER }}
                    />
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}