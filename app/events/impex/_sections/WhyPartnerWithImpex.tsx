import { AMBER } from "../data";

interface PartnerReason {
  title: string;
  description: string;
}

const partnerReasons: PartnerReason[] = [
  {
    title: "All year, not one day.",
    description:
      "Your partnership works for you every month, not just on the days of the event.",
  },
  {
    title: "Meet ready businesses first.",
    description:
      "Partners see the businesses we have prepared before anyone else does.",
  },
  {
    title: "Find buyers, suppliers and clients.",
    description:
      "We arrange meetings with the businesses that matter to you.",
  },
  {
    title: "Leverage Your contribution to African trade growth.",
    description:
      "Your name is on our platforms, the event and our trade publications, which are viewed by millions across the continent and globe.",
  },
];

export function WhyPartnerWithImpex() {
  return (
    <section
      id="why-partner"
      className="border-y border-charcoal/10 bg-white text-charcoal"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Section Title */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <p
              className="font-heading text-xs font-semibold uppercase tracking-[0.22em]"
              style={{ color: AMBER }}
            >
              Partnerships
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold leading-tight tracking-tight text-charcoal sm:text-4xl">
              Why partner with IMPEX
            </h2>
          </div>

          {/* Right Column: 2x2 Partner Value Cards */}
          <ul className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
            {partnerReasons.map((reason) => (
              <li
                key={reason.title}
                className="flex flex-col justify-between rounded-xl border border-charcoal/15 bg-surface p-6 sm:p-7"
              >
                <div>
                  <span
                    className="mb-4 block h-1 w-8 rounded-full"
                    style={{ backgroundColor: AMBER }}
                    aria-hidden="true"
                  />
                  <h3 className="font-heading text-lg font-bold leading-snug text-charcoal sm:text-xl">
                    {reason.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-grey sm:text-base">
                    {reason.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}