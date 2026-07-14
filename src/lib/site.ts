export const site = {
  name: "NNC Plumbing LLC",
  shortName: "NNC Plumbing",
  phone: "(726) 209-7218",
  phoneHref: "tel:+17262097218",
  email: "nncplumbingllc@nncplumbingllc.com",
  address: "San Antonio, TX",
  mapsHref: "https://maps.google.com/?q=San+Antonio,+TX",
  hours: "Call or text anytime to schedule",
  tagline: "Proudly serving San Antonio, TX & surrounding areas.",
  serving: "New construction plumbing, water line installs & repairs across San Antonio",
  city: "San Antonio",
  region: "South Texas",
  license: "",

  // ── Logo ──────────────────────────────────────────────────────────────
  logo: {
    mode: "image" as "image" | "wordmark",
    tagline: "Proudly Serving San Antonio, TX",
  },

  // ── Header strip ─────────────────────────────────────────────────────
  headerTag: "San Antonio's new construction & repair plumbers",

  // ── Footer ────────────────────────────────────────────────────────────
  footerBlurb:
    "NNC Plumbing LLC handles new construction plumbing, water line installation, trenching and repairs for homes and builders across San Antonio and the surrounding areas.",
  footerVisitLine: "Call or text anytime for a free quote",
  footerAreaSuffix: "and surrounding South Texas communities.",

  // ── CTA band ──────────────────────────────────────────────────────────
  ctaHeading: "Building or repairing?",
  ctaHeadingAccent: "Let's talk plumbing.",
  ctaSub:
    "New construction rough-in, water line installs or a repair that needs fixing right — call or text for a free quote.",

  // ── ChatBot ───────────────────────────────────────────────────────────
  chatbot: {
    icon: "wrench" as "droplets" | "paintroller" | "wrench" | "flame",
    greeting: "Hey there! 👋 Welcome to NNC Plumbing LLC. What can we help you with?",
    quick: [
      { key: "quote", label: "🔧 Free quote" },
      { key: "newconstruction", label: "🏗️ New construction" },
      { key: "repair", label: "🚰 Repair" },
      { key: "visit", label: "📍 Service area & hours" },
      { key: "human", label: "💬 Talk to a person" },
    ],
    topicMap: {
      quote: "Free quote",
      newconstruction: "New construction",
      repair: "Repair",
      human: "General question",
    } as Record<string, string>,
    detailPrompt: "Got it. Briefly, what's the job — new construction rough-in, a water line, or a repair?",
  },

  // ── Page <title>/<meta description> ─────────────────────────────────
  pageMeta: {
    home: {
      title: "NNC Plumbing LLC | New Construction & Repair Plumbing in San Antonio, TX",
      description:
        "NNC Plumbing LLC handles new construction plumbing, water line installation, trenching and repairs across San Antonio, TX. Call or text (726) 209-7218 for a free quote.",
      keywords: [
        "plumber San Antonio TX",
        "new construction plumbing San Antonio",
        "water line installation San Antonio",
        "plumbing repair San Antonio TX",
        "trenching contractor San Antonio",
        "residential plumber San Antonio",
        "commercial plumbing San Antonio TX",
        "plumbing rough-in San Antonio",
      ],
    },
    services: {
      title: "Services | NNC Plumbing LLC — San Antonio, TX",
      description:
        "New construction rough-in, water line installation, trenching and plumbing repairs in San Antonio, TX. Call or text (726) 209-7218 for a free quote.",
    },
    about: {
      title: "About | NNC Plumbing LLC — San Antonio, TX",
      description:
        "NNC Plumbing LLC proudly serves San Antonio, TX and surrounding areas — new construction plumbing, water line installs and repairs done right.",
    },
    contact: {
      title: "Contact | NNC Plumbing LLC — San Antonio, TX",
      description:
        "Call or text (726) 209-7218 for a free plumbing quote in San Antonio, TX and surrounding areas.",
    },
    gallery: {
      title: "Gallery | NNC Plumbing LLC — San Antonio, TX",
      description:
        "A look at recent new construction, trenching, water line and rough-in plumbing jobs completed by NNC Plumbing LLC in San Antonio, TX.",
    },
  },
};

