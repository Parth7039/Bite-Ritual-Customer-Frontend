"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  Package,
  Sparkles,
} from "lucide-react";
import { getProducts, type Product } from "@/services/productService";
import {
  FadeIn,
  FloatingAccent,
  MagneticPull,
  ParallaxFrame,
  SlideIn,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ProductCard } from "@/components/ui/ProductCard";
import { ProductCardSkeleton } from "@/components/ui/Skeleton";
import { StatusAlert } from "@/components/ui/StatusAlert";
import { LinkButton } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function FeaturedProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const railRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let isMounted = true;

    const fetchFeaturedProducts = async () => {
      try {
        const data = await getProducts({ featured: true });

        if (isMounted) {
          setProducts(data);
        }
      } catch (err) {
        console.error("Failed to load featured products:", err);

        if (isMounted) {
          setError("Unable to load featured products.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchFeaturedProducts();

    return () => {
      isMounted = false;
    };
  }, []);

  const scrollRail = (direction: "prev" | "next") => {
    if (!railRef.current) return;
    const step = Math.min(380, railRef.current.clientWidth * 0.85);
    railRef.current.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="featured"
      className="section-padding border-b border-[#DCD8CC] bg-[#F7F4EC] editorial-grid-bg"
    >
      <div className="container">
        <FadeIn>
          <SectionHeader
            eyebrow="The Collection"
            title={
              <>
                Everyday essentials,{" "}
                <span className="font-editorial italic font-normal text-[#164E41]">
                  boldly considered.
                </span>
              </>
            }
            action={
              <div className="flex items-center gap-3">
                {products.length > 1 && (
                  <div className="hidden items-center gap-2 sm:flex">
                    <button
                      type="button"
                      onClick={() => scrollRail("prev")}
                      aria-label="Scroll products left"
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-[#171B18]/25 bg-white text-[#171B18] transition hover:border-[#141815] hover:bg-[#141815] hover:text-[#C8EB78]"
                    >
                      <ArrowLeft size={16} />
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollRail("next")}
                      aria-label="Scroll products right"
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-[#171B18]/25 bg-white text-[#171B18] transition hover:border-[#141815] hover:bg-[#141815] hover:text-[#C8EB78]"
                    >
                      <ArrowRight size={16} />
                    </button>
                  </div>
                )}

                <MagneticPull>
                  <LinkButton href="/shop" variant="charcoal" size="sm">
                    Shop All
                    <ArrowRight size={14} />
                  </LinkButton>
                </MagneticPull>
              </div>
            }
          />
        </FadeIn>

        {loading ? (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <ProductCardSkeleton key={item} />
            ))}
          </div>
        ) : error ? (
          <div className="mt-12">
            <StatusAlert variant="error">{error}</StatusAlert>
          </div>
        ) : products.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-[#DCD8CC] bg-white px-6 py-16 text-center">
            <p className="text-sm text-[#5D635B]">
              Featured products will appear here soon.
            </p>
          </div>
        ) : (
          <div
            ref={railRef}
            className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 lg:grid lg:grid-cols-3 lg:overflow-visible lg:pb-0"
          >
            {products.slice(0, 6).map((product, index) => (
              <div
                key={product._id}
                className="w-[82vw] shrink-0 snap-start sm:w-[46vw] lg:w-auto"
              >
                <FadeIn delay={index * 0.06}>
                  <ProductCard product={product} />
                </FadeIn>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export function BrandIntroduction() {
  return (
    <section className="hero-mesh-bg relative overflow-hidden py-20 text-[#F7F4EC] sm:py-28">
      <span
        aria-hidden="true"
        className="font-display pointer-events-none absolute -bottom-10 left-6 select-none text-[120px] font-extrabold leading-none text-white/[0.03] sm:text-[180px]"
      >
        STORY
      </span>

      <div className="container relative grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <SlideIn direction="left">
          <div className="rounded-2xl border border-white/12 bg-[#1A201B]/95 p-8 backdrop-blur-xs sm:p-12">
            <p className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.24em] text-[#C8EB78]">
              <span className="h-2 w-2 rounded-full bg-[#C8EB78]" />
              A More Thoughtful Routine
            </p>

            <h2 className="font-display mt-5 text-4xl font-bold leading-[0.98] tracking-[-0.03em] text-[#F7F4EC] sm:text-5xl">
              Oral care deserves{" "}
              <span className="font-editorial italic font-normal text-[#C8EB78]">
                a little more thought.
              </span>
            </h2>

            <p className="mt-6 max-w-lg text-sm leading-8 text-white/75 sm:text-base">
              Your everyday routine is made up of small choices. We are building
              an oral-care collection that makes it easier to explore new
              formats, understand what goes into your products, and find
              essentials that work for your routine.
            </p>

            <div className="mt-9 flex flex-wrap gap-3.5">
              <MagneticPull>
                <LinkButton href="/about" variant="lime" size="lg">
                  Discover our story
                  <ArrowUpRight size={16} />
                </LinkButton>
              </MagneticPull>

              <LinkButton
                href="/why-hydroxyapatite"
                variant="outlineLight"
                size="lg"
              >
                Why Hydroxyapatite
              </LinkButton>
            </div>
          </div>
        </SlideIn>

        <ParallaxFrame offset={26}>
          <div className="forest-mesh-bg relative flex min-h-[380px] items-center justify-center overflow-hidden rounded-2xl border border-[#C8EB78]/25 p-8 sm:min-h-[440px] sm:p-12">
            <div
              aria-hidden="true"
              className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-[#C8EB78]/20"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-24 -left-16 h-72 w-72 rounded-full border border-white/10"
            />

            <FloatingAccent duration={6} distance={7}>
              <div className="relative max-w-sm rounded-2xl border border-white/15 bg-[#0E332A]/90 p-8 text-center shadow-2xl backdrop-blur-xs">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-[#C8EB78] text-[#141815]">
                  <Sparkles size={24} strokeWidth={1.8} />
                </div>

                <p className="font-display mt-6 text-3xl font-bold leading-tight text-[#F7F4EC] sm:text-4xl">
                  Small choices.
                  <br />
                  <span className="font-editorial italic font-normal text-[#C8EB78]">
                    Thoughtful routines.
                  </span>
                </p>

                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.22em] text-white/65">
                  A fresh perspective on everyday oral care
                </p>
              </div>
            </FloatingAccent>
          </div>
        </ParallaxFrame>
      </div>
    </section>
  );
}

export function BenefitsSection() {
  const benefits = [
    {
      number: "01",
      icon: Sparkles,
      title: "Thoughtful product formats",
      description:
        "Explore toothpaste tablets and other everyday oral-care essentials.",
      tone: "charcoal" as const,
    },
    {
      number: "02",
      icon: BookOpen,
      title: "Information that helps",
      description:
        "Learn about ingredients, product formats and how to use them.",
      tone: "ivory" as const,
    },
    {
      number: "03",
      icon: Package,
      title: "A considered collection",
      description:
        "Discover complementary essentials together in one place.",
      tone: "sage" as const,
    },
  ];

  return (
    <section className="section-padding border-b border-[#DCD8CC] bg-white">
      <div className="container">
        <FadeIn>
          <SectionHeader
            eyebrow="Why Bite Ritual"
            title={
              <>
                A simpler way to{" "}
                <span className="font-editorial italic font-normal text-[#164E41]">
                  explore oral care.
                </span>
              </>
            }
          />
        </FadeIn>

        <StaggerGroup className="mt-14 grid gap-6 md:grid-cols-3">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;
            const isCharcoal = benefit.tone === "charcoal";
            const isSage = benefit.tone === "sage";

            return (
              <StaggerItem key={benefit.title}>
                <article
                  className={cn(
                    "group flex h-full flex-col justify-between rounded-2xl border p-8 transition-all duration-300 hover:-translate-y-2",
                    isCharcoal
                      ? "border-[#141815] bg-[#141815] text-[#F7F4EC] hover:border-[#C8EB78]/50 hover:shadow-[0_24px_48px_-24px_rgba(0,0,0,0.7)]"
                      : isSage
                        ? "border-[#B9CCB3] bg-[#D9E5D5] text-[#171B18] hover:border-[#164E41]"
                        : "border-[#DCD8CC] bg-[#F7F4EC] text-[#171B18] hover:border-[#164E41]"
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span
                        className={
                          isCharcoal
                            ? "font-display text-3xl font-bold text-[#C8EB78]"
                            : "font-display text-3xl font-bold text-[#164E41]"
                        }
                      >
                        {benefit.number}
                      </span>

                      <div
                        className={
                          isCharcoal
                            ? "flex h-12 w-12 items-center justify-center rounded-xl bg-[#C8EB78] text-[#141815] transition-transform duration-300 group-hover:rotate-6"
                            : "flex h-12 w-12 items-center justify-center rounded-xl bg-[#164E41] text-[#C8EB78] transition-transform duration-300 group-hover:rotate-6"
                        }
                      >
                        <Icon size={21} />
                      </div>
                    </div>

                    <h3 className="font-display mt-8 text-2xl font-bold tracking-tight">
                      {benefit.title}
                    </h3>

                    <p
                      className={
                        isCharcoal
                          ? "mt-3 text-sm leading-7 text-white/75"
                          : "mt-3 text-sm leading-7 text-[#5D635B]"
                      }
                    >
                      {benefit.description}
                    </p>
                  </div>

                  <div
                    className={cn(
                      "mt-8 h-1 w-12 rounded-full transition-all duration-300 group-hover:w-20",
                      isCharcoal ? "bg-[#C8EB78]" : "bg-[#164E41]"
                    )}
                  />
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}

export function StarterKitSection() {
  const essentials = [
    {
      step: "01",
      title: "Toothpaste Tablets",
      tag: "Format",
      detail:
        "Explore an alternative format for your everyday brushing routine.",
    },
    {
      step: "02",
      title: "Bamboo Brush",
      tag: "Tool",
      detail: "A simple brushing essential for your daily oral-care routine.",
    },
    {
      step: "03",
      title: "Tongue Scraper",
      tag: "Essential",
      detail: "Discover a reusable addition to your oral-care collection.",
    },
    {
      step: "04",
      title: "Your Routine",
      tag: "Daily",
      detail: "Final contents and availability will be announced soon.",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="forest-mesh-bg relative overflow-hidden py-20 text-white sm:py-28">
      <div className="container relative grid items-center gap-12 lg:grid-cols-2">
        <SlideIn direction="left">
          <p className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.24em] text-[#C8EB78]">
            <span className="h-2 w-2 rounded-full bg-[#C8EB78]" />
            Your Routine, Together
          </p>

          <h2 className="font-display mt-4 text-4xl font-bold leading-[0.98] tracking-[-0.03em] sm:text-6xl">
            Meet your everyday{" "}
            <span className="font-editorial italic font-normal text-[#C8EB78]">
              oral-care essentials.
            </span>
          </h2>

          <p className="mt-6 max-w-lg text-sm leading-8 text-white/80 sm:text-base">
            A starter kit is planned as a convenient way to explore the
            collection. Final contents and availability will be announced soon.
          </p>

          <div className="mt-6 rounded-2xl border border-white/15 bg-[#0E332A]/75 p-5">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C8EB78]">
              Selected Highlight — {essentials[activeIndex].title}
            </p>
            <p className="mt-2 text-sm leading-6 text-white/85">
              {essentials[activeIndex].detail}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <MagneticPull>
              <LinkButton href="/shop" variant="lime" size="lg">
                Explore the collection
                <ArrowRight size={16} />
              </LinkButton>
            </MagneticPull>

            <LinkButton href="/how-to-use" variant="outlineLight" size="lg">
              How to Use
            </LinkButton>
          </div>
        </SlideIn>

        <SlideIn direction="right" delay={0.08}>
          <div className="grid grid-cols-2 gap-4">
            {essentials.map((item, idx) => {
              const isSelected = activeIndex === idx;

              return (
                <button
                  type="button"
                  key={item.title}
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={cn(
                    "group flex min-h-[164px] flex-col justify-between rounded-2xl border p-5 text-left transition-all duration-300 hover:-translate-y-1",
                    isSelected
                      ? "border-[#C8EB78] bg-[#141815] shadow-xl"
                      : "border-white/15 bg-[#0E332A]/85 hover:border-[#C8EB78]/50"
                  )}
                >
                  <div className="flex w-full items-center justify-between">
                    <span className="font-display text-2xl font-bold text-[#C8EB78]">
                      {item.step}
                    </span>
                    <span
                      className={cn(
                        "rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.16em]",
                        isSelected
                          ? "border-[#C8EB78]/40 bg-[#C8EB78]/15 text-[#C8EB78]"
                          : "border-white/15 text-white/70"
                      )}
                    >
                      {item.tag}
                    </span>
                  </div>

                  <p className="font-display text-xl font-bold leading-tight text-[#F7F4EC] transition-colors group-hover:text-[#C8EB78]">
                    {item.title}
                  </p>
                </button>
              );
            })}
          </div>
        </SlideIn>
      </div>
    </section>
  );
}

export function FAQPreview() {
  const previewItems = [
    {
      question: "What are toothpaste tablets?",
      answer:
        "Toothpaste tablets are a tablet-based alternative to conventional toothpaste. Follow the preparation and brushing instructions provided on the product packaging.",
    },
    {
      question: "What is hydroxyapatite?",
      answer:
        "Hydroxyapatite is a form of calcium phosphate and a naturally occurring mineral component of tooth enamel and dentin.",
    },
    {
      question: "How do I use toothpaste tablets?",
      answer:
        "Follow the exact preparation, brushing and post-use instructions printed on the product packaging.",
    },
    {
      question: "Which payment methods are currently available?",
      answer:
        "The current checkout supports Cash on Delivery (COD). Additional online payment options may be introduced in the future.",
    },
  ];

  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="section-padding bg-[#F7F4EC]">
      <div className="container grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <FadeIn>
          <p className="section-label">
            <span className="h-2 w-2 rounded-full bg-[#164E41]" />
            Need To Know More?
          </p>

          <h2 className="section-heading mt-4">
            A few questions,{" "}
            <span className="font-editorial italic font-normal text-[#164E41]">
              answered.
            </span>
          </h2>

          <p className="mt-5 max-w-md text-sm leading-7 text-[#5D635B] sm:text-base">
            Get familiar with the products, ingredients and routines before
            choosing your essentials.
          </p>

          <div className="mt-8">
            <MagneticPull>
              <LinkButton href="/faqs" variant="charcoal" size="lg">
                Visit FAQs
                <ArrowUpRight size={16} />
              </LinkButton>
            </MagneticPull>
          </div>
        </FadeIn>

        <StaggerGroup className="space-y-3">
          {previewItems.map((item, index) => {
            const isOpen = openIdx === index;

            return (
              <StaggerItem key={item.question}>
                <div className="overflow-hidden rounded-2xl border border-[#DCD8CC] bg-white transition-colors hover:border-[#164E41]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIdx(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-[#171B18]"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-display text-lg font-bold text-[#164E41]">
                        0{index + 1}
                      </span>
                      <span className="text-sm font-bold sm:text-base">
                        {item.question}
                      </span>
                    </div>

                    <ChevronDown
                      size={18}
                      className={cn(
                        "shrink-0 text-[#164E41] transition-transform duration-300",
                        isOpen && "rotate-180"
                      )}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-[#ECE8DC] px-6 py-4 text-sm leading-7 text-[#5D635B]">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
