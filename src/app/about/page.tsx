import type { Metadata } from "next";
import { ArrowRight, Heart, Leaf, Sparkles } from "lucide-react";
import { EditorialHero } from "@/components/ui/EditorialHero";
import { LinkButton } from "@/components/ui/Button";
import {
  FadeIn,
  SlideIn,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Learn about Bite Ritual and our thoughtful approach to everyday oral care.",
};

const principles = [
  {
    number: "01",
    icon: Sparkles,
    title: "Thoughtful essentials",
    description:
      "Everyday oral care should feel simple. We focus on products designed to fit naturally into daily routines.",
    tone: "charcoal" as const,
  },
  {
    number: "02",
    icon: Leaf,
    title: "A conscious approach",
    description:
      "We believe everyday choices matter. Our approach considers not only the products we use, but also the resources and packaging behind them.",
    tone: "sage" as const,
  },
  {
    number: "03",
    icon: Heart,
    title: "Care made simple",
    description:
      "Good routines don't need to be complicated. We want to make exploring and maintaining everyday oral care more approachable.",
    tone: "ivory" as const,
  },
];

export default function AboutPage() {
  return (
    <div className="bg-[#F7F4EC] text-[#171B18]">
      <EditorialHero
        theme="charcoal"
        eyebrow="Our Story"
        indexLabel="01"
        title={
          <>
            A fresh perspective on{" "}
            <span className="font-editorial italic font-normal text-[#C8EB78]">
              everyday oral care.
            </span>
          </>
        }
        description="We believe everyday essentials deserve more thought. Our approach is built around simpler routines, considered products and a more conscious way of looking after your oral care."
      />

      {/* Overlapping Story Split */}
      <section className="relative z-10 -mt-8 px-4 pb-20 sm:px-6 md:pb-28">
        <div className="container mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <SlideIn direction="left">
            <div className="rounded-2xl border border-[#2C6B5B] bg-[#164E41] p-8 text-[#F7F4EC] shadow-2xl sm:p-11">
              <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.24em] text-[#C8EB78]">
                <span className="h-2 w-2 rounded-full bg-[#C8EB78]" />
                The Idea Behind Bite Ritual
              </p>

              <h2 className="font-display mt-5 text-4xl font-bold leading-[0.98] tracking-[-0.03em] sm:text-5xl">
                Small changes.
                <br />
                <span className="font-editorial italic font-normal text-[#C8EB78]">
                  Better routines.
                </span>
              </h2>
            </div>
          </SlideIn>

          <SlideIn direction="right" delay={0.08}>
            <div className="space-y-5 rounded-2xl border border-[#DCD8CC] bg-white p-7 text-sm leading-8 text-[#5D635B] shadow-sm sm:p-10 md:text-base">
              <p>
                Oral care is part of everyday life, yet the products and habits
                behind it are often taken for granted.
              </p>

              <p>
                Bite Ritual is built around a simple idea: make everyday oral
                care more thoughtful, more approachable and easier to make part
                of your routine.
              </p>

              <p>
                From exploring alternative formats to rethinking everyday
                essentials, we want to encourage a more considered approach to
                daily care.
              </p>
            </div>
          </SlideIn>
        </div>
      </section>

      {/* Principles */}
      <section className="border-y border-[#DCD8CC] bg-white px-4 py-20 sm:px-6 md:py-28">
        <div className="container mx-auto max-w-6xl">
          <FadeIn>
            <div className="mb-14 max-w-2xl">
              <p className="section-label">
                <span className="h-2 w-2 rounded-full bg-[#164E41]" />
                What Guides Us
              </p>

              <h2 className="section-heading mt-4">
                A little more thought{" "}
                <span className="font-editorial italic font-normal text-[#164E41]">
                  in every routine.
                </span>
              </h2>

              <p className="mt-4 text-sm leading-7 text-[#5D635B] md:text-base">
                The principles behind how we think about everyday oral care.
              </p>
            </div>
          </FadeIn>

          <StaggerGroup className="grid gap-6 md:grid-cols-3">
            {principles.map((principle) => {
              const Icon = principle.icon;
              const isCharcoal = principle.tone === "charcoal";
              const isSage = principle.tone === "sage";

              return (
                <StaggerItem key={principle.title}>
                  <article
                    className={
                      isCharcoal
                        ? "h-full rounded-2xl border border-[#141815] bg-[#141815] p-8 text-[#F7F4EC] transition-transform duration-300 hover:-translate-y-1.5"
                        : isSage
                          ? "h-full rounded-2xl border border-[#B9CCB3] bg-[#D9E5D5] p-8 text-[#171B18] transition-transform duration-300 hover:-translate-y-1.5"
                          : "h-full rounded-2xl border border-[#DCD8CC] bg-[#F7F4EC] p-8 text-[#171B18] transition-transform duration-300 hover:-translate-y-1.5"
                    }
                  >
                    <div className="flex items-center justify-between">
                      <div
                        className={
                          isCharcoal
                            ? "flex h-12 w-12 items-center justify-center rounded-xl bg-[#C8EB78] text-[#141815]"
                            : "flex h-12 w-12 items-center justify-center rounded-xl bg-[#164E41] text-[#C8EB78]"
                        }
                      >
                        <Icon size={20} />
                      </div>
                      <span
                        className={
                          isCharcoal
                            ? "font-display text-2xl font-bold text-[#C8EB78]"
                            : "font-display text-2xl font-bold text-[#164E41]"
                        }
                      >
                        {principle.number}
                      </span>
                    </div>

                    <h3 className="font-display mt-8 text-2xl font-bold tracking-tight">
                      {principle.title}
                    </h3>

                    <p
                      className={
                        isCharcoal
                          ? "mt-3 text-sm leading-7 text-white/75"
                          : "mt-3 text-sm leading-7 text-[#5D635B]"
                      }
                    >
                      {principle.description}
                    </p>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="px-4 py-20 text-center sm:px-6 md:py-28">
        <FadeIn className="container mx-auto max-w-4xl rounded-2xl border border-[#252B26] bg-[#141815] px-6 py-16 text-[#F7F4EC] dark-grid-bg sm:px-14">
          <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.24em] text-[#C8EB78]">
            <span className="h-2 w-2 rounded-full bg-[#C8EB78]" />
            Explore The Collection
          </p>

          <h2 className="font-display mt-4 text-3xl font-bold tracking-tight md:text-5xl">
            Make room for a{" "}
            <span className="font-editorial italic font-normal text-[#C8EB78]">
              better everyday routine.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/75">
            Discover our range of everyday oral-care essentials and find what
            fits your routine.
          </p>

          <div className="mt-9">
            <LinkButton href="/shop" variant="lime" size="lg">
              Explore the shop
              <ArrowRight size={16} />
            </LinkButton>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
