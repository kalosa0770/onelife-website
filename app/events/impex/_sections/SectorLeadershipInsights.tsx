import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface LeadershipCard {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  href: string;
}

const leadershipCards: LeadershipCard[] = [
  {
    id: "chair",
    eyebrow: "SECTOR CHAIR · USD 25,000",
    title: "Founding Sector Chair",
    subtitle: "Chairs the selection panel & sees every sector business first",
    href: "#chair-vs-partner",
  },
  {
    id: "partner",
    eyebrow: "SECTOR PARTNER · USD 15,000",
    title: "Specialist Sector Partner",
    subtitle: "Suppliers, logistics firms & service providers supporting each sector",
    href: "#chair-vs-partner",
  },
  {
    id: "governance",
    eyebrow: "GOVERNANCE & INDEPENDENCE",
    title: "Panel Integrity & Deal Autonomy",
    subtitle: "Recusal on potential transactions with zero obligation to do any deal",
    href: "#partner-enquiry",
  },
];

export function SectorLeadershipInsights() {
  return (
    <section
      id="sector-leadership"
      className="border-y border-charcoal/10 bg-white text-charcoal"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-8 lg:px-12 lg:py-24">
        {/* Two-Column Header: Left Title + Right Sub-Paragraph */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <span className="inline-block rounded-xs bg-[#EFEFEF] px-2.5 py-1 font-heading text-xs font-semibold uppercase tracking-[0.18em] text-charcoal/80">
              SECTOR LEADERSHIP
            </span>

            <h2 className="mt-4 font-heading text-3xl font-normal leading-[1.12] tracking-tight text-charcoal sm:text-4xl lg:text-[3.1rem]">
              Sector Chair and Sector Partner
            </h2>
          </div>

          <div className="lg:col-span-6">
            <p className="text-sm leading-relaxed text-slate-grey sm:text-base">
              The <strong className="font-semibold text-charcoal">Sector Chair</strong>{" "}
              leads a particular sector: it chairs the panel that chooses which
              businesses meet investors at IMPEX, sees every business first and speaks
              on behalf of the sector.{" "}
              <strong className="font-semibold text-charcoal">Sector Partners</strong>{" "}
              are the suppliers, logistics firms and service providers that help those
              businesses succeed. A logistics firm can take a seat in each sector it
              serves.
            </p>
          </div>
        </div>

        {/* 3-Column Dark Editorial Cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {leadershipCards.map((card) => (
            <Link
              key={card.id}
              href={card.href}
              className="group relative flex min-h-[340px] w-full flex-col justify-end overflow-hidden rounded-xl border border-charcoal/15 bg-gradient-to-br from-[#232730] via-[#171A21] to-[#0F1116] p-7 text-left text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-charcoal/40 sm:min-h-[380px]"
            >
              {/* Subtle geometric accent */}
              <div
                className="pointer-events-none absolute inset-0 opacity-20"
                aria-hidden="true"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at top right, rgba(255,255,255,0.18), transparent 60%)",
                }}
              />

              <div className="relative z-10 flex items-end justify-between gap-4">
                <div className="max-w-[82%]">
                  <p className="font-heading text-[11px] font-semibold uppercase tracking-[0.18em] text-white/75">
                    {card.eyebrow}
                  </p>
                  <h3 className="mt-2 font-heading text-xl font-bold leading-snug text-white sm:text-2xl">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/80 sm:text-sm">
                    {card.subtitle}
                  </p>
                </div>

                <span
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/40 bg-white/10 text-white transition group-hover:border-white group-hover:bg-white/20"
                  aria-hidden="true"
                >
                  <ChevronRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Governance Note at Bottom */}
        <p className="mt-6 text-sm leading-relaxed text-slate-grey">
          A partner that could do business with one of the businesses steps out of
          the panel&apos;s decision on it. There is no obligation for any partner
          to do any deal.
        </p>
      </div>
    </section>
  );
}