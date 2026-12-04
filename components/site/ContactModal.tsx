"use client";

import React, { useEffect } from "react";
import { Inter } from "next/font/google";
import { Mail, MapPin, Phone, X } from "lucide-react";
import { LeadForm } from "@/components/forms/LeadForm";
import type { SiteSettings } from "@/lib/site/content";
import type { FORMS } from "@/lib/site/forms";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
  settings: SiteSettings;
  formId: keyof typeof FORMS;
  accent?: string;
  eyebrow?: string;
  title?: string;
  intro?: string;
  recipientName?: string;
}

export function ContactModal({
  open,
  onClose,
  settings,
  formId,
  accent = "#ED1C24",
  eyebrow = "Contact",
  title,
  intro,
  recipientName,
}: ContactModalProps) {
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const details = [
    { icon: MapPin, label: "Visit", value: settings?.address, href: undefined },
    {
      icon: Mail,
      label: "Email",
      value: settings?.email,
      href: settings?.email ? `mailto:${settings.email}` : undefined,
    },
    {
      icon: Phone,
      label: "Phone",
      value: settings?.phone,
      href: settings?.phone ? `tel:${settings.phone.replace(/\s/g, "")}` : undefined,
    },
  ].filter((d) => Boolean(d.value));

  const resolvedTitle =
    title ?? (recipientName ? `Work with ${recipientName}` : "Let’s talk");
  const resolvedIntro =
    intro ??
    (recipientName
      ? `Share your brief and our team will connect your inquiry directly with ${recipientName}.`
      : "Use the form or contact us directly.");

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={resolvedTitle}
      className={`${inter.className} mt-[4rem] py-32 fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs sm:p-6`}
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-xl border border-charcoal/10 bg-[#f7f6f2] p-6 text-charcoal shadow-2xl sm:p-8 lg:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close contact modal"
          className="absolute right-4 top-4 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-charcoal/15 bg-white text-charcoal shadow-sm transition-colors hover:border-[#ED1C24] hover:bg-[#ED1C24] hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid gap-10 pt-2 lg:grid-cols-5 lg:gap-12 lg:pt-0">
          <div className="lg:col-span-2">
            <div className="mb-3 flex items-center gap-2.5">
              <span className="h-px w-7" style={{ backgroundColor: accent }} />
              <span
                className="text-[11px] font-semibold uppercase tracking-[0.2em]"
                style={{ color: accent }}
              >
                {eyebrow}
              </span>
            </div>

            <h2 className="text-2xl font-semibold tracking-tight text-charcoal sm:text-3xl">
              {resolvedTitle}
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-slate-grey">
              {resolvedIntro}
            </p>

            {details.length > 0 && (
              <ul className="mt-7 space-y-5">
                {details.map(({ icon: Icon, label, value, href }) => (
                  <li key={label} className="flex items-start gap-4">
                    <span
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white shadow-sm"
                      style={{ color: accent }}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-grey">
                        {label}
                      </p>
                      {href ? (
                        <a
                          href={href}
                          className="text-base font-medium text-charcoal transition-colors hover:text-[#ED1C24]"
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="text-base font-medium text-charcoal">{value}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="self-start rounded-xl border border-charcoal/10 bg-white p-6 shadow-lg sm:p-8 lg:col-span-3">
            <LeadForm formId={formId} accent={accent} />
          </div>
        </div>
      </div>
    </div>
  );
}