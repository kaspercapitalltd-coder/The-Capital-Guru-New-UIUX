import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import dynamic from "next/dynamic";

const FloatingButtons = dynamic(() => import("@/components/FloatingButtons"));
const CouponModal = dynamic(() => import("@/components/CouponModal"));

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
  preload: true,
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-body",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  title: "The Capital Guru — India's #1 F&O Signal Platform",
  description:
    "Join 4,800+ elite traders getting high-accuracy NSE & BSE Futures & Options signals. Daily intraday & positional calls. Instant Telegram access. Join from ₹3,299/month.",
  openGraph: {
    title: "The Capital Guru — Stop Gambling. Start Trading.",
    description:
      "Institutional-grade NSE/BSE F&O signals delivered in real-time.",
    url: "https://thecapitalguru.net",
    images: [{ url: "https://i.ibb.co/DgsH7TsJ/OG-IMAGE.png" }],
  },
  icons: {
    icon: [
      {
        url: "https://i.ibb.co/zhp8dWP3/favicon-16x16.png",
        sizes: "16x16",
        type: "image/png",
      },
      {
        url: "https://i.ibb.co/sv9gScLH/favicon-32x32.png",
        sizes: "32x32",
        type: "image/png",
      },
    ],
    apple: "https://i.ibb.co/ym2PkPHV/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} scroll-smooth`}
    >
      <head>
        {/* DNS prefetch everything external */}
        <link rel="dns-prefetch" href="//fonts.googleapis.com" />
        <link rel="dns-prefetch" href="//fonts.gstatic.com" />
        <link rel="dns-prefetch" href="//i.ibb.co" />
        <link rel="dns-prefetch" href="//cosmofeed.com" />

        {/* Preconnect critical origins */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        {/* Load font CSS non-blocking */}
        <link
          rel="preload"
          as="style"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,400;1,600&family=Inter:wght@400;500;600;700;800&display=swap"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,400;1,600&family=Inter:wght@400;500;600;700;800&display=swap"
          media="print"
        />
        <noscript>
          <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;1,400;1,600&family=Inter:wght@400;500;600;700;800&display=swap" />
        </noscript>
      </head>
      <body
        className="bg-bg-primary text-text-primary antialiased flex flex-col min-h-screen relative"
        suppressHydrationWarning
      >
        <div className="fixed inset-0 z-[100] pointer-events-none opacity-[0.02] mix-blend-screen bg-[url('https://upload.wikimedia.org/wikipedia/commons/7/76/1k_Dissolve_Noise_Texture.png')]" />
        <ScrollProgress />
        <Navbar />
        <main className="flex-grow pt-[72px]">{children}</main>
        <Footer />
        <FloatingButtons />
        <CouponModal />
      </body>
    </html>
  );
}
