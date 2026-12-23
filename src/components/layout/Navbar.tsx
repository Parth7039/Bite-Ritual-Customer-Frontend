"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Search, ShoppingBag, UserRound, Menu, X, ArrowUpRight } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { useAuthStore } from "@/store/authStore";
import { useCartHydration } from "@/hooks/useCartHydration";
import { cn } from "@/lib/utils";

const navigation = [
  { label: "Shop", href: "/shop" },
  { label: "Our Story", href: "/about" },
  { label: "Why Hydroxyapatite", href: "/why-hydroxyapatite" },
  { label: "How to Use", href: "/how-to-use" },
  { label: "Contact", href: "/contact" },
];

function DesktopNavLinks() {
  const pathname = usePathname();

  return (
    <>
      {navigation.map((item) => {
        const active =
          pathname === item.href ||
          (item.href !== "/" && pathname.startsWith(`${item.href}/`));

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "relative py-2 text-[11px] font-bold uppercase tracking-[0.14em] transition-colors",
              active
                ? "text-[#164E41]"
                : "text-[#171B18]/75 hover:text-[#164E41]"
            )}
          >
            {item.label}
            {active && (
              <motion.span
                layoutId="navbar-active-indicator"
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                className="absolute inset-x-0 bottom-0 h-[2.5px] rounded-full bg-[#164E41]"
              />
            )}
          </Link>
        );
      })}
    </>
  );
}

function DesktopNavFallback() {
  return (
    <>
      {navigation.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="relative py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#171B18]/75 transition-colors hover:text-[#164E41]"
        >
          {item.label}
        </Link>
      ))}
    </>
  );
}

function MobileNavLinks({ onNavigate }: { onNavigate: () => void }) {
  const pathname = usePathname();

  return (
    <>
      {navigation.map((item, idx) => {
        const active = pathname === item.href;

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={cn(
              "flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-bold uppercase tracking-[0.1em] transition",
              active
                ? "bg-[#141815] text-[#C8EB78]"
                : "text-[#171B18] hover:bg-[#EFECE2]"
            )}
          >
            <span className="flex items-center gap-3">
              <span className="text-[10px] opacity-55">0{idx + 1}</span>
              {item.label}
            </span>
            <ArrowUpRight size={15} />
          </Link>
        );
      })}
    </>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const hydrated = useCartHydration();

  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const cartCount = useCartStore((state) =>
    state.items.reduce((total, item) => total + item.quantity, 0)
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b transition-all duration-300",
        scrolled
          ? "border-[#DCD8CC] bg-[#F7F4EC]/95 shadow-[0_12px_32px_-22px_rgba(20,24,21,0.28)] backdrop-blur-md"
          : "border-[#DCD8CC] bg-[#F7F4EC]/92 backdrop-blur-md"
      )}
    >
      <div className="container flex h-[74px] items-center justify-between gap-3">
        {/* Mobile menu button */}
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#DCD8CC] bg-white text-[#171B18] transition hover:border-[#141815] lg:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>

        {/* Brand logo */}
        <Link href="/" className="group flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="hidden h-3 w-3 rounded-sm bg-[#164E41] transition-transform duration-300 group-hover:rotate-45 sm:inline-block"
          />
          <div className="flex flex-col items-center lg:items-start">
            <span className="font-display text-lg font-extrabold leading-none tracking-[-0.02em] text-[#141815] sm:text-2xl">
              BITE RITUAL
            </span>
            <span className="mt-1 text-[9px] font-bold uppercase tracking-[0.32em] text-[#5D635B]">
              Oral Care
            </span>
          </div>
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          <Suspense fallback={<DesktopNavFallback />}>
            <DesktopNavLinks />
          </Suspense>
        </nav>

        {/* Header actions */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <Link
            href="/shop"
            aria-label="Search products"
            className="hidden h-10 w-10 items-center justify-center rounded-full border border-transparent text-[#171B18] transition hover:border-[#DCD8CC] hover:bg-white sm:flex"
          >
            <Search size={18} strokeWidth={1.9} />
          </Link>

          <Link
            href="/account"
            aria-label={isAuthenticated ? "My account (signed in)" : "Account"}
            className="relative flex h-10 w-10 items-center justify-center rounded-full border border-transparent text-[#171B18] transition hover:border-[#DCD8CC] hover:bg-white"
          >
            <UserRound size={18} strokeWidth={1.9} />
            {isAuthenticated && (
              <span
                aria-hidden="true"
                className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-[#C8EB78] ring-2 ring-[#164E41]"
              />
            )}
          </Link>

          <Link
            href="/cart"
            aria-label={`Shopping cart, ${hydrated ? cartCount : 0} items`}
            className="relative flex h-10 items-center gap-2 rounded-full border border-[#141815] bg-[#141815] px-3.5 text-[#F7F4EC] transition hover:bg-[#164E41] hover:border-[#164E41]"
          >
            <ShoppingBag size={16} strokeWidth={2} />
            <span className="hidden text-[11px] font-bold uppercase tracking-[0.12em] sm:inline">
              Bag
            </span>

            <AnimatePresence>
              {hydrated && cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0.65, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.65, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#C8EB78] px-1 text-[10px] font-extrabold text-[#141815] tabular-nums"
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Mobile navigation"
            className="overflow-hidden border-t border-[#DCD8CC] bg-[#FCFAF4] lg:hidden"
          >
            <div className="container flex flex-col gap-1.5 py-5">
              <Suspense fallback={null}>
                <MobileNavLinks onNavigate={() => setMenuOpen(false)} />
              </Suspense>

              <div className="mt-3 grid grid-cols-2 gap-2 border-t border-[#E5E2D8] pt-4">
                <Link
                  href="/ingredrients"
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl border border-[#DCD8CC] bg-white px-3.5 py-2.5 text-center text-xs font-semibold text-[#171B18] hover:border-[#164E41]"
                >
                  Ingredients
                </Link>
                <Link
                  href="/faqs"
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl border border-[#DCD8CC] bg-white px-3.5 py-2.5 text-center text-xs font-semibold text-[#171B18] hover:border-[#164E41]"
                >
                  FAQs
                </Link>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
