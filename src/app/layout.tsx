import type { Metadata, Viewport } from "next";
import {
  Noto_Serif_Ethiopic,
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { weddingConfig } from "@/config/wedding";

const notoSerifEthiopic = Noto_Serif_Ethiopic({
  subsets: ["ethiopic"],
  weight: ["400", "600", "700"],
  variable: "--font-ethiopic",
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-editorial",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${weddingConfig.couple.englishTitle} — ${weddingConfig.couple.amharicTitle}`,
  description: `${weddingConfig.hero.subtitle} • ${weddingConfig.details.gregorianDate}`,
  openGraph: {
    title: `${weddingConfig.couple.englishTitle} — ${weddingConfig.couple.amharicTitle}`,
    description: `${weddingConfig.hero.subtitle} • ${weddingConfig.details.gregorianDate}`,
    images: [weddingConfig.hero.image],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF7F2" },
    { media: "(prefers-color-scheme: dark)", color: "#0C0B09" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${notoSerifEthiopic.variable} ${cormorantGaramond.variable} ${plusJakartaSans.variable}`}
    >
      <body className="min-h-screen antialiased selection:bg-[var(--accent-soft)]">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange={false}
        >
          {/* Global woven cotton / linen grain */}
          <div
            aria-hidden="true"
            className="linen-grain pointer-events-none fixed inset-0 z-40"
          />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
