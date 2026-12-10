import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Short, shareable URLs for the event pages; also catches old SWS '26 links.
  async redirects() {
    return [
      { source: "/impex", destination: "/events/impex", permanent: true },
      { source: "/sws", destination: "/events/smart-woman-summit", permanent: true },
      { source: "/sws-2026", destination: "/events/smart-woman-summit", permanent: true },
      { source: "/smart-woman-summit", destination: "/events/smart-woman-summit", permanent: true },
      { source: "/platforms/impex", destination: "/events/impex", permanent: true },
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