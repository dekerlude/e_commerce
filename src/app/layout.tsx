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
  title: "Terracotta Threads | Essentials built for the bold.",
  description: "A modern approach to curated essentials, designed for a fluid lifestyle. Explore our premium clothing collection.",
  openGraph: {
    title: "Terracotta Threads",
    description: "Modern Heritage. Essentials built for the bold.",
    type: "website",
  },
};

import { Navbar } from "@/components/Navbar";
import { SlideOutCart } from "@/components/SlideOutCart";
import { Footer } from "@/components/Footer";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        <SlideOutCart />
        {children}
        <Footer />
      </body>
    </html>
  );
}
