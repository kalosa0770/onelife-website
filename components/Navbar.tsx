"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Plus_Jakarta_Sans, Newsreader } from "next/font/google";
import { motion, AnimatePresence } from "framer-motion";
import { X, MapPin, Mail, AlignRight, ChevronDown } from "lucide-react";
import { SITE_SETTINGS } from "@/lib/site/content-data";
import { SocialLinks } from "@/components/site/SocialLinks";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-institutional-sans",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-institutional-serif",
  display: "swap",
});

interface DropdownItem {
  label: string;
  href: string;
}

interface NavSectionConfig {
  id: string;
  label: string;
  items: DropdownItem[];
}

const HOME_DROPDOWN_ITEMS: DropdownItem[] = [
  { label: "Overview", href: "/#home" },
  { label: "About", href: "/#who-we-are" },
  { label: "Services", href: "/#capabilities" },
  { label: "Track Record", href: "/#featured-cards" },
  { label: "Leadership", href: "/#leadership" },
];

const EVENTS_DROPDOWN_ITEMS: DropdownItem[] = [
  { label: "IMPEX 2027", href: "/impex" },
  { label: "Smart Woman Summit ’27", href: "/smart-woman-summit" },
];

const NAV_SECTIONS: NavSectionConfig[] = [
  {
    id: "home",
    label: "Home",
    items: HOME_DROPDOWN_ITEMS,
  },
  {
    id: "events",
    label: "Events",
    items: EVENTS_DROPDOWN_ITEMS,
  },
];