// Google Maps embed src, derived from the address so it's never hand-typed wrong
export function mapEmbedSrc(address: string = site.address) {
  return `https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`;
}
export function mapTitle(name: string = site.name, address: string = site.address) {
  return `${name} — ${address}`;
}

export const nav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const socials = [
  { label: "Facebook", href: "#", icon: "facebook" }, // placeholder — confirm real page
  { label: "Google", href: "https://maps.google.com/?q=San+Antonio,+TX", icon: "google" },
  { label: "Instagram", href: "#", icon: "youtube" }, // placeholder — confirm real page
];

// Contact form service dropdown
export const contactServices = [
  "New Construction Plumbing",
  "Water Line Installation",
  "Trenching & Excavation",
  "Repair & Service",
  "Commercial Plumbing",
  "Something Else",
];
export const contactFormButtonLabel = "Get a Free Quote";

// Icon strip directly under the hero
export const serviceStrip = [
  { label: "New Construction", icon: "wrench" },
  { label: "Water Line Installs", icon: "droplets" },
  { label: "Trenching & Excavation", icon: "gauge" },
  { label: "Repairs & Service", icon: "showerhead" },
];

// "Tired of…" pain points
export const painPoints = [
  "Plumbers who don't understand new construction timelines",
  "A quote that changes once the trench is already dug",
  "Builders left waiting on a rough-in inspection",
  "A water line leak nobody can find",
  "Subcontractors who don't show up on schedule",
  "Repair work that doesn't hold up",
];

// 2×2 value grid
export const valueProps = [
  {
    icon: "wrench",
    title: "New Construction Experience",
    desc: "Rough-in, trenching and water line installs done on the builder's schedule, to code, every time.",
  },
  {
    icon: "handshake",
    title: "Upfront Pricing, No Surprises",
    desc: "One clear quote before we start digging. You'll never get a bigger number once the trench is open.",
  },
  {
    icon: "store",
    title: "Repairs Done Right",
    desc: "Leaks, water lines and everyday plumbing repairs — diagnosed and fixed the first time.",
  },
  {
    icon: "warehouse",
    title: "Local & Reliable",
    desc: "San Antonio based, showing up on schedule for builders and homeowners alike.",
  },
];

// "Here's what you can expect"
export const expectBullets = [
  "New construction rough-in done to code and on schedule",
  "Upfront pricing before any trench gets dug",
  "Water line installation and repair",
  "Reliable scheduling builders can count on",
  "Residential and commercial work, done right",
];

// Trust strip
export const trustBadges = [
  "Reliable & On Schedule",
  "Upfront Pricing",
  "New Construction Ready",
  "Residential & Commercial",
  "Water Line Specialists",
  "Local San Antonio Crew",
];

// What We Do (image cards)
export const services = [
  {
    title: "New Construction Plumbing",
    desc: "Full rough-in plumbing for new builds — done to code and on the builder's schedule, from foundation to finish.",
    img: "/images/new-construction-rough-in.jpg",
  },
  {
    title: "Water Line Installation",
    desc: "New water line runs installed and connected cleanly, from the meter to the home.",
    img: "/images/water-line-install.jpg",
  },
  {
    title: "Trenching & Excavation",
    desc: "Professional trenching for water lines, sewer lines and utility runs — done safely and to spec.",
    img: "/images/trenching-excavator.jpg",
  },
  {
    title: "Interior Rough-In",
    desc: "Supply and drain lines framed and roughed in before drywall — inspected and ready for the next phase.",
    img: "/images/interior-rough-in.jpg",
  },
  {
    title: "Repair & Service",
    desc: "Leaks, slow drains and everyday plumbing repairs — diagnosed and fixed with a clear price upfront.",
    img: "/images/water-line-install.jpg",
  },
  {
    title: "Commercial Plumbing",
    desc: "New construction and repair plumbing for commercial builds, scheduled to keep your project on track.",
    img: "/images/trenching-excavator.jpg",
  },
];

