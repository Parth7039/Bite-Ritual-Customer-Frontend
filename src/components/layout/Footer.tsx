"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FaInstagram, FaFacebookF } from "react-icons/fa6";

const footerLinks = {
  Explore: [
    { label: "Shop All", href: "/shop" },
    { label: "Our Story", href: "/about" },
    { label: "Why Hydroxyapatite", href: "/why-hydroxyapatite" },
    { label: "How to Use", href: "/how-to-use" },
    { label: "Ingredients", href: "/ingredrients" },
  ],
  Support: [
    { label: "FAQs", href: "/faqs" },
    { label: "Contact Us", href: "/contact" },
    { label: "Shipping Policy", href: "/shipping-policy" },
    { label: "Returns & Refunds", href: "/returns-policy" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms" },
  ],
};

export default function Footer() {
  const currentYear = 2026;

  return (
    <footer className="border-t border-[#252B26] bg-[#141815] text-[#F7F4EC]">
      <div className="container grid grid-cols-1 gap-10 py-16 md:grid-cols-2 lg:grid-cols-5 lg:gap-12">
        {/* Brand section */}
        <div className="lg:col-span-2">
          <Link href="/" className="inline-block">
            <h2 className="font-display text-4xl font-extrabold tracking-[-0.03em] text-[#F7F4EC]">
              BITE RITUAL
            </h2>
            <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.34em] text-[#C8EB78]">
              Oral Care
            </p>
          </Link>

          <p className="mt-6 max-w-sm text-sm leading-7 text-white/70">
            Rethinking everyday oral care with thoughtful products, simpler
            routines and a more conscious approach to daily essentials.
          </p>

          <div className="mt-7 flex gap-3">
            <a
              href="https://www.instagram.com/biteritual07/"
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/85 transition hover:border-[#C8EB78] hover:bg-[#C8EB78] hover:text-[#141815]"
            >
              <FaInstagram size={16} />
            </a>

            <a
              href="https://www.facebook.com/profile.php?id=61597952821189"
              aria-label="Facebook"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/85 transition hover:border-[#C8EB78] hover:bg-[#C8EB78] hover:text-[#141815]"
            >
              <FaFacebookF size={16} />
            </a>
          </div>
        </div>

        {/* Footer links */}
        {Object.entries(footerLinks).map(([heading, links]) => (
          <div key={heading}>
            <h3 className="mb-5 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#C8EB78]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C8EB78]" />
              {heading}
            </h3>

            <ul className="flex flex-col gap-3.5">
              {links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="inline-block text-sm text-white/70 transition hover:translate-x-1 hover:text-[#C8EB78]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom footer */}
      <div className="border-t border-white/10 bg-[#0E110F]">
        <div className="container flex flex-col justify-between gap-4 py-6 text-xs text-white/60 sm:flex-row sm:items-center">
          <p>© {currentYear} Bite Ritual. All rights reserved.</p>

          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 font-semibold text-white/80 transition hover:text-[#C8EB78]"
          >
            Made for a better everyday routine
            <ArrowUpRight size={13} className="text-[#C8EB78]" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
