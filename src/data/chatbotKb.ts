import { PlatformKey } from "./siteConfig";

export interface ChatIntent {
  id: string;
  patterns: RegExp[];
  weight: number;
  reply: string;
  quickReplies?: string[];
  showWhatsApp?: boolean;
  whatsAppMessage?: string;
}

export const DEFAULT_QUICK_REPLIES = [
  "Place an Order",
  "Pricing & Rates",
  "YouTube",
  "TikTok",
  "Instagram",
  "Facebook",
  "Website Development",
  "CV & Resume",
  "Payment Methods",
  "Contact Info",
];

export const PLATFORM_QUICK = [
  "YouTube",
  "TikTok",
  "Instagram",
  "Facebook",
  "Website Development",
  "CV & Resume",
];

export const FOLLOWUP_QUICK = [
  "Place an Order",
  "Pricing & Rates",
  "Payment Methods",
  "Delivery Time",
  "Contact Info",
];

export const CHAT_PLATFORM_MAP: Record<string, PlatformKey> = {
  youtube: "yt",
  tiktok: "tt",
  "tik tok": "tt",
  instagram: "ig2",
  insta: "ig2",
  facebook: "fb",
  fb: "fb",
  website: "web",
  web: "web",
  cv: "cvs",
  resume: "cvs",
  "cover letter": "cvs",
  europass: "cvs",
};

export const PLATFORM_INTENT_IDS = new Set([
  "youtube",
  "tiktok",
  "instagram",
  "facebook",
  "website",
  "cv",
]);

const PAYMENT_TEXT =
  "Easypaisa: 03209020775\nSadaPay: 03209020775\nStandard Chartered Bank: 01032747301\nAccount Title: Syed Muhammad Ahsan";