export const reasons = [
  {
    title: "Built for New Construction",
    desc: "Rough-in, trenching and water line work done on the builder's timeline, to code.",
  },
  {
    title: "Upfront Pricing on Every Job",
    desc: "You'll know the price before the trench is dug. No surprise numbers once work begins.",
  },
  {
    title: "Repairs Done Right the First Time",
    desc: "Leaks and everyday plumbing issues diagnosed and fixed properly, not just patched.",
  },
  {
    title: "Local San Antonio Crew",
    desc: "Based in San Antonio, showing up reliably for builders and homeowners alike.",
  },
];

export const steps = [
  {
    title: "Call or Text",
    desc: "Tell us about the job — new construction, a water line, or a repair. Photos or plans help.",
  },
  {
    title: "We Scope the Work",
    desc: "We walk the site or review the plans and give you a clear, upfront quote.",
  },
  {
    title: "Scheduled & Confirmed",
    desc: "We work around your timeline — critical for builders who can't afford delays.",
  },
  {
    title: "The Work Gets Done",
    desc: "Trenching, rough-in, water line installs or repairs — done to code and done right.",
  },
  {
    title: "Inspected & Ready",
    desc: "Work ready for inspection or handed back to you, clean and done properly.",
  },
];

// placeholders — swap for real reviews before launch
export const testimonials = [
  {
    name: "San Antonio Builder",
    area: "San Antonio, TX",
    text: "NNC has been reliable on every new construction job we've used them for — rough-in done to code, on schedule, no delays holding up our inspections.",
  },
  {
    name: "San Antonio Homeowner",
    area: "San Antonio, TX",
    text: "Had a water line leak nobody else could find. NNC traced it, trenched it, and had it fixed the same week with a fair price.",
  },
  {
    name: "New Braunfels Homeowner",
    area: "New Braunfels, TX",
    text: "Straightforward quote, showed up when they said they would, and the work passed inspection on the first try.",
  },
];

export const areas = [
  "San Antonio",
  "New Braunfels",
  "Schertz",
  "Cibolo",
  "Universal City",
  "Converse",
  "Live Oak",
  "Selma",
];

export const faqs = [
  {
    q: "Do you work with builders on new construction?",
    a: "Yes — new construction rough-in, trenching and water line installation done to code and on the builder's schedule.",
  },
  {
    q: "Do you give a price before starting the work?",
    a: "Always. You'll get a clear, upfront quote before any trenching or work begins — no surprise numbers once it's underway.",
  },
  {
    q: "Can you install a new water line to my home?",
    a: "Yes — from the meter to the home, water line installation is one of our core services.",
  },
  {
    q: "Do you handle plumbing repairs, or just new construction?",
    a: "Both. Leaks, slow drains and everyday plumbing repairs, alongside new construction and water line work.",
  },
  {
    q: "What areas do you serve?",
    a: "San Antonio and the surrounding areas — New Braunfels, Schertz, Cibolo and more. Call to confirm your area.",
  },
  {
    q: "Do you do trenching for sewer and utility lines too?",
    a: "Yes — trenching for water lines, sewer lines and utility runs, done safely and to spec.",
  },
  {
    q: "Is your rough-in work ready for inspection?",
    a: "Yes — all rough-in plumbing is done to code and ready for inspection before drywall goes up.",
  },
  {
    q: "Do you work on commercial projects?",
    a: "We do — new construction and repair plumbing for commercial builds, scheduled to keep your project on track.",
  },
];

export const gallery = [
  { img: "/images/new-construction-rough-in.jpg", title: "New construction lot, rough plumbing" },
  { img: "/images/trenching-excavator.jpg", title: "Trenching for a new water line" },
  { img: "/images/water-line-install.jpg", title: "Water line installation" },
  { img: "/images/interior-rough-in.jpg", title: "Interior supply & drain rough-in" },
];
