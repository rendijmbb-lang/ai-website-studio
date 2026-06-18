import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const siteUrl = "https://ai-website-studio.example.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "AI Website Design Academy — Master AI & 3D Web Design",
    template: "%s | AI Website Design Academy",
  },
  description:
    "Learn how to create stunning AI-generated websites with realistic 3D visuals and sell your services online. Master AI website design and build premium 3D websites.",
  keywords: [
    "AI website design",
    "3D websites",
    "AI web design course",
    "Framer development",
    "prompt engineering",
    "landing page design",
    "web design academy",
  ],
  authors: [{ name: "AI Website Design Academy" }],
  creator: "AI Website Design Academy",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: "AI Website Design Academy — Master AI & 3D Web Design",
    description:
      "Learn to create stunning AI-generated websites with realistic 3D visuals and sell your services online.",
    siteName: "AI Website Design Academy",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Website Design Academy",
    description:
      "Master AI website design and build premium 3D websites that sell.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#05060f",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
