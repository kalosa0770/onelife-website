"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Inter } from "next/font/google";
import { ArrowRight, Check, MapPin } from "lucide-react";
import { ContactModal } from "@/components/site/ContactModal";
import type { StaffMember, WithId, EyebrowHeading, SiteSettings } from "@/lib/site/content";
import type { FORMS } from "@/lib/site/forms";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

interface LeadershipProps {
  intro: EyebrowHeading;
  staff: WithId<StaffMember>[];
  contactSettings: SiteSettings;
  contactFormId: keyof typeof FORMS;
}

export const Leadership = ({
  intro,
  staff,
  contactSettings,
  contactFormId,
}: LeadershipProps) => {
  const [modalOpen, setModalOpen] = useState(false);

  const featured = staff.find((s) => s.isFeatured === "true") ?? staff[0];
  const others = staff.filter((s) => s.id !== featured?.id);

  // Optional: open modal if someone clicks a `#contact` link anywhere on the page
  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === "#contact") {
        setModalOpen(true);
      }
    };

    const handleDocumentClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest('a[href$="#contact"]');
      if (anchor) {
        e.preventDefault();
        setModalOpen(true);
      }
    };

    handleHashChange();
    window.addEventListener("hashchange", handleHashChange);
    document.addEventListener("click", handleDocumentClick);

    return () => {
      window.removeEventListener("hashchange", handleHashChange);
      document.removeEventListener("click", handleDocumentClick);
    };
  }, []);

  if (!featured) return null;

  const firstName = featured.name.split(" ")[0];
  const checklistItems =
    featured.highlights && featured.highlights.length > 0
      ? featured.highlights.map((h) => h.title)
      : [
          "End-to-end brand & strategic communications direction",
          "Flagship summits, forums & commercial events execution",
          "Regional trade intelligence & single-point accountability",
        ];

  return (
    <>
      <section
        id="leadership"
        aria-labelledby="leadership-heading"
        className={`${inter.className} relative scroll-mt-32 overflow-hidden border-t border-white/10 bg-[#0B0B0C] px-5 py-12 text-white sm:px-8 sm:py-16`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-[#ED1C24]/10 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl">
          {/* Centered Header on Top */}
          <div className="mx-auto mb-10 max-w-2xl border-b border-white/10 pb-6 text-center">
            <div className="mb-2 flex items-center justify-center gap-2.5">
              <span className="h-px w-7 bg-[#ED1C24]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#ED1C24]">
                {intro.eyebrow}
              </span>
              <span className="h-px w-7 bg-[#ED1C24]" />
            </div>

            <h2
              id="leadership-heading"
              className="text-2xl font-light leading-tight tracking-tight text-white sm:text-3xl"
            >
              {intro.heading}
            </h2>

            <div className="mt-2.5 flex items-center justify-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-white/45">
              <MapPin className="h-3.5 w-3.5 text-[#ED1C24]" />
              <span>Lusaka · Regional Operations</span>
            </div>
          </div>

          {/* Grid: Image Left, Checklist & Details Right on Large Screens */}
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10 lg:text-left">
            {/* Left Column: Portrait */}
            <figure className="relative mx-auto w-full max-w-[270px] lg:col-span-4 lg:mx-0 lg:max-w-none">
              <div className="relative aspect-square overflow-hidden border border-white/15 bg-white/[0.03]">
                {featured.photoUrl && (
                  <Image
                    src={featured.photoUrl}
                    alt={`${featured.name}, ${featured.role}`}
                    fill
                    sizes="(max-width: 1024px) 270px, 32vw"
                    className="object-cover object-top"
                  />
                )}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between px-4 py-3 text-[11px] text-white/80">
                  <span className="font-medium">{featured.name}</span>
                  <span className="uppercase tracking-[0.14em] text-white/50">Lusaka, ZM</span>
                </figcaption>
              </div>
              <span
                aria-hidden="true"
                className="absolute -bottom-2 -left-2 -z-10 h-16 w-16 border-b-2 border-l-2 border-[#ED1C24]"
              />
            </figure>

            {/* Right Column: Profile, Checklist & CTAs */}
            <div className="text-center lg:col-span-8 lg:text-left">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#ED1C24]">
                  {featured.role}
                </p>
                <h3 className="mt-1.5 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  {featured.name}
                </h3>
                {featured.bio && (
                  <p className="mt-3 max-w-2xl text-sm font-light leading-relaxed text-white/75">
                    {featured.bio}
                  </p>
                )}
              </div>

              {/* Checklist */}
              <ul className="mt-5 inline-flex flex-col gap-2 border-t border-white/10 pt-5 text-left lg:flex">
                {checklistItems.map((label) => (
                  <li key={label} className="flex items-center gap-2.5 text-xs text-white/85 sm:text-sm">
                    <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#ED1C24]/20 text-[#ED1C24]">
                      <Check className="h-3 w-3" strokeWidth={2.5} />
                    </span>
                    <span>{label}</span>
                  </li>
                ))}
              </ul>

              {/* Additional Team Members */}
              {others.length > 0 && (
                <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {others.map((member) => (
                    <div
                      key={member.id}
                      className="flex items-center gap-3 border border-white/10 bg-white/[0.02] px-3 py-2 text-left"
                    >
                      {member.photoUrl && (
                        <div className="relative h-8 w-8 shrink-0 overflow-hidden rounded-full border border-white/15">
                          <Image
                            src={member.photoUrl}
                            alt={member.name}
                            fill
                            sizes="32px"
                            className="object-cover"
                          />
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="truncate text-xs font-medium text-white">{member.name}</p>
                        <p className="truncate text-[11px] text-white/50">{member.role}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* CTAs */}
              <div className="mt-7 flex flex-wrap items-center justify-center gap-6 lg:justify-start">
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  className="group inline-flex cursor-pointer items-center gap-2 bg-[#ED1C24] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-[#C81920]"
                >
                  <span>Work with {firstName}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </button>

                <Link
                  href="/who-we-are#leadership"
                  className="border-b border-[#ED1C24] pb-0.5 text-xs font-semibold uppercase tracking-[0.15em] text-white/85 transition-colors hover:text-white"
                >
                  Our delivery model
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        settings={contactSettings}
        formId={contactFormId}
        accent="#ED1C24"
        recipientName={firstName}
      />
    </>
  );
};