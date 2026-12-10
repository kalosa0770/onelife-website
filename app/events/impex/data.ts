import { GREEN, AMBER } from "@/components/site/ui";

export { GREEN, AMBER };

export const OTI_URL = "https://mariamasiri.substack.com";
export const otiLink = (campaign: string) =>
  `${OTI_URL}?utm_source=impex-page&utm_medium=website&utm_campaign=${campaign}`;

export const impexContact = {
  convenor: "Maria Masiri, Founder & CEO / Convenor, IMPEX 2027",
  email: "mariamasiri@onelife.co.zm",
  generalEmail: "info@onelife.co.zm",
  phone: "+260 961 888 009",
  address: "Plot No. 401 Independence Avenue, Woodlands, Lusaka, Zambia",
  website: "https://www.onelife.co.zm",
};

export const heroSlides = [
  {
    src: "/images/impex/hero-deal-room.jpg",
    alt: "Executive deal-making and capital alignment in Lusaka",
    caption: "Q4 2027 · Lusaka, Zambia — Year-round pipeline to live deal room",
  },
  {
    src: "/images/impex/hero-corridors.jpg",
    alt: "Regional logistics, rail corridors, and industrial beneficiation across Southern Africa",
    caption: "Six Strategic Corridors — From raw extraction to regional value addition",
  },
  {
    src: "/images/impex/hero-enterprise.jpg",
    alt: "Manufacturers, SMEs, and institutional financiers connecting on trade",
    caption: "Find · Prepare · Connect · Follow Through",
  },
];

export const cyclePillars = [
  {
    step: "01",
    title: "Find",
    summary: "All year, we solicit and assess promising businesses and opportunities.",
    detail: "Continuous origination across Southern Africa rather than a one-off two-day conference.",
    image: "/images/impex/pillar-find.jpg",
  },
  {
    step: "02",
    title: "Prepare",
    summary: "We help them get ready to talk to investors and buyers.",
    detail: "Structuring, documentation, and readiness so founders arrive bankable—not just present.",
    image: "/images/impex/pillar-prepare.jpg",
  },
  {
    step: "03",
    title: "Connect",
    summary: "We introduce them to the people who can fund them or buy from them.",
    detail: "Targeted introductions throughout the year and at the Q4 2027 Lusaka gathering.",
    image: "/images/impex/pillar-connect.jpg",
  },
  {
    step: "04",
    title: "Follow Through",
    summary: "We stay with each deal until it is signed and delivered on.",
    detail: "Accountability beyond the room so transactions convert into real trade and delivery.",
    image: "/images/impex/pillar-follow-through.jpg",
  },
];

export const partnerBenefits = [
  {
    title: "All year, not one day",
    body: "Your partnership works for you every month, not just on the days of the event.",
  },
  {
    title: "Meet ready businesses first",
    body: "Partners see the businesses we have prepared before anyone else does.",
  },
  {
    title: "Find buyers, suppliers and clients",
    body: "We arrange meetings with the businesses that matter to you.",
  },
  {
    title: "Leverage your trade impact",
    body: "Your name is on our platforms, the event and our trade publications, viewed by millions across the continent and globe.",
  },
];

export interface PartnershipOption {
  name: string;
  feeUsd: string;
  places: string;
  bestFor: string;
  category: "Institutional & Finance" | "Sector & Editorial" | "Event & Exhibition";
}

