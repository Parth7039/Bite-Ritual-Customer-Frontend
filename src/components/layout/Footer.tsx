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
    <footer className="bg-[#164e41] text-white">
      <div className="container grid grid-cols-1 gap-12 py-16 md:grid-cols-2 lg:grid-cols-5">
        {/* Brand section */}
        <div className="lg:col-span-2">
          <Link href="/" className="inline-block">
            <h2 className="text-3xl font-semibold tracking-[0.12em]">
              CLEAN
            </h2>
            <p className="mt-1 text-[10px] tracking-[0.35em] text-white/70">
              ORAL CARE
            </p>
          </Link>

          <p className="mt-6 max-w-sm text-sm leading-7 text-white/70">
            Rethinking everyday oral care with thoughtful
            products, simpler routines and a more conscious
            approach to daily essentials.
          </p>

          <div className="mt-7 flex gap-4">
            <a
              href="#"
              aria-label="Instagram"
              className="rounded-full border border-white/30 p-2.5 transition hover:bg-white hover:text-[#164e41]"
            >
              <FaInstagram size={17} />
            </a>

            <a
              href="#"
              aria-label="Facebook"
              className="rounded-full border border-white/30 p-2.5 transition hover:bg-white hover:text-[#164e41]"
            >
              <FaFacebookF size={17} />
            </a>
          </div>
        </div>

        {/* Footer links */}
        {Object.entries(footerLinks).map(([heading, links]) => (
          <div key={heading}>
            <h3 className="mb-6 text-xs font-semibold uppercase tracking-[0.15em]">
              {heading}
            </h3>

            <ul className="flex flex-col gap-4">
              {links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/65 transition hover:text-white"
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
      <div className="border-t border-white/15">
        <div className="container flex flex-col justify-between gap-4 py-6 text-xs text-white/60 sm:flex-row">
          <p>
            © {currentYear} Clean Oral Care. All rights reserved.
          </p>

          <p className="flex items-center gap-1">
            Made for a better everyday routine.
            <ArrowUpRight size={13} />
          </p>
        </div>
      </div>
    </footer>
  );
}