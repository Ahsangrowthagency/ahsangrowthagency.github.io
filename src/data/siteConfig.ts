export type PlatformKey = "yt" | "tt" | "ig2" | "fb" | "web" | "cvs";
export type ServiceCategory = "all" | "social" | "digital";

export interface ServiceDefinition {
  key: PlatformKey;
  name: string;
  category: Exclude<ServiceCategory, "all">;
  tagline: string;
  ctaLabel: string;
  items: string[];
}

export interface ReviewItem {
  n: string;
  s: number;
  v?: string;
  t: string;
  ts?: number;
}

export interface PaymentAccount {
  id: string;
  name: string;
  logo: string;
  logoAlt: string;
  accountTitle: string;
  numberLabel: string;
  number: string;
  qr: string;
  qrAlt: string;
  qrHint: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SITE_CONFIG = {
  brandName: "Ahsan Growth Agency",
  shortName: "Ahsan Growth",
  ownerName: "Syed Muhammad Ahsan",
  ownerRole: "Founder & Managing Director",
  location: "Lahore, Pakistan",
  phoneDisplay: "+92 320 9020775",
  phoneRaw: "03209020775",
  phoneHref: "tel:+923209020775",
  whatsappNumber: "923209020775",
  email: "ahsangrowthagency@gmail.com",
  facebookUrl: "https://www.facebook.com/share/18aiWBWDWH/",
  siteUrl: "https://ahsangrowthagency.github.io/",
  firebaseProject: "ahsan-growth-agency-93516",
  firebaseApiKey: "AIzaSyDdQMJaqKk7vY1iKNNOM2i1QKoLpsQdi3A",
} as const;

export const SERVICE_DEFINITIONS: ServiceDefinition[] = [
  {
    key: "yt",
    name: "YouTube",
    category: "social",
    tagline: "Accelerate channel authority, watch hours, and monetization readiness.",
    ctaLabel: "Order YouTube Growth",
    items: ["Watch Time", "Monetization", "YouTube Channel", "Subscribers", "Views"],
  },
  {
    key: "tt",
    name: "TikTok",
    category: "social",
    tagline: "Boost short-form reach, audience engagement, and creator eligibility.",
    ctaLabel: "Order TikTok Growth",
    items: ["Followers", "Likes", "Views", "Accounts", "Monetization Help"],
  },
  {
    key: "ig2",
    name: "Instagram",
    category: "social",
    tagline: "Build a standout visual brand with reel reach and managed growth.",
    ctaLabel: "Order Instagram Growth",
    items: ["Followers", "Likes", "Reel Views", "Accounts", "Growth Management"],
  },
  {
    key: "fb",
    name: "Facebook",
    category: "social",
    tagline: "Grow active business pages, video engagement, and page monetization.",
    ctaLabel: "Order Facebook Growth",
    items: ["Page Followers", "Page Likes", "Post Likes", "Video Views", "Monetization Help"],
  },
  {
    key: "web",
    name: "Website Development",
    category: "digital",
    tagline: "High-converting websites, online stores, and complete hosting setup.",
    ctaLabel: "Start a Web Project",
    items: [
      "Business Website",
      "Portfolio Website",
      "E-commerce Store",
      "Landing Page",
      "Website Redesign",
      "Domain & Hosting Setup",
      "Website Management & Maintenance",
    ],
  },
  {
    key: "cvs",
    name: "CV & Resume",
    category: "digital",
    tagline: "ATS-friendly resumes, Europass layouts, and compelling cover letters.",
    ctaLabel: "Order CV / Resume",
    items: ["Professional CV", "Cover Letter", "Europass Resume", "CV + Cover Letter Combo"],
  },
];

export const SERVICES: Record<PlatformKey, string[]> = SERVICE_DEFINITIONS.reduce(
  (acc, def) => {
    acc[def.key] = def.items;
    return acc;
  },
  {} as Record<PlatformKey, string[]>
);

export const PLATFORM_NAMES: Record<PlatformKey, string> = SERVICE_DEFINITIONS.reduce(
  (acc, def) => {
    acc[def.key] = def.name;
    return acc;
  },
  {} as Record<PlatformKey, string>
);

export const PLATFORM_NAME_TO_KEY: Record<string, PlatformKey> = SERVICE_DEFINITIONS.reduce(
  (acc, def) => {
    acc[def.name] = def.key;
    return acc;
  },
  {} as Record<string, PlatformKey>
);

export const FORM_LABELS: Record<string, [string, string, string, string]> = {
  web: [
    "Pages or Features Needed",
    "e.g., 5 pages, booking form, payment integration",
    "Business / Website Details",
    "Business name or reference website link",
  ],
  cvs: [
    "Number of Documents",
    "e.g., 1 CV + 1 Cover Letter",
    "Your Profession / Target Role",
    "e.g., Software Engineer, Accountant, Data Analyst",
  ],
};

export const PAYMENT_ACCOUNTS: PaymentAccount[] = [
  {
    id: "easypaisa",
    name: "Easypaisa",
    logo: "/images/easypaisa-logo.png",
    logoAlt: "Easypaisa",
    accountTitle: "Syed Muhammad Ahsan",
    numberLabel: "Mobile Account",
    number: "03209020775",
    qr: "/images/easypaisa-qr.png",
    qrAlt: "Easypaisa QR Code",
    qrHint: "Scan with the Easypaisa app to pay instantly",
  },
  {
    id: "sadapay",
    name: "SadaPay",
    logo: "/images/sadapay-logo.png",
    logoAlt: "SadaPay",
    accountTitle: "Syed Muhammad Ahsan",
    numberLabel: "Mobile Account",
    number: "03209020775",
    qr: "/images/sadapay-qr.png",
    qrAlt: "SadaPay Raast QR Code",
    qrHint: "Raast QR — scan with any bank or digital wallet app",
  },
  {
    id: "scb",
    name: "Standard Chartered Bank",
    logo: "/images/scb-logo.png",
    logoAlt: "Standard Chartered Bank",
    accountTitle: "Syed Muhammad Ahsan",
    numberLabel: "Account Number",
    number: "01032747301",
    qr: "/images/scb-qr.png",
    qrAlt: "Standard Chartered QR Code",
    qrHint: "Scan with your banking app to transfer directly",
  },
];

export const ORDER_STEPS = [
  {
    step: "01",
    title: "Select Your Service",
    description:
      "Choose your platform, desired service, and share your public link or project brief.",
  },
  {
    step: "02",
    title: "Confirm Pricing on WhatsApp",
    description:
      "Your structured order opens directly in WhatsApp so you get instant pricing and timeline confirmation.",
  },
  {
    step: "03",
    title: "Pay & Launch",
    description:
      "Complete payment via our verified accounts, share the receipt screenshot, and our team begins immediately.",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "How do I place an order?",
    answer:
      "Pick any service from the Services section or fill out the Order Form directly. Your order summary opens in WhatsApp where we confirm pricing, and once you share your payment screenshot, we begin work immediately.",
  },
  {
    question: "Which payment methods are accepted?",
    answer:
      "We accept Easypaisa, SadaPay (including Raast QR), and Standard Chartered Bank transfers under Syed Muhammad Ahsan. JazzCash is currently unavailable. Always send your payment screenshot on WhatsApp after transferring.",
  },
  {
    question: "When will my order start and how long does delivery take?",
    answer:
      "Orders begin right after your payment screenshot is verified. Exact delivery timelines depend on the service and quantity and are confirmed with you upfront on WhatsApp.",
  },
  {
    question: "Do you ever ask for my account password?",
    answer:
      "Never. We only require your public channel, profile link, or username. Please never share your password with anyone.",
  },
  {
    question: "How does pricing work?",
    answer:
      "Pricing varies based on the selected service, target platform, and quantity or project scope. Message us on WhatsApp with your requirements for an instant, transparent quote.",
  },
  {
    question: "What if I need support or have an issue with an order?",
    answer:
      "Reach out anytime via our 24/7 WhatsApp support with your order details and payment receipt. Our team reviews every request promptly to provide a clear resolution.",
  },
];

export const TRUST_POINTS: string[] = [
  "Zero-password policy — we only ever ask for your public link or username.",
  "24/7 direct WhatsApp and phone support directly with the founder's team.",
  "Verified payment accounts exclusively titled under Syed Muhammad Ahsan.",
  "Full order transparency with all confirmations documented in your WhatsApp chat.",
  "Based in Lahore, Pakistan with an active, verifiable Facebook business presence.",
];

export const TERMS_POINTS: string[] = [
  "Order execution begins once your payment confirmation screenshot is received on WhatsApp.",
  "We never request passwords or private credentials — please keep your account login private at all times.",
];

export const OWNER_SKILLS: string[] = [
  "Digital Marketing",
  "Meta Ads",
  "Business Promotion",
  "Social Media Growth",
  "Website Development",
  "CV & Resume Writing",
];

export const REVIEW_SERVICES: string[] = [
  "Watch Time",
  "Monetization",
  "Subscribers",
  "Followers",
  "Likes",
  "Views",
  "Website Development",
  "CV & Resume",
  "Other",
];

export const SEED_REVIEWS: ReviewItem[] = [
  {
    n: "Fazan",
    s: 5,
    v: "Watch Time",
    t: "Watch time liya tha bhai se, mera watch time complete ho gaya hai. Mai dil se dua deta hun, Allah in ko bohat kamyab kare.",
  },
  {
    n: "Muhammad Bilal",
    s: 5,
    t: "Highly recommend karta hun, bohat fast aur organic service hai in ki.",
  },
  {
    n: "Fiza Iqbal",
    s: 5,
    v: "Watch Time + Website",
    t: "Sir se maine watch time aur website both banwai thi, I'm very happy alhamdulillah. Meri earning start ho gayi hai. Thank you Ahsan Growth Agency aur unke owner ka. Highly recommend 💯",
  },
  {
    n: "Syed Haider Ali",
    s: 5,
    v: "Watch Time",
    t: "Ahsan sab ki team ne meri bohat help ki hai. Mere channel par watch time ho gaya hai. Honestly recommended 😊",
  },
  {
    n: "Aima Khan",
    s: 5,
    v: "Watch Time",
    t: "Maine inki watch time ki service use ki hai, bohat fast service hai, nice, really appreciate it. ❣️",
  },
  {
    n: "Khuram",
    s: 5,
    t: "Nice working, keep it up 💯",
  },
  {
    n: "Qaiser",
    s: 5,
    t: "Honestly working karte hain aur rates bohat munasib hain.",
  },
  {
    n: "Muhammad Ahmad",
    s: 5,
    v: "Watch Time",
    t: "Watch time wakai real krta h, ma earning kr raha. Honestly recommended 😊",
  },
  {
    n: "Usman",
    s: 5,
    t: "Acha kam krne wali agency hai, acha experience tha mera, thank you. ❣️💯",
  },
  {
    n: "Omar",
    s: 5,
    v: "Monetization",
    t: "Working team achi help krti h, mera channel b monetize ho gya h or earning alhamdulillah start ho gai h 💯",
  },
];

export function buildWhatsAppUrl(text: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function formatWhatsAppMessage(preset: "order" | "rates" | "hello" | "owner" | "screenshot"): string {
  switch (preset) {
    case "order":
      return "Hello Ahsan Growth Agency, I would like to place a new order.";
    case "rates":
      return "Hello Ahsan Growth Agency, I would like to inquire about your service rates.";
    case "owner":
      return "Hello Ahsan, I visited your website and would like to discuss a project directly.";
    case "screenshot":
      return "Hello Ahsan Growth Agency, I have completed my payment and am sharing the receipt screenshot.";
    case "hello":
    default:
      return "Hello Ahsan Growth Agency, I have a question about your services.";
  }
}