export const partnershipOptions: PartnershipOption[] = [
  { name: "AfCFTA Founding Partner", feeUsd: "$75,000", places: "1", bestFor: "A continental institution or bank (subject to AfCFTA Secretariat approval)", category: "Institutional & Finance" },
  { name: "Continental Partner", feeUsd: "$50,000", places: "2", bestFor: "Pan-African companies and development finance institutions", category: "Institutional & Finance" },
  { name: "Trade Finance Partner", feeUsd: "$35,000", places: "2", bestFor: "Banks, Private Credit and trade-finance houses that wish to finance deals made at IMPEX", category: "Institutional & Finance" },
  { name: "Payment Partner", feeUsd: "$30,000", places: "2", bestFor: "Payments and fintech infrastructure providers", category: "Institutional & Finance" },
  { name: "Business Readiness Partner", feeUsd: "By agreement", places: "1", bestFor: "A professional services firm that helps businesses get investment-ready", category: "Institutional & Finance" },
  { name: "Sector Chair", feeUsd: "$25,000", places: "6 (one per sector)", bestFor: "The lead company in a sector", category: "Sector & Editorial" },
  { name: "Publication Partner", feeUsd: "$20,000", places: "3", bestFor: "Year-round association with OTI, Onelife's trade publication", category: "Sector & Editorial" },
  { name: "Sector Partner", feeUsd: "$15,000", places: "Up to 3 per sector", bestFor: "Specialist suppliers, logistics firms and service providers in a sector", category: "Sector & Editorial" },
  { name: "Women in Trade Sponsor", feeUsd: "$15,000", places: "1", bestFor: "Sponsor of the women-in-trade programme", category: "Event & Exhibition" },
  { name: "Gala Dinner Co-Sponsor", feeUsd: "$12,000", places: "2", bestFor: "Visibility and mentions at the IMPEX Gala", category: "Event & Exhibition" },
  { name: "Networking Cocktail Sponsor", feeUsd: "$6,000", places: "3", bestFor: "Visibility and mentions at networking events", category: "Event & Exhibition" },
  { name: "Speaker Sponsor", feeUsd: "$5,000", places: "6", bestFor: "A named session or speaker", category: "Event & Exhibition" },
  { name: "Exhibition stand, large (30 sqm)", feeUsd: "$4,000", places: "—", bestFor: "Major Exhibitors", category: "Event & Exhibition" },
  { name: "Exhibition stand, standard (9 sqm)", feeUsd: "$2,000", places: "—", bestFor: "Medium Exhibitors requiring a standard stand", category: "Event & Exhibition" },
];

export const sectorComparison = [
  {
    dimension: "Title",
    chair: '"Founding Sector Chair" (USD 25,000)',
    partner: '"Sector Partner", named by speciality/area of core expertise (e.g. Logistics) (USD 15,000)',
  },
  {
    dimension: "Role",
    chair: "Chairs the selection panel",
    partner: "Can put forward businesses; attends one panel meeting",
  },
  {
    dimension: "Business Access",
    chair: "First look at every business in the sector; a branded table at the investor meetings",
    partner: "Sees businesses after the Chair; priority meetings at IMPEX",
  },
  {
    dimension: "Visibility",
    chair: "A feature in OTI plus four quarterly articles co-written with us",
    partner: "Profiled in one quarterly article",
  },
  {
    dimension: "At IMPEX",
    chair: "8 passes; opens the sector session; a hosted Gala table; logo on sector materials",
    partner: "4 passes; a panel seat; a standard stand; logo on sector materials",
  },
  {
    dimension: "Reporting",
    chair: "Quarterly sector report and 90-day follow-up report",
    partner: "90-day follow-up report",
  },
  {
    dimension: "Renewal",
    chair: "First right to renew for IMPEX 2028",
    partner: "Priority to become Chair if the seat opens",
  },
  {
    dimension: "Payment",
    chair: "50% on signing, 50% by end of Q2 2027; up to 25% can be paid in kind",
    partner: "50% on signing, 50% by end of Q2 2027",
  },
];

export const savingsGroupModel = [
  {
    role: "Manufacturer partner",
    share: "50%",
    perGroup: "ZMW 51,750",
    does: "Supplies products through its distributors; helps teach the retail sessions",
    gains: "Shelf space, wider distribution, sales data and a local-business story, storefront signage",
  },
  {
    role: "Bank partner",
    share: "40%",
    perGroup: "ZMW 41,400",
    does: "Lends for stock and working capital",
    gains: "Trained borrowers backed by their group, and new accounts, store-front signage, POS machine presence",
  },
  {
    role: "Savings groups",
    share: "10%",
    perGroup: "ZMW 10,350",
    does: "Own the business and guarantee repayment",
    gains: "Their savings put to work in a business they own",
  },
];

export const joiningSteps = [
  { step: "01", title: "Choose your partnership", detail: "Select your partnership tier—and your sector if joining as a Sector Chair or Sector Partner." },
  { step: "02", title: "Sign a Letter of Intent", detail: "Execute a Letter of Intent with Onelife Communications & Events Company." },
  { step: "03", title: "Sign & pay first instalment", detail: "Sign the partnership agreement and settle the first instalment (USD or ZMW equivalent on invoice date)." },
  { step: "04", title: "Public announcement", detail: "Once signed, we announce the partnership across IMPEX and OTI." },
];

export const pipeline = ["Identify", "Screen", "Track", "Package", "Convene", "Follow Through"];

