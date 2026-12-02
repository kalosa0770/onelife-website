"use client";

import Link from "next/link";
import Image from "next/image";
import { MapPin, Mail, Phone, ArrowUp } from "lucide-react";
import { SITE_SETTINGS } from "@/lib/site/content-data";
import { SocialLinks } from "@/components/site/SocialLinks";

export const Footer = () => {
  const phoneHref = SITE_SETTINGS.phone ? `tel:${SITE_SETTINGS.phone.replace(/\s+/g, "")}` : "";

  return (
    <footer className="relative overflow-hidden border-t-4 border-[#ED1C24] bg-slate-50 px-4 pb-8 pt-16 text-slate-900 sm:px-8 sm:pt-20">
      <div className="relative mx-auto max-w-7xl">
        {/* Centered contact & social items */}
        <div className="flex flex-col items-center text-center">
          <h3 className="mb-4 font-heading text-xs font-semibold uppercase tracking-[0.18em] text-slate-900">
            Get in touch
          </h3>

          <ul className="flex flex-col items-center gap-2.5 text-sm text-slate-600 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-8 sm:gap-y-3">
            {SITE_SETTINGS.email && (
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-[#ED1C24]" />
                <a href={`mailto:${SITE_SETTINGS.email}`} className="transition-colors hover:text-slate-900">
                  {SITE_SETTINGS.email}
                </a>
              </li>
            )}
            {SITE_SETTINGS.phone && (
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-[#ED1C24]" />
                <a href={phoneHref} className="transition-colors hover:text-slate-900">
                  {SITE_SETTINGS.phone}
                </a>
              </li>
            )}
            {SITE_SETTINGS.address && (
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-[#ED1C24]" />
                <span>{SITE_SETTINGS.address}</span>
              </li>
            )}
          </ul>

          <SocialLinks
            siteSettings={SITE_SETTINGS}
            className="mt-6 justify-center gap-5 text-slate-600"
            hoverClassName="hover:text-[#ED1C24]"
          />
        </div>

        {/* Centered logo right above the divider line */}
        <div className="mt-10 flex justify-center border-b border-slate-200 pb-10">
          <Link href="/#home" aria-label="OneLife home" className="inline-flex items-center">
            <Image
              src="/logo-onelife.png"
              alt="OneLife"
              width={160}
              height={44}
              className="h-10 w-auto"
            />
          </Link>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center gap-4 pt-6 text-center text-xs text-slate-500">
          <p>
            {SITE_SETTINGS.copyrightText ||
              `© ${new Date().getFullYear()} OneLife Communications & Events Company`}
          </p>
          <div className="flex items-center gap-6">
            <p className="italic">Not a perfect circle.</p>
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              aria-label="Back to top"
              className="flex h-9 w-9 items-center justify-center border border-slate-300 text-slate-700 transition-colors hover:border-[#ED1C24] hover:bg-[#ED1C24] hover:text-white"
            >
              <ArrowUp className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};