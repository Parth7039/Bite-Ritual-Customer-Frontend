
import type { Metadata } from "next";
import AuthProvider from "@/components/auth/AuthProvider";

import "./globals.css";

import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: {
    default: "Clean Oral Care | Thoughtful Everyday Oral Care",
    template: "%s | Clean Oral Care",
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
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <AuthProvider>
          <AnnouncementBar />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
