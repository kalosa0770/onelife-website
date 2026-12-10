import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { AMBER } from "../data";

const platformLinks = [
  { label: "How It Works", href: "#how-impex-operates" },
  { label: "Six Focus Sectors", href: "#six-sectors" },
  { label: "Why Partner", href: "#why-partner" },
  { label: "Partnership Options", href: "#partnerships" },
];

const leadershipLinks = [
  { label: "Sector Chair & Partner", href: "#sector-leadership" },
  { label: "How to Join", href: "#how-to-join" },
  { label: "Partner Enquiry", href: "#partner-enquiry" },
  { label: "Register for IMPEX 2027", href: "#register" },
];

export function ImpexFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#080A10] text-white">
      {/* Subtle Top Amber & Deep Indigo Glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-35"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(circle at 12% 0%, rgba(217, 119, 6, 0.22), transparent 42%), radial-gradient(circle at 88% 100%, rgba(29, 78, 216, 0.2), transparent 45%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-14 sm:px-8 lg:px-12 lg:py-16">
        {/* Top Row: Brand Lockup + Contact Details + Navigation Columns */}
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand & Event Summary */}
          <div className="lg:col-span-5">
            <Link href="/events/impex" className="inline-flex items-center gap-3">
              <span
                className="inline-block h-7 w-1.5 rounded-full"
                style={{ backgroundColor: AMBER }}
                aria-hidden="true"
              />
              <div>
                <span className="block font-heading text-xl font-bold leading-none tracking-tight text-white">
                  IMPEX <span style={{ color: AMBER }}>2027</span>
                </span>
                <span className="mt-1 block font-heading text-[10px] font-semibold uppercase tracking-[0.22em] text-white/60">
                  By OneLife · Lusaka, Q4 2027
                </span>
              </div>
            </Link>

            {/* Convenor & General Contact */}
            <div className="mt-6 space-y-2.5 text-sm text-white/80">
              <p className="font-heading text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
                Convenor · Maria Masiri
              </p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <a
                  href="mailto:mariamasiri@onelife.co.zm"
                  className="inline-flex items-center gap-2 transition hover:text-white"
                >
                  <Mail className="h-4 w-4" style={{ color: AMBER }} />
                  <span>mariamasiri@onelife.co.zm</span>
                </a>
                <a
                  href="tel:+260961888009"
                  className="inline-flex items-center gap-2 transition hover:text-white"
                >
                  <Phone className="h-4 w-4" style={{ color: AMBER }} />
                  <span>+260 961 888 009</span>
                </a>
              </div>
              <p className="inline-flex items-center gap-2 text-white/70">
                <MapPin className="h-4 w-4" style={{ color: AMBER }} />
                <span>Lusaka, Zambia</span>
              </p>
            </div>
          </div>

          {/* Column 2: Platform */}
          <div className="lg:col-span-3">
            <h3
              className="font-heading text-xs font-semibold uppercase tracking-[0.2em]"
              style={{ color: AMBER }}
            >
              Platform
            </h3>
            <ul className="mt-4 space-y-3">
              {platformLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-white/75 transition hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Participation & OneLife */}
          <div className="lg:col-span-4">
            <h3
              className="font-heading text-xs font-semibold uppercase tracking-[0.2em]"
              style={{ color: AMBER }}
            >
              Participation
            </h3>
            <ul className="mt-4 space-y-3">
              {leadershipLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-white/75 transition hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Back-to-Top Bar */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-white/55 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} OneLife Communications &amp; Events
            Company. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href="mailto:info@onelife.co.zm"
              className="transition hover:text-white"
            >
              info@onelife.co.zm
            </a>
            <a
              href="#top"
              className="font-heading font-semibold uppercase tracking-[0.14em] text-white/75 transition hover:text-white"
            >
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}