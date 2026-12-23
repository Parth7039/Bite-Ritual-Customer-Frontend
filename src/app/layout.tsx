import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans, Syne } from "next/font/google";
import AuthProvider from "@/components/auth/AuthProvider";
import {
  MotionProvider,
  ScrollProgressBar,
} from "@/components/motion/MotionPrimitives";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Bite Ritual | Modern Everyday Oral Care",
    template: "%s | Bite Ritual",
  },
  description:
    "Discover thoughtfully designed oral care essentials, including toothpaste tablets, bamboo toothbrushes and reusable tongue scrapers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${syne.variable} ${cormorant.variable} ${jakarta.variable}`}
    >
      <body className="flex min-h-screen flex-col">
        <AuthProvider>
          <MotionProvider>
            <ScrollProgressBar />
            <AnnouncementBar />
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </MotionProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
