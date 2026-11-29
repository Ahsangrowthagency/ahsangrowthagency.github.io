import type { Metadata, Viewport } from "next";
import {
  DM_Sans,
  Instrument_Serif,
  JetBrains_Mono,
  Space_Grotesk,
} from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ahsan Growth Agency — Digital Growth & Creative Studio",
  description:
    "Independent digital marketing & growth studio in Lahore, Pakistan. YouTube, TikTok, Instagram & Facebook growth, custom Website Development, and executive CV writing. 24/7 direct WhatsApp support.",
  openGraph: {
    type: "website",
    title: "Ahsan Growth Agency — Digital Growth & Creative Studio",
    description:
      "Strategic social media growth, custom websites, and executive career documents. Direct 24/7 WhatsApp support.",
    url: "https://ahsangrowthagency.github.io/",
    images: [
      {
        url: "https://ahsangrowthagency.github.io/images/owner.jpg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
  },
  icons: {
    icon: "/images/logo.jpg",
    apple: "/images/logo.jpg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0b0b0d",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${spaceGrotesk.variable} ${instrumentSerif.variable} ${jetbrains.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