export const CHAT_KNOWLEDGE_BASE: ChatIntent[] = [
  {
    id: "greet",
    patterns: [/^(hi+|hello|hey|salam|assalam\w*|aoa|slam|aslam\w*)\b/, /^(good )?(morning|evening|afternoon)/, /سلام/],
    weight: 1,
    reply:
      "Hello! Welcome to Ahsan Growth Agency. I can help you explore our social media growth, website development, and CV/resume services, or guide you through placing an order.",
    quickReplies: DEFAULT_QUICK_REPLIES,
  },
  {
    id: "thanks",
    patterns: [/shukri?ya|shukria|thanks?|thank you|jazak\w*|mehrbani|meherbani|\bty\b|شکریہ/],
    weight: 1,
    reply: "You're very welcome! Let me know if there's anything else I can help you with.",
    quickReplies: DEFAULT_QUICK_REPLIES,
  },
  {
    id: "ok",
    patterns: [/^(ok|okay|acha|accha|theek hai|thik hai|ji|jee|haan|han|hmm|g|great|cool|got it)$/],
    weight: 1,
    reply: "Sounds good! Feel free to ask anything else or tap a topic below.",
    quickReplies: DEFAULT_QUICK_REPLIES,
  },
  {
    id: "bot",
    patterns: [/\b(bot|robot|ai|chatgpt|insan|human|real person)\b/, /kon ho|kaun ho|who are you|what are you/],
    weight: 1,
    reply:
      "I'm the Ahsan Growth Agency virtual assistant. I can answer questions about our services, pricing process, payments, and help build your order. For custom requests, you can message Ahsan directly on WhatsApp.",
    showWhatsApp: true,
  },
  {
    id: "owner",
    patterns: [/\b(owner|malik|founder|ahsan bhai|ahsan sir|who is)\b/, /\bahsan\b/],
    weight: 1,
    reply:
      "Ahsan Growth Agency is founded and managed by Syed Muhammad Ahsan in Lahore, Pakistan. He oversees Digital Marketing, Meta Ads, Social Media Growth, Website Development, and CV/Resume services.",
    quickReplies: ["Contact Info", "Place an Order", "Pricing & Rates"],
  },
  {
    id: "services",
    patterns: [/\b(services?|kya kya|kaam kya|what do you|offer)\b/, /kon si services|konsi services|kaun si services/, /سروسز|خدمات/],
    weight: 1,
    reply:
      "Our 6 core services include:\n• YouTube: Watch Time, Monetization, Channel Setup, Subscribers, Views\n• TikTok: Followers, Likes, Views, Accounts, Monetization Help\n• Instagram: Followers, Likes, Reel Views, Accounts, Growth Management\n• Facebook: Page Followers, Page Likes, Post Likes, Video Views, Monetization Help\n• Website Development\n• CV & Resume Writing\n\nWhich service would you like to explore?",
    quickReplies: PLATFORM_QUICK,
  },
  {
    id: "price",
    patterns: [
      /price|pricing|prices|rate|rates|charges?|cost|fees?|qeemat|qimat|sasta|munasib|discount|package|offer|quote/,
      /kitne (ka|ki|ke|paise|paisay|rupay|rupee|mein|me)\b/,
      /kitna (charge|kharcha|paisa|paise)/,
      /how much/,
      /قیمت|ریٹ|پیکج/,
    ],
    weight: 2,
    reply:
      "Rates depend on the platform, service type, and quantity or project scope. Share your requirements with us on WhatsApp and our team will send you an immediate quote.",
    showWhatsApp: true,
    whatsAppMessage: "Hello Ahsan Growth Agency, I would like to know your latest service rates.",
    quickReplies: ["Place an Order", "Payment Methods", "Delivery Time"],
  },
  {
    id: "order",
    patterns: [/kaise order|order kaise|how to order|how can i order|process|start a project/, /آرڈر/],
    weight: 2,
    reply:
      "How ordering works:\n1. Pick a service or type 'Place an Order' right here.\n2. Send your pre-filled order details to our WhatsApp.\n3. Confirm pricing and complete payment via our verified accounts.\n4. Share the receipt screenshot on WhatsApp to launch your order.",
    quickReplies: ["Place an Order", "Payment Methods", "Pricing & Rates"],
  },
  {
    id: "screenshot",
    patterns: [/screenshot|proof|receipt|slip|payment (kar|ho) (di|gai|gayi)|\bpaid\b|sent payment/],
    weight: 3,
    reply:
      "Please send your payment screenshot directly on WhatsApp using the button below — your order starts as soon as the receipt is verified.",
    showWhatsApp: true,
    whatsAppMessage: "Hello Ahsan Growth Agency, I have completed my payment and am sharing the receipt screenshot.",
    quickReplies: ["Payment Methods", "Contact Info"],
  },
  {
    id: "payment",
    patterns: [
      /\bpay\w*|easy ?paisa|sada ?pay|\bbank\b|standard chartered|\bscb\b|\baccount (number|no|details|title)\b|\biban\b|jazz\w*|raast|\bqr\b|transfer/,
      /پیمنٹ|ادائیگی|ایزی پیسہ/,
    ],
    weight: 2,
    reply:
      "You can pay using any of our verified accounts:\n" +
      PAYMENT_TEXT +
      "\n\nNote: JazzCash is currently unavailable. Scannable QR codes are also available in the Payment section. Please share your receipt screenshot on WhatsApp after paying.",
    quickReplies: ["Place an Order", "Contact Info"],
  },
  {
    id: "safety",
    patterns: [/password|login|\bsafe\b|safety|secure|hack\w*|\bban\b|banned|suspend\w*|copyright|strike|\brisk\b/],
    weight: 2,
    reply:
      "We never ask for your password or private login access. We only need your public link or username. If you have specific questions about account safety or platform guidelines, feel free to ask Ahsan on WhatsApp before ordering.",
    showWhatsApp: true,
  },
  {
    id: "quality",
    patterns: [/organic|real followers|real subscribers|real views|real likes|bot followers|active followers|quality|\bdrop\b/],
    weight: 3,
    reply:
      "Delivery quality and methods depend on the exact package you select. Chat with us on WhatsApp before ordering and we'll walk you through the best option for your goals.",
    showWhatsApp: true,
  },
  {
    id: "trust",
    patterns: [/fake|fraud|scam|\breal\b|trusted|\btrust\b|bharosa|genuine|legit|reviews?|feedback/],
    weight: 2,
    reply:
      "We operate transparently from Lahore, Pakistan under founder Syed Muhammad Ahsan, offer 24/7 phone & WhatsApp support, maintain verified public reviews, and never ask for account passwords.",
    quickReplies: ["Contact Info", "Payment Methods", "Place an Order"],
  },
  {
    id: "earning",
    patterns: [/earning|kamai|adsense|\b4000\b|monetization/],
    weight: 2,
    reply:
      "We offer dedicated Monetization Help for YouTube, TikTok, and Facebook. Message us on WhatsApp with your channel or page link for personalized guidance.",
    showWhatsApp: true,
    whatsAppMessage: "Hello Ahsan Growth Agency, I would like to inquire about monetization services.",
  },
  {
    id: "delivery",
    patterns: [
      /deliver\w*|kitne din|kab tak|kitna time|how long|\bdays?\b|\bhours?\b|speed|fast|timeline|turnaround/,
    ],
    weight: 2,
    reply:
      "Delivery timelines depend on your chosen service and quantity. We provide an exact turnaround estimate on WhatsApp before you confirm your order.",
    showWhatsApp: true,
    whatsAppMessage: "Hello Ahsan Growth Agency, could you let me know the delivery timeline for my order?",
    quickReplies: ["Place an Order", "Pricing & Rates", "Payment Methods"],
  },
  {
    id: "problem",
    patterns: [/refund|return|guarantee|warranty|complain\w*|masla|problem|issue|not received|delay|late|replace/],
    weight: 2,
    reply:
      "If you have any concern regarding an order, please message us on WhatsApp with your order details and payment receipt. Our team will review it right away and assist you.",
    showWhatsApp: true,
    whatsAppMessage: "Hello Ahsan Growth Agency, I need support regarding an order.",
  },
  {
    id: "fbpage",
    patterns: [/(facebook|fb) page|page link|facebook link/],
    weight: 4,
    reply:
      "You can visit our official Facebook page from the Founder or Contact section.\nWhatsApp / Phone: +92 320 9020775\nEmail: ahsangrowthagency@gmail.com",
    quickReplies: ["Contact Info", "Place an Order"],
  },
  {
    id: "contact",
    patterns: [/contact|number|phone|\bcall\b|email|e mail|\bmail\b|whatsapp|\bwa\b|address|location|lahore|office|rabta|رابطہ|نمبر/],
    weight: 2,
    reply:
      "WhatsApp / Call: +92 320 9020775\nEmail: ahsangrowthagency@gmail.com\nLocation: Lahore, Pakistan\nAvailability: 24/7, all days.",
    showWhatsApp: true,
    whatsAppMessage: "Hello Ahsan Growth Agency, I would like to get in touch.",
    quickReplies: ["Place an Order", "Payment Methods", "Pricing & Rates"],
  },
  {
    id: "timing",
    patterns: [/timing|available|hours|open|closed|\b24\b|24 ?7|sunday|holiday|weekend/],
    weight: 2,
    reply: "We are available 24/7 — every day of the week via WhatsApp and phone.",
    quickReplies: FOLLOWUP_QUICK,
  },
  {
    id: "marketing",
    patterns: [/meta ads?|facebook ads?|\bads?\b|advertis\w*|promotion|promote|marketing|boost|business grow/],
    weight: 2,
    reply:
      "We also offer Digital Marketing, Meta Ads management, and Business Promotion campaigns. Share your business goals with us on WhatsApp to get started.",
    showWhatsApp: true,
    whatsAppMessage: "Hello Ahsan Growth Agency, I'm interested in Meta Ads and Business Promotion.",
  },
  {
    id: "quantity",
    patterns: [/minimum|quantity|bulk|sample|trial|\bmin\b/],
    weight: 1.5,
    reply:
      "Minimum quantities vary by service. Tell us the service and target amount in the Order Form or on WhatsApp and we'll recommend the best package.",
    showWhatsApp: true,
  },
  {
    id: "youtube",
    patterns: [/youtube|\byt\b|you tube/, /watch ?time|watchtime|monetiz\w*|subscribers?|\bsubs?\b|\bchannel\b/],
    weight: 2,
    reply:
      "YouTube Services: Watch Time, Monetization, YouTube Channel Setup, Subscribers, and Views.\nTap 'Place an Order' below to get started.",
    quickReplies: FOLLOWUP_QUICK,
  },
  {
    id: "tiktok",
    patterns: [/tik ?tok|\btt\b/],
    weight: 2,
    reply:
      "TikTok Services: Followers, Likes, Views, Accounts, and Monetization Help.\nTap 'Place an Order' below to get started.",
    quickReplies: FOLLOWUP_QUICK,
  },
  {
    id: "instagram",
    patterns: [/insta\w*|\big\b|reels?/],
    weight: 2,
    reply:
      "Instagram Services: Followers, Likes, Reel Views, Accounts, and Growth Management.\nTap 'Place an Order' below to get started.",
    quickReplies: FOLLOWUP_QUICK,
  },
  {
    id: "facebook",
    patterns: [/facebook|\bfb\b|face book/],
    weight: 2,
    reply:
      "Facebook Services: Page Followers, Page Likes, Post Likes, Video Views, and Monetization Help.\nTap 'Place an Order' below to get started.",
    quickReplies: FOLLOWUP_QUICK,
  },
  {
    id: "website",
    patterns: [/website|web site|\bweb\b|developer|development|e ?commerce|online store|landing page|domain|hosting|portfolio|\bsite\b/],
    weight: 2,
    reply:
      "Website Development: Business Websites, Portfolios, E-commerce Stores, Landing Pages, Redesigns, Domain & Hosting Setup, and Maintenance.\nTap 'Place an Order' and share your project scope.",
    quickReplies: FOLLOWUP_QUICK,
  },
  {
    id: "cv",
    patterns: [/\bcv\b|resume|cover letter|europass|curriculum/],
    weight: 2,
    reply:
      "CV & Resume Services: Professional CV, Cover Letter, Europass Resume, and CV + Cover Letter Combo.\nTap 'Place an Order' and share your profession or target role.",
    quickReplies: FOLLOWUP_QUICK,
  },
  {
    id: "generic",
    patterns: [/followers?|likes?|\bviews?\b|\baccounts?\b/],
    weight: 1,
    reply:
      "We offer Followers, Likes, and Views across YouTube, TikTok, Instagram, and Facebook. Which platform are you looking to grow?",
    quickReplies: PLATFORM_QUICK,
  },
];

