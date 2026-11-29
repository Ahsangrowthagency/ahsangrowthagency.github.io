import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ahsan Growth Agency — Digital Growth & Creative Studio",
  description:
    "Independent digital marketing & growth agency in Lahore, Pakistan. YouTube, TikTok, Instagram & Facebook growth, custom Website Development, and executive CV writing. 24/7 direct WhatsApp support.",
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

const GOOGLE_FONTS_HREF =
  "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
      <html lang="en">
        <head>
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
          <link rel="stylesheet" href={GOOGLE_FONTS_HREF} />
        </head>
        <body>{children}</body>
      </html>
      );
}
