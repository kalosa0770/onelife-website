"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { AMBER } from "../data";

interface NavItem {
  label: string;
  href: string;
  id: string;
}

const navItems: NavItem[] = [
  { label: "How It Works", href: "#how-impex-operates", id: "how-impex-operates" },
  { label: "Sectors", href: "#six-sectors", id: "six-sectors" },
  { label: "Partnerships", href: "#partnerships", id: "partnerships" },
  { label: "Leadership", href: "#sector-leadership", id: "sector-leadership" },
  { label: "How to Join", href: "#how-to-join", id: "how-to-join" },
];

export function ImpexNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy observer to highlight whichever section is currently in view
  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target?.id) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const isLightMode = scrolled || mobileOpen;

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isLightMode
          ? "border-b border-charcoal/10 bg-white/90 text-charcoal shadow-sm backdrop-blur-xl"
          : "border-b border-white/10 bg-[#080A10]/90 text-white backdrop-blur-md"
      }`}
    >
      {/* Subtle Top Scroll Progress Line */}
      <motion.div
        style={{ scaleX, backgroundColor: AMBER }}
        className="h-[2.5px] w-full origin-left"
        aria-hidden="true"
      />

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:h-[74px] sm:px-8 lg:px-12">
        {/* Brand Lockup */}
        <Link
          href="/events/impex"
          className="group flex shrink-0 items-center gap-3"
        >
          <span
            className="inline-block h-7 w-1.5 rounded-full transition-transform duration-200 group-hover:scale-y-110"
            style={{ backgroundColor: AMBER }}
            aria-hidden="true"
          />
          <div className="flex flex-col">
            <span
              className={`font-heading text-base font-bold leading-none tracking-tight transition-colors sm:text-lg ${
                isLightMode ? "text-charcoal" : "text-white"
              }`}
            >
              IMPEX <span style={{ color: AMBER }}>2027</span>
            </span>
            <span
              className={`mt-1 font-heading text-[10px] font-semibold uppercase tracking-[0.22em] transition-colors ${
                isLightMode ? "text-slate-grey" : "text-white/60"
              }`}
            >
              By OneLife · Lusaka
            </span>
          </div>
        </Link>

        {/* Center Desktop Navigation Pill */}
        <nav
          aria-label="Primary IMPEX navigation"
          className={`hidden items-center gap-1 rounded-full border p-1 transition-colors lg:flex ${
            isLightMode
              ? "border-charcoal/10 bg-charcoal/[0.03]"
              : "border-white/10 bg-white/[0.04]"
          }`}
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative whitespace-nowrap rounded-full px-4 py-1.5 font-heading text-xs font-semibold tracking-[0.04em] transition-all duration-200 ${
                  isActive
                    ? isLightMode
                      ? "bg-white text-charcoal shadow-xs"
                      : "bg-white/15 text-white"
                    : isLightMode
                      ? "text-charcoal/70 hover:text-charcoal"
                      : "text-white/75 hover:text-white"
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    className="ml-1.5 inline-block h-1.5 w-1.5 rounded-full align-middle"
                    style={{ backgroundColor: AMBER }}
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Desktop Actions */}
        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          <a
            href="#partner-enquiry"
            className={`whitespace-nowrap rounded-full px-4 py-2 font-heading text-xs font-semibold tracking-[0.04em] transition ${
              isLightMode
                ? "text-charcoal/80 hover:bg-charcoal/[0.05] hover:text-charcoal"
                : "text-white/85 hover:bg-white/10 hover:text-white"
            }`}
          >
            Partner Enquiry
          </a>

          <a
            href="#register"
            style={{ backgroundColor: AMBER }}
            className="group inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-5 py-2.5 font-heading text-xs font-semibold uppercase tracking-[0.12em] text-white shadow-sm transition hover:brightness-95"
          >
            <span>Register</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="impex-mobile-nav"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition lg:hidden ${
            isLightMode
              ? "border-charcoal/15 text-charcoal hover:bg-charcoal/5"
              : "border-white/20 text-white hover:bg-white/10"
          }`}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div
          id="impex-mobile-nav"
          className="border-t border-charcoal/10 bg-white px-4 pb-6 pt-3 text-charcoal shadow-xl sm:px-8 lg:hidden"
        >
          <nav
            aria-label="Mobile IMPEX navigation"
            className="flex flex-col divide-y divide-charcoal/10"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between py-3.5 font-heading text-sm font-semibold text-charcoal/85 transition hover:text-charcoal"
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: AMBER }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <a
              href="#partner-enquiry"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center rounded-full border border-charcoal/20 px-4 py-2.5 font-heading text-xs font-semibold uppercase tracking-[0.12em] text-charcoal transition hover:bg-surface"
            >
              Partner Enquiry
            </a>
            <a
              href="#register"
              onClick={() => setMobileOpen(false)}
              style={{ backgroundColor: AMBER }}
              className="flex items-center justify-center gap-1 rounded-full px-4 py-2.5 font-heading text-xs font-semibold uppercase tracking-[0.12em] text-white shadow-xs transition hover:brightness-95"
            >
              <span>Register</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}