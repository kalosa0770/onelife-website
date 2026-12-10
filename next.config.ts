import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Redirect /events/impex on the main domain to the impex subdomain
      {
        source: "/events/impex",
        has: [{ type: "host", value: "onelife.co.zm" }],
        destination: "https://impex.onelife.co.zm",
        permanent: false, // Use true (308) once you verify there are no loops
      },
      {
        source: "/events/impex/:slug*",
        has: [{ type: "host", value: "onelife.co.zm" }],
        destination: "https://impex.onelife.co.zm/:slug*",
        permanent: false,
      },
      // Short links on main domain can go straight to the subdomain or /events/impex
      {
        source: "/impex",
        has: [{ type: "host", value: "onelife.co.zm" }],
        destination: "https://impex.onelife.co.zm",
        permanent: false,
      },
      {
        source: "/platforms/impex",
        has: [{ type: "host", value: "onelife.co.zm" }],
        destination: "https://impex.onelife.co.zm",
        permanent: false,
      },

      // Keep other event & platform redirects intact
      { source: "/sws", destination: "/events/smart-woman-summit", permanent: true },
      { source: "/sws-2026", destination: "/events/smart-woman-summit", permanent: true },
      { source: "/smart-woman-summit", destination: "/events/smart-woman-summit", permanent: true },
      { source: "/platforms/smart-woman-summit", destination: "/events/smart-woman-summit", permanent: true },
      { source: "/platforms", destination: "/#platforms", permanent: true },
      { source: "/events/impex/corridors", destination: "/events/impex#corridors", permanent: true },
      { source: "/events/impex/ledger", destination: "/events/impex#ledger", permanent: true },
      { source: "/events/impex/oti", destination: "/events/impex#explore", permanent: true },
      { source: "/events/impex/register", destination: "/events/impex#register", permanent: true },
      { source: "/events/smart-woman-summit/financial-literacy", destination: "/events/smart-woman-summit#literacy", permanent: true },
      { source: "/events/smart-woman-summit/2027", destination: "/events/smart-woman-summit#event", permanent: true },
      { source: "/events/smart-woman-summit/register", destination: "/events/smart-woman-summit#register", permanent: true },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/",
        has: [{ type: "host", value: "impex.onelife.co.zm" }],
        destination: "/events/impex",
      },
      {
        source: "/:path((?!events/impex|_next|api|images|favicon.ico).*)",
        has: [{ type: "host", value: "impex.onelife.co.zm" }],
        destination: "/events/impex/:path*",
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;