export function normalizeQuery(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\u0600-\u06ff\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function getChatbotAnswer(query: string): {
  reply: string;
  quickReplies: string[];
  showWhatsApp?: boolean;
  whatsAppMessage?: string;
} {
  const clean = normalizeQuery(query);
  const scores: Record<string, number> = {};
  let best: ChatIntent | null = null;
  let bestScore = 0;

  for (const item of CHAT_KNOWLEDGE_BASE) {
    let hits = 0;
    for (const re of item.patterns) {
      if (re.test(clean)) hits++;
    }
    const score = hits * item.weight;
    scores[item.id] = score;
    if (score > bestScore) {
      bestScore = score;
      best = item;
    }
  }

  if (!best) {
    return {
      reply:
        "I don't have the complete answer to that question right now. Choose a topic below or send your question directly to Ahsan on WhatsApp for a fast reply.",
      quickReplies: DEFAULT_QUICK_REPLIES,
      showWhatsApp: true,
    };
  }

  let reply = best.reply;
  if (PLATFORM_INTENT_IDS.has(best.id) && scores.price > 0) {
    reply += "\n\nRates vary by service and quantity — message us on WhatsApp for an instant quote.";
  }

  return {
    reply,
    quickReplies: best.quickReplies || FOLLOWUP_QUICK,
    showWhatsApp: best.showWhatsApp,
    whatsAppMessage: best.whatsAppMessage,
  };
}
