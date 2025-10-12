import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Liquid Glass Tech Journal",
    template: "%s · Liquid Glass Tech Journal",
  },
  description:
    "A liquid glass inspired, animation-rich hub for modern engineering insights, experiments, and product deep dives.",
  keywords: [
    "Next.js",
    "Liquid Glass",
    "Tech Blog",
    "Framer Motion",
    "Tailwind CSS",
  ],
  metadataBase: new URL("https://liquid-glass.dev"),
  openGraph: {
    title: "Liquid Glass Tech Journal",
    description:
      "Stay ahead with immersive engineering stories, polished in a liquid glass aesthetic.",
    url: "https://liquid-glass.dev",
    siteName: "Liquid Glass Tech Journal",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Liquid Glass Tech Journal",
    description:
      "Immersive, animation-led engineering insights built with Next.js 15.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
      </body>
    </html>
  );
}