export const Navbar = () => {
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [openMobileGroup, setOpenMobileGroup] = useState<string | null>("home");
  const navRef = useRef<HTMLDivElement>(null);

  // Adjust state during render when pathname changes instead of calling setState in useEffect
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMenuOpen(false);
    setOpenDropdown(null);
  }

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    const hashIndex = href.indexOf("#");
    if (hashIndex !== -1) {
      const targetPath = href.slice(0, hashIndex) || "/";
      const id = href.slice(hashIndex + 1);

      if (pathname === targetPath && id) {
        const el = document.getElementById(id);
        if (el) {
          e.preventDefault();
          el.scrollIntoView({ behavior: "smooth", block: "start" });
          window.history.replaceState(null, "", `/#${id}`);
        }
      }
    }

    setMenuOpen(false);
    setOpenDropdown(null);
  };

  // Lock body scroll while the mobile menu overlay is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Close on Escape or outside click
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setOpenDropdown(null);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  // Only render Navbar on the homepage
  if (pathname !== "/") {
    return null;
  }

  return (
    <header
      ref={navRef}
      className={`${plusJakartaSans.variable} ${newsreader.variable} sticky top-0 z-50 w-full bg-slate-50/95 backdrop-blur`}
      style={{ fontFamily: "var(--font-institutional-sans)" }}
    >
      {/* Utility bar */}
      <div className="hidden border-b border-slate-200 px-8 py-1.5 text-slate-600 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 text-[11px] font-medium tracking-wide">
          <div className="flex items-center gap-6">
            {SITE_SETTINGS.address && (
              <span className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-[#ED1C24]" />
                {SITE_SETTINGS.address}
              </span>
            )}
            {SITE_SETTINGS.email && (
              <a
                href={`mailto:${SITE_SETTINGS.email}`}
                className="flex items-center gap-1.5 transition-colors hover:text-slate-900"
              >
                <Mail className="h-3.5 w-3.5 shrink-0 text-[#ED1C24]" />
                {SITE_SETTINGS.email}
              </a>
            )}
          </div>
          <SocialLinks
            siteSettings={SITE_SETTINGS}
            className="gap-4 text-slate-600"
            iconClassName="h-3.5 w-3.5"
            hoverClassName="hover:text-slate-900"
          />
        </div>
      </div>

      {/* Main bar */}
      <nav aria-label="Primary" className="border-b border-slate-200/80 px-4 sm:px-8">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 lg:h-24">
          <Link
            href="/#home"
            onClick={(e) => handleLinkClick(e, "/#home")}
            className="flex shrink-0 items-center rounded-sm px-2 py-2"
            aria-label="OneLife home"
          >
            <Image
              src="/logo-onelife.png"
              alt="OneLife"
              width={200}
              height={54}
              priority
              className="h-10 w-auto sm:h-11 lg:h-14"
            />
          </Link>

          {/* Desktop dropdown navigation (lg and up) */}
          <div className="hidden items-center gap-7 lg:flex">
            {NAV_SECTIONS.map((menu) => {
              const isOpen = openDropdown === menu.id;
              return (
                <div
                  key={menu.id}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(menu.id)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    onClick={() => setOpenDropdown(isOpen ? null : menu.id)}
                    aria-expanded={isOpen}
                    aria-haspopup="menu"
                    className="inline-flex items-center gap-1.5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-slate-700 transition-colors hover:text-[#ED1C24]"
                  >
                    <span>{menu.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#ED1C24]" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div
                      role="menu"
                      className="absolute left-0 top-full z-50 min-w-56 rounded-sm border border-slate-200 bg-white py-2 shadow-lg"
                    >
                      {menu.items.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          role="menuitem"
                          onClick={(e) => handleLinkClick(e, item.href)}
                          className="block px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-slate-700 transition-colors hover:bg-slate-50 hover:text-[#ED1C24]"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <Link
              href="/#contact"
              onClick={(e) => handleLinkClick(e, "/#contact")}
              className="inline-flex items-center rounded-sm bg-[#ED1C24] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#c8151c]"
            >
              Contact Us
            </Link>
          </div>

          {/* Mobile menu trigger (< 1024px) */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="group inline-flex items-center gap-2.5 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-slate-900 shadow-2xs transition-all hover:border-[#ED1C24] hover:bg-[#ED1C24] hover:text-white lg:hidden"
            aria-label="Open navigation menu"
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
          >
            <span>Menu</span>
            <AlignRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>
        </div>
      </nav>

      {/* Full-screen menu drawer — below large screens */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ type: "tween", duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className={`${plusJakartaSans.variable} ${newsreader.variable} fixed inset-0 z-[70] flex h-dvh w-full flex-col overflow-y-auto bg-slate-50 text-slate-900 lg:hidden`}
            style={{ fontFamily: "var(--font-institutional-sans)" }}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
          >
            <div className="flex h-20 shrink-0 items-center justify-between border-b border-slate-200 px-4 sm:px-8">
              <Link
                href="/#home"
                onClick={(e) => handleLinkClick(e, "/#home")}
                className="flex items-center px-2 py-2"
                aria-label="OneLife home"
              >
                <Image
                  src="/logo-onelife.png"
                  alt="OneLife"
                  width={200}
                  height={54}
                  className="h-10 w-auto sm:h-11"
                />
              </Link>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-slate-900 transition-colors hover:border-[#ED1C24] hover:bg-[#ED1C24] hover:text-white"
                aria-label="Close navigation menu"
              >
                <span>Close</span>
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center gap-6 px-6 py-10 sm:px-8">
              {NAV_SECTIONS.map((section) => {
                const isExpanded = openMobileGroup === section.id;
                return (
                  <div
                    key={section.id}
                    className="border-b border-slate-200 pb-5"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setOpenMobileGroup(isExpanded ? null : section.id)
                      }
                      aria-expanded={isExpanded}
                      className="flex w-full items-center justify-between py-1 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-600 transition-colors hover:text-[#ED1C24]"
                    >
                      <span>{section.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          isExpanded ? "rotate-180 text-[#ED1C24]" : ""
                        }`}
                      />
                    </button>

                    {isExpanded && (
                      <ul className="mt-4 space-y-3 pl-1">
                        {section.items.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              onClick={(e) => handleLinkClick(e, item.href)}
                              style={{ fontFamily: "var(--font-institutional-serif)" }}
                              className="text-2xl text-slate-900 transition-colors hover:text-[#ED1C24] sm:text-3xl"
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex shrink-0 flex-col gap-6 border-t border-slate-200 px-6 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
              <Link
                href="/#contact"
                onClick={(e) => handleLinkClick(e, "/#contact")}
                className="inline-flex w-fit items-center rounded-sm bg-[#ED1C24] px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-[#c8151c]"
              >
                Contact Us
              </Link>
              <SocialLinks
                siteSettings={SITE_SETTINGS}
                className="gap-5 text-slate-700"
                iconClassName="h-5 w-5"
                hoverClassName="hover:text-[#ED1C24]"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};