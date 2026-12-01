
"use client";

import { useState } from "react";
import Link from "next/link";
import { useCartStore } from "@/store/cartStore";
import { useCartHydration } from "@/hooks/useCartHydration";
import {
  Search,
  ShoppingBag,
  UserRound,
  Menu,
  X,
} from "lucide-react";

const navigation = [
  { label: "Shop", href: "/shop" },
  { label: "Our Story", href: "/about" },
  { label: "Why Hydroxyapatite", href: "/why-hydroxyapatite" },
  { label: "Learn", href: "/how-to-use" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const hydrated = useCartHydration();

  const cartCount = useCartStore((state) =>
    state.items.reduce((total, item) => total + item.quantity, 0)
  );

  return (
    <header className="sticky top-0 z-50 border-b border-[#e7e5dc] bg-[#f7f4ec]/95 backdrop-blur-md">
      <div className="container flex h-[76px] items-center justify-between">

        {/* Mobile menu button */}
        <button
          className="flex items-center justify-center lg:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        {/* Brand logo */}
        <Link
          href="/"
          className="flex flex-col items-center lg:items-start"
        >
          <span className="text-xl font-semibold tracking-[0.12em] text-[#164e41]">
            CLEAN
          </span>

          <span className="text-[9px] font-medium tracking-[0.35em] text-[#777d75]">
            ORAL CARE
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-8 lg:flex">
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-[12px] font-medium text-[#292d29] transition-colors hover:text-[#164e41]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Header actions */}
        <div className="flex items-center gap-4">
          <Link
            href="/shop"
            aria-label="Search products"
            className="hidden sm:block"
          >
            <Search size={19} strokeWidth={1.6} />
          </Link>

          <Link href="/account" aria-label="Account">
            <UserRound size={19} strokeWidth={1.6} />
          </Link>

          <Link
            href="/cart"
            aria-label={`Shopping cart, ${hydrated ? cartCount : 0} items`}
            className="relative"
          >
            <ShoppingBag size={21} />

            {hydrated && cartCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#d8a84e] px-1 text-[10px] font-semibold text-[#292d29]">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Mobile navigation */}
      {menuOpen && (
        <nav className="border-t border-[#e7e5dc] bg-[#f7f4ec] px-6 py-5 lg:hidden">
          <div className="flex flex-col gap-5">
            {navigation.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm font-medium text-[#292d29]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
