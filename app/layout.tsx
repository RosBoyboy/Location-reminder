import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LocRem — Reminders That Know Where You Are",
  description: "Stop missing tasks because of bad timing. LocRem triggers your reminders the moment you arrive at the right place.",
  openGraph: {
    title: "LocRem",
    description: "Stop missing tasks because of bad timing. LocRem triggers your reminders the moment you arrive at the right place.",
    siteName: "LocRem",
    locale: "en_US",
    type: "website",
  },
  alternates: {
    canonical: "https://locrem.app",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} scroll-smooth antialiased`}
    >
      <body className="flex flex-col min-h-screen font-sans bg-[var(--color-bg-light)] text-[var(--color-bg-dark)]">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
