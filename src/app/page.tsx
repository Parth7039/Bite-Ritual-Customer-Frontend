import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import {
  FeaturedProducts,
  BrandIntroduction,
  BenefitsSection,
  StarterKitSection,
  FAQPreview,
} from "@/components/home/HomeSections";
import {
  FadeIn,
  FloatingAccent,
  HeadlineReveal,
  MagneticPull,
  MarqueeTicker,
  ParallaxFrame,
} from "@/components/motion/MotionPrimitives";
import { LinkButton } from "@/components/ui/Button";
import { ProductStudioVisual } from "@/components/ui/ProductStudioVisual";

export default function HomePage() {
  return (
    <>
      {/* Full-Viewport Cinematic Hero */}
      <section className="hero-mesh-bg relative overflow-hidden text-[#F7F4EC]">
        {/* Architectural glowing rings */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-36 -top-36 h-[580px] w-[580px] rounded-full border border-[#C8EB78]/15"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-48 -left-24 h-[460px] w-[460px] rounded-full border border-white/8"
        />

        <div className="container relative grid min-h-[calc(100vh-112px)] items-center gap-12 py-12 sm:py-16 lg:grid-cols-[1.12fr_0.88fr] lg:py-20">
          <div className="min-w-0 w-full">
            <FadeIn y={12} duration={0.45}>
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#C8EB78]/40 bg-[#C8EB78]/12 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.24em] text-[#C8EB78] backdrop-blur-xs">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#C8EB78]" />
                Bite Ritual • Modern Oral Care
              </div>
            </FadeIn>

            <HeadlineReveal delay={0.08}>
              <h1 className="font-display mt-6 text-[clamp(2rem,6.5vw,4.35rem)] font-extrabold leading-[0.94] tracking-[-0.035em] text-[#F7F4EC]">
                SMALL CHANGES.
                <br />
                <span className="font-editorial italic font-normal text-[#C8EB78]">
                  Better routines.
                </span>
              </h1>
            </HeadlineReveal>

            <FadeIn delay={0.18}>
              <p className="mt-7 max-w-lg border-l-2 border-[#C8EB78]/65 pl-5 text-sm leading-8 text-white/78 sm:text-base">
                Discover a thoughtful collection of everyday oral-care
                essentials, designed to make exploring your routine simpler.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <MagneticPull>
                  <LinkButton href="/shop" variant="lime" size="lg">
                    Explore the collection
                    <ArrowRight size={16} />
                  </LinkButton>
                </MagneticPull>

                <MagneticPull strength={0.15}>
                  <a
                    href="#our-story"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-7 py-4 text-xs font-bold uppercase tracking-[0.08em] text-[#F7F4EC] transition hover:border-[#C8EB78] hover:text-[#C8EB78] sm:text-sm"
                  >
                    Get to know us
                  </a>
                </MagneticPull>
              </div>
            </FadeIn>

            <FadeIn delay={0.28}>
              <div className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-white/12 pt-6">
                <Link href="/shop" className="group block">
                  <p className="font-display text-2xl font-bold text-[#C8EB78] transition-transform group-hover:translate-x-1">
                    01
                  </p>
                  <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/70 group-hover:text-white">
                    Tablets
                  </p>
                </Link>
                <Link href="/shop" className="group block">
                  <p className="font-display text-2xl font-bold text-[#C8EB78] transition-transform group-hover:translate-x-1">
                    02
                  </p>
                  <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/70 group-hover:text-white">
                    Toothbrushes
                  </p>
                </Link>
                <Link href="/shop" className="group block">
                  <p className="font-display text-2xl font-bold text-[#C8EB78] transition-transform group-hover:translate-x-1">
                    03
                  </p>
                  <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/70 group-hover:text-white">
                    Tongue Care
                  </p>
                </Link>
              </div>
            </FadeIn>
          </div>

          {/* Right Layered Studio Composition */}
          <ParallaxFrame offset={26} className="min-w-0 w-full">
            <FadeIn delay={0.14} y={24}>
              <div className="forest-mesh-bg relative flex min-h-[440px] items-center justify-center overflow-hidden rounded-2xl border border-[#C8EB78]/25 p-6 shadow-[0_32px_80px_-28px_rgba(0,0,0,0.85)] sm:min-h-[520px] sm:p-10">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-4 rounded-xl border border-white/12"
                />

                {/* Oversized background watermark */}
                <span
                  aria-hidden="true"
                  className="font-display pointer-events-none absolute inset-x-0 top-6 select-none text-center text-[76px] font-extrabold tracking-tight text-white/[0.04] sm:text-[104px]"
                >
                  RITUAL
                </span>

                <div className="relative flex items-center gap-4 sm:gap-6">
                  <FloatingAccent duration={5.4} distance={8}>
                    <div className="-rotate-6 transition-transform duration-500 hover:-rotate-2">
                      <ProductStudioVisual
                        category="toothpaste"
                        name="Toothpaste Tablets"
                        size="md"
                      />
                    </div>
                  </FloatingAccent>

                  <FloatingAccent duration={6.4} distance={10}>
                    <div className="flex h-60 w-40 rotate-6 flex-col justify-between rounded-2xl border border-[#C8EB78]/45 bg-[#141815] p-5 text-[#F7F4EC] shadow-2xl transition-transform duration-500 hover:rotate-2 sm:h-68 sm:w-44">
                      <div className="flex items-center justify-between border-b border-white/12 pb-2">
                        <span className="text-[9px] font-extrabold tracking-[0.22em] text-[#C8EB78]">
                          RITUAL 02
                        </span>
                        <span className="h-2 w-2 rounded-full bg-[#C8EB78]" />
                      </div>

                      <div className="flex h-12 w-12 items-center justify-center self-center rounded-xl bg-[#164E41] text-[#C8EB78]">
                        <Sparkles size={20} strokeWidth={1.7} />
                      </div>

                      <div>
                        <p className="font-display text-xl font-bold leading-tight">
                          A Better
                          <br />
                          <span className="font-editorial italic font-normal text-[#C8EB78]">
                            Routine
                          </span>
                        </p>
                        <p className="mt-2 text-[9px] font-semibold uppercase tracking-[0.22em] text-white/60">
                          Oral Care
                        </p>
                      </div>
                    </div>
                  </FloatingAccent>
                </div>

                <Link
                  href="/why-hydroxyapatite"
                  className="group absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full border border-[#C8EB78]/40 bg-[#141815]/90 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#C8EB78] backdrop-blur-xs transition hover:bg-[#C8EB78] hover:text-[#141815]"
                >
                  <span>Why Hydroxyapatite</span>
                  <ArrowUpRight
                    size={13}
                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </Link>

                <a
                  href="#featured"
                  aria-label="Scroll to featured products"
                  className="absolute bottom-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#141815]/80 text-[#F7F4EC] transition hover:border-[#C8EB78] hover:text-[#C8EB78]"
                >
                  <ArrowDown size={15} />
                </a>
              </div>
            </FadeIn>
          </ParallaxFrame>
        </div>
      </section>

      {/* Kinetic Marquee Band */}
      <MarqueeTicker
        items={[
          "Thoughtful Essentials",
          "Toothpaste Tablets",
          "Bamboo Toothbrushes",
          "Reusable Tongue Scrapers",
          "Everyday Oral Care",
          "Hydroxyapatite Guide",
        ]}
      />

      <FeaturedProducts />

      <div id="our-story">
        <BrandIntroduction />
      </div>

      <BenefitsSection />

      <StarterKitSection />

      <FAQPreview />
    </>
  );
}
