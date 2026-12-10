"use client";

import { useState } from "react";
import Image from "next/image";
import { ShieldCheck, Users, Layers, CheckCircle2 } from "lucide-react";
import { Section, SectionHeading } from "@/components/site/ui";
import {
  GREEN,
  AMBER,
  partnerBenefits,
  partnershipOptions,
  sectorComparison,
  savingsGroupModel,
  joiningSteps,
  impexContact,
  type PartnershipOption,
} from "../data";

type FilterType = "All" | PartnershipOption["category"];
const filters: FilterType[] = ["All", "Institutional & Finance", "Sector & Editorial", "Event & Exhibition"];

export function PartnershipsShowcase() {
  const [selectedFilter, setSelectedFilter] = useState<FilterType>("All");

  const filteredOptions =
    selectedFilter === "All"
      ? partnershipOptions
      : partnershipOptions.filter((opt) => opt.category === selectedFilter);

  return (
    <>
      {/* Why partner + Filterable Partnership Matrix */}
      <Section id="partnerships">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Ways to Partner · IMPEX 2027"
              accent={GREEN}
              title="All year, not one day"
              intro="Your partnership works for you every month—giving you early access to prepared businesses, curated buyer/supplier/client introductions, and visibility across IMPEX platforms and trade publications."
            />
          </div>
          <div className="rounded-xl border border-charcoal/15 bg-surface p-4 text-xs text-slate-grey lg:col-span-5">
            <p className="font-semibold text-charcoal">Currency &amp; Tax Terms</p>
            <p className="mt-1 leading-relaxed">
              All fees are in <strong>US dollars</strong>, or the <strong>kwacha equivalent</strong> on the invoice date. VAT applies where required.
            </p>
          </div>
        </div>

        {/* 4 core partner benefits */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {partnerBenefits.map((b, i) => (
            <div key={b.title} className="rounded-xl border border-charcoal/10 bg-white p-5 shadow-xs">
              <span className="font-heading text-xs font-bold" style={{ color: GREEN }}>
                0{i + 1}
              </span>
              <h3 className="mt-1 font-heading text-base font-bold">{b.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-grey">{b.body}</p>
            </div>
          ))}
        </div>

        {/* Filter tabs */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4">
          <h3 className="font-heading text-xl font-bold">Partnership Options</h3>
          <div className="flex flex-wrap gap-2">
            {filters.map((tab) => {
              const active = selectedFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setSelectedFilter(tab)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                    active
                      ? "bg-charcoal text-white"
                      : "border border-charcoal/15 bg-white text-slate-grey hover:border-charcoal/40 hover:text-charcoal"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Responsive partnership table */}
        <div className="mt-4 overflow-x-auto rounded-xl border border-charcoal/15 bg-white shadow-xs">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-charcoal/15 bg-surface font-heading text-xs uppercase tracking-wider text-charcoal">
                <th className="px-4 py-3.5">Partnership</th>
                <th className="px-4 py-3.5">Fee (USD)</th>
                <th className="px-4 py-3.5">Places</th>
                <th className="px-4 py-3.5">Best for</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-charcoal/10">
              {filteredOptions.map((item) => (
                <tr key={item.name} className="transition hover:bg-surface/60">
                  <td className="px-4 py-3.5 font-semibold text-charcoal">{item.name}</td>
                  <td className="whitespace-nowrap px-4 py-3.5 font-heading font-bold" style={{ color: GREEN }}>
                    {item.feeUsd}
                  </td>
                  <td className="px-4 py-3.5 text-slate-grey">{item.places}</td>
                  <td className="px-4 py-3.5 text-slate-grey">{item.bestFor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Sector Chair vs Sector Partner comparison */}
        <div id="sector-roles" className="mt-16 scroll-mt-24">
          <SectionHeading
            eyebrow="Sector Leadership & Ecosystem Roles"
            accent={GREEN}
            title="Sector Chair vs. Sector Partner"
            intro="A Sector Chair leads its sector and chairs the deal selection panel. Sector Partners are specialist suppliers, logistics firms, and service providers that help businesses succeed—a logistics firm can even take a seat in each sector it serves."
          />

          <div className="mt-6 overflow-x-auto rounded-xl border border-charcoal/15 bg-white">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-charcoal/15 bg-charcoal text-white">
                  <th className="px-4 py-3.5 font-heading text-xs uppercase tracking-wider">Dimension</th>
                  <th className="px-4 py-3.5 font-heading text-xs uppercase tracking-wider" style={{ color: AMBER }}>
                    Sector Chair (USD 25,000)
                  </th>
                  <th className="px-4 py-3.5 font-heading text-xs uppercase tracking-wider text-white/90">
                    Sector Partner (USD 15,000)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-charcoal/10">
                {sectorComparison.map((row) => (
                  <tr key={row.dimension} className="align-top hover:bg-surface/50">
                    <td className="px-4 py-3.5 font-semibold text-charcoal">{row.dimension}</td>
                    <td className="px-4 py-3.5 text-charcoal/90">{row.chair}</td>
                    <td className="px-4 py-3.5 text-slate-grey">{row.partner}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-4 rounded-lg border-l-4 bg-surface px-4 py-3 text-xs leading-relaxed text-slate-grey" style={{ borderLeftColor: GREEN }}>
            <strong>Governance &amp; Independence:</strong> A partner that could do business with one of the businesses steps out of the panel&rsquo;s decision on it. There is no obligation for any partner to do any deal.
          </p>
        </div>
      </Section>

      {/* Funding Small Businesses Through Savings Groups */}
      <Section id="savings-groups" tone="surface">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Grassroots Capital & Enterprise"
              accent={GREEN}
              title="Funding Small Businesses Through Savings Groups"
              intro="IMPEX helps savings groups—chilimba circles and village banking groups—invest in small local businesses such as tuckshops, bakeries, and grain storage. Every business completes a six-week readiness programme before receiving any credit."
            />

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-charcoal/10 bg-white p-4">
                <div className="flex items-center gap-2 font-semibold text-charcoal">
                  <ShieldCheck className="h-4 w-4" style={{ color: GREEN }} />
                  <span>Ring-Fenced &amp; Audited</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-grey">
                  Group money always stays with the group. Onelife and IMPEX never hold or move it, and an independent audit firm checks the records.
                </p>
              </div>
              <div className="rounded-xl border border-charcoal/10 bg-white p-4">
                <div className="flex items-center gap-2 font-semibold text-charcoal">
                  <Layers className="h-4 w-4" style={{ color: GREEN }} />
                  <span>Unit Economics (25 Businesses)</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-grey">
                  One group of 25 businesses costs about <strong>ZMW 103,500</strong> (~<strong>ZMW 4,140</strong> per business). Planning estimates updated with real results.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative h-64 overflow-hidden rounded-2xl border border-charcoal/10 shadow-md">
              <Image
                src="/images/impex/savings-groups.jpg"
                alt="Community enterprise, local retail, and savings groups"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 text-white">
                <p className="text-xs uppercase tracking-wider text-white/75">Per Group of 25 Businesses</p>
                <p className="font-heading text-xl font-bold">ZMW 103,500 Total Co-Funding</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {savingsGroupModel.map((m) => (
            <div key={m.role} className="rounded-xl border border-charcoal/10 border-t-4 bg-white p-5" style={{ borderTopColor: GREEN }}>
              <div className="flex items-baseline justify-between">
                <h3 className="font-heading text-base font-bold">{m.role}</h3>
                <span className="rounded bg-surface px-2.5 py-0.5 font-heading text-xs font-bold" style={{ color: GREEN }}>
                  {m.share} · {m.perGroup}
                </span>
              </div>
              <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-slate-grey">What it does</p>
              <p className="mt-1 text-sm text-charcoal/85">{m.does}</p>
              <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-slate-grey">What it gains</p>
              <p className="mt-1 text-sm text-slate-grey">{m.gains}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* How to Join: 4-Step Process */}
      <Section id="how-to-join">
        <SectionHeading
          eyebrow="Onboarding"
          accent={GREEN}
          title="How to join"
          intro="Partners are named publicly only once their agreement is signed."
        />

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {joiningSteps.map((s) => (
            <div key={s.step} className="rounded-xl border border-charcoal/15 bg-white p-5">
              <div className="flex items-center justify-between">
                <span className="font-heading text-2xl font-bold" style={{ color: GREEN }}>
                  {s.step}
                </span>
                <CheckCircle2 className="h-4 w-4 text-charcoal/30" />
              </div>
              <h3 className="mt-3 font-heading text-base font-bold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-grey">{s.detail}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 rounded-xl border border-charcoal/10 bg-surface p-5 text-sm sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <Users className="mt-0.5 h-5 w-5 shrink-0" style={{ color: GREEN }} />
            <div>
              <p className="font-semibold text-charcoal">{impexContact.convenor}</p>
              <p className="text-slate-grey">
                {impexContact.address} ·{" "}
                <a href={`mailto:${impexContact.email}`} className="underline hover:text-onelife-red">
                  {impexContact.email}
                </a>{" "}
                · {impexContact.phone}
              </p>
            </div>
          </div>
          <a
            href="#partner"
            className="inline-flex shrink-0 items-center justify-center rounded-md bg-charcoal px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-charcoal/90"
          >
            Start Partner Enquiry
          </a>
        </div>
      </Section>
    </>
  );
}