export const activities = [
  { title: "Corridor Conversations", body: "Curated bilateral and multilateral sessions between buyers, manufacturers, distributors, and financiers operating across IMPEX's six tracked corridors." },
  { title: "The Deal Room", body: "A managed, pre-qualified matchmaking environment where documented transaction intent is the entry requirement." },
  { title: "The SME Fundability Programme", body: "A pre-event structuring and readiness process that helps SME founders arrive bankable, not just present." },
];

export const facts = [
  ["Date", "Q4 2027 — dates announced to OTI subscribers first"],
  ["Location", "Lusaka, Zambia (Plot No. 401 Independence Avenue, Woodlands)"],
  ["Event type", "Year-round business platform & Q4 deal-making summit in Lusaka"],
  ["Positioning", "Where businesses meet the people who fund and buy from them"],
  ["Corridors / Sectors", "6 (Agro-processing & storage, Battery materials, Lobito Corridor, Mining supplies [Zambia], Lithium processing [Zimbabwe], Tobacco)"],
  ["Organiser", "OneLife Communications and Events Company Limited"],
];

export const corridors = [
  { name: "Battery Value Chain", geo: "Zambia · DRC · Zimbabwe", focus: "Copper-cobalt beneficiation, Musompo SEZ, the economics of not exporting raw.", status: "LIVE" },
  { name: "Lobito Corridor", geo: "Angola · DRC · Zambia", focus: "The rail-and-port route repositioning Central-Southern Africa's mineral exports.", status: "LIVE" },
  { name: "Zambia Mining Supply Chain", geo: "Zambia", focus: "Local content and supplier development around Zambia's mining sector.", status: "LIVE" },
  { name: "Zimbabwe Lithium Processing", geo: "Zimbabwe", focus: "Moving from ore export to processed lithium products.", status: "LIVE" },
  { name: "Agro-Processing & Storage", geo: "SADC-wide", focus: "Food security, smallholder cooperative financing, cold-chain and export readiness.", status: "LIVE" },
  { name: "Tobacco Value Chain", geo: "Malawi · Zimbabwe · Mozambique · Tanzania · Zambia", focus: "115,000+ growers, a US$1.2bn crop, and a five-year plan to localise financing and processing. Organising window closes before the 2027 marketing season.", status: "TIME-SENSITIVE" },
];

export const delegates = [
  "SME founders and mid-market operators with active cross-border trade intent",
  "Manufacturers seeking distribution corridors into SADC-COMESA markets",
  "Importers and exporters operating in the USD 100K–5M transaction range",
  "Investors and DFI representatives seeking verified deal flow",
  "Sector specialists across all six tracked corridors",
];

export const ledger = [
  { band: "Ground Floor", range: "Opportunities under USD 100K", state: "Opened, Issue 009" },
  { band: "Middle Market", range: "USD 100K to USD 5M", state: "Opened, Issue 010" },
  { band: "Anchor / Institutional", range: "USD 5M and above", state: "Opening in Issue 012" },
];

export const delegateBenefits = [
  "Priority Deal Room placement and corridor matching",
  "Access to the SME Fundability Programme",
  "Exclusive OTI intelligence briefings in the lead-up to the summit",
  "First notice of event dates and venue",
  "Recognition in all IMPEX 2027 materials as a Founding Delegate",
  "First right of refusal on IMPEX 2028 Founding Delegate status",
];

export const otiArticles = [
  { issue: "Issue 007", title: "Cross-Border Beneficiation Hub — the Tobacco Value Chain", href: `${OTI_URL}/archive` },
  { issue: "Issue 009", title: "The Ledger: the Ground Floor opens (under USD 100K)", href: `${OTI_URL}/archive` },
  { issue: "Issue 010", title: "The Ledger: the Middle Market opens (USD 100K – 5M)", href: `${OTI_URL}/archive` },
  { issue: "All issues", title: "Browse the full OTI archive", href: `${OTI_URL}/archive` },
];

export const mapNodes = [
  { label: "Battery Value Chain", x: 300, y: 40 },
  { label: "Lobito Corridor", x: 60, y: 130 },
  { label: "Zambia Mining Supply Chain", x: 100, y: 300 },
  { label: "Zimbabwe Lithium Processing", x: 500, y: 300 },
  { label: "Agro-Processing & Storage", x: 540, y: 130 },
  { label: "Tobacco Value Chain", x: 300, y: 340 },
];