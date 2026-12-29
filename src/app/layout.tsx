import type { Metadata, Viewport } from "next";
import { Anton, IBM_Plex_Sans_Arabic, Manrope } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/components/layout/StoreProvider";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-arabic",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://luxiano.store"
  ),
  title: {
    default: "LUXIANO — Own The Fit | Premium Streetwear & Denim",
    template: "%s | LUXIANO",
  },
  description:
    "LUXIANO — Premium Style. Unfiltered Attitude. Egyptian streetwear label built around bold silhouettes, urban culture, and distinctive brand identity.",
  openGraph: {
    title: "LUXIANO — Own The Fit",
    description:
      "Premium Style. Unfiltered Attitude. Not Just What You Wear. Who You Are.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#090909",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${manrope.variable} ${ibmPlexArabic.variable} dark`}
    >
      <body className="min-h-screen bg-[#090909] font-sans text-[#F0ECE5] antialiased">
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
