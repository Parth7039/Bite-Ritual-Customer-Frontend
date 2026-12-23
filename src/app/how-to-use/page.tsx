import type { Metadata } from "next";
import {
  ArrowRight,
  Brush,
  CheckCircle2,
  Clock,
  Droplets,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { EditorialHero } from "@/components/ui/EditorialHero";
import { LinkButton } from "@/components/ui/Button";
import {
  FadeIn,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "How to Use",
  description:
    "Four simple steps to incorporate Bite Ritual oral-care essentials into your daily routine.",
};

const routineSteps = [
  {
    number: "01",
    title: "Start with your toothpaste tablets",
    description:
      "Use the toothpaste tablets according to the directions provided on the product packaging. Follow the recommended amount and preparation method.",
    icon: Sparkles,
    note: "Exact tablet instructions should be confirmed against the final product packaging.",
  },
  {
    number: "02",
    title: "Brush gently",
    description:
      "Use your toothbrush to clean all tooth surfaces with gentle, controlled movements. Avoid applying excessive pressure.",
    icon: Brush,
    note: "Follow the brushing duration and technique recommended by your dental professional.",
  },
  {
    number: "03",
    title: "Clean your tongue",
    description:
      "If using a tongue scraper, follow its manufacturer instructions and use gentle movements. Clean the scraper after use.",
    icon: Droplets,
    note: "Do not scrape forcefully or continue if you experience discomfort.",
  },
  {
    number: "04",
    title: "Keep your routine consistent",
    description:
      "Make oral care part of your morning and evening routine. Clean and store your oral-care tools according to their care instructions.",
    icon: CheckCircle2,
    note: "Consistency and proper product care are important parts of a daily routine.",
  },
];

const productGuides = [
  {
    title: "Toothpaste Tablets",
    description:
      "A tablet-based alternative to conventional toothpaste. Check the product packaging for the correct preparation, brushing and post-use instructions.",
    label: "Preparation instructions to be confirmed",
  },
  {
    title: "Bamboo Toothbrush",
    description:
      "Use with gentle brushing movements. Rinse the brush after use and allow it to dry in a clean, ventilated place.",
    label: "Care instructions to be confirmed",
  },
  {
    title: "Reusable Tongue Scraper",
    description:
      "Use gently according to the manufacturer's instructions. Rinse thoroughly after use and store hygienically.",
    label: "Usage instructions to be confirmed",
  },
];

export default function HowToUsePage() {
  return (
    <div className="bg-[#F7F4EC] text-[#171B18]">
      <EditorialHero
        theme="charcoal"
        eyebrow="Your Daily Routine"
        indexLabel="USE"
        title={
          <>
            Better habits begin with{" "}
            <span className="font-editorial italic font-normal text-[#C8EB78]">
              simple steps.
            </span>
          </>
        }
        description="A thoughtful oral-care routine does not need to be complicated. Learn how to incorporate your everyday essentials into a consistent routine."
        actions={
          <LinkButton href="/shop" variant="lime" size="lg">
            Explore Products
            <ArrowRight size={16} />
          </LinkButton>
        }
      />

      {/* Routine */}
      <section className="border-b border-[#DCD8CC] bg-white px-4 py-20 sm:px-6 md:py-24">
        <div className="container mx-auto max-w-6xl">
          <FadeIn className="mb-14 max-w-2xl">
            <p className="section-label">
              <span className="h-2 w-2 rounded-full bg-[#164E41]" />
              The Everyday Essentials
            </p>

            <h2 className="section-heading mt-3">
              Four simple steps to{" "}
              <span className="font-editorial italic font-normal text-[#164E41]">
                build your routine.
              </span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#5D635B] sm:text-base">
              Use this as a general routine guide. Always follow the directions
              supplied with each product.
            </p>
          </FadeIn>

          <StaggerGroup className="grid gap-6 md:grid-cols-2">
            {routineSteps.map((step, idx) => {
              const Icon = step.icon;
              const isDark = idx === 0 || idx === 3;

              return (
                <StaggerItem key={step.number}>
                  <article
                    className={
                      isDark
                        ? "flex h-full flex-col justify-between rounded-2xl border border-[#141815] bg-[#141815] p-8 text-[#F7F4EC] transition-transform duration-300 hover:-translate-y-1.5"
                        : "flex h-full flex-col justify-between rounded-2xl border border-[#DCD8CC] bg-[#F7F4EC] p-8 text-[#171B18] transition-transform duration-300 hover:-translate-y-1.5"
                    }
                  >
                    <div>
                      <div className="mb-7 flex items-center justify-between">
                        <span
                          className={
                            isDark
                              ? "font-display text-3xl font-bold text-[#C8EB78]"
                              : "font-display text-3xl font-bold text-[#164E41]"
                          }
                        >
                          STEP {step.number}
                        </span>

                        <div
                          className={
                            isDark
                              ? "flex h-12 w-12 items-center justify-center rounded-xl bg-[#C8EB78] text-[#141815]"
                              : "flex h-12 w-12 items-center justify-center rounded-xl bg-[#164E41] text-[#C8EB78]"
                          }
                        >
                          <Icon size={21} />
                        </div>
                      </div>

                      <h3 className="font-display text-2xl font-bold tracking-tight">
                        {step.title}
                      </h3>

                      <p
                        className={
                          isDark
                            ? "mt-3 text-sm leading-7 text-white/75"
                            : "mt-3 text-sm leading-7 text-[#5D635B]"
                        }
                      >
                        {step.description}
                      </p>
                    </div>

                    <p
                      className={
                        isDark
                          ? "mt-6 rounded-xl border-l-4 border-[#C8EB78] bg-[#1D231E] px-4 py-3 text-xs leading-6 text-white/75"
                          : "mt-6 rounded-xl border-l-4 border-[#164E41] bg-white px-4 py-3 text-xs leading-6 text-[#5D635B]"
                      }
                    >
                      {step.note}
                    </p>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* Product guides */}
      <section className="px-4 py-20 sm:px-6 md:py-24">
        <div className="container mx-auto max-w-6xl">
          <FadeIn className="mb-12 text-center">
            <p className="section-label justify-center">
              <span className="h-2 w-2 rounded-full bg-[#164E41]" />
              Know Your Essentials
            </p>

            <h2 className="section-heading mt-3">
              A little care{" "}
              <span className="font-editorial italic font-normal text-[#164E41]">
                goes a long way.
              </span>
            </h2>
          </FadeIn>

          <StaggerGroup className="grid gap-6 md:grid-cols-3">
            {productGuides.map((product) => (
              <StaggerItem key={product.title}>
                <article className="flex h-full flex-col justify-between rounded-2xl border border-[#DCD8CC] bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#164E41]">
                  <div>
                    <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-xl bg-[#164E41] text-[#C8EB78]">
                      <ShieldCheck size={20} />
                    </div>

                    <h3 className="font-display text-2xl font-bold text-[#171B18]">
                      {product.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-[#5D635B]">
                      {product.description}
                    </p>
                  </div>

                  <p className="mt-6 border-t border-[#ECE8DC] pt-4 text-xs font-bold uppercase tracking-[0.12em] text-[#164E41]">
                    {product.label}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Routine reminder */}
      <section className="bg-[#164E41] px-4 py-20 text-white dark-grid-bg sm:px-6 md:py-24">
        <FadeIn className="container mx-auto max-w-4xl text-center">
          <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#C8EB78]/30 bg-[#C8EB78]/15 text-[#C8EB78]">
            <Clock size={24} />
          </div>

          <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#C8EB78]">
            A Gentle Reminder
          </p>

          <h2 className="font-display mt-3 text-4xl font-bold leading-tight md:text-6xl">
            Small changes.
            <br />
            <span className="font-editorial italic font-normal text-[#C8EB78]">
              Better routines.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/80 md:text-base">
            Your oral-care routine should work for you. Follow product
            directions, use your tools correctly and consult a dental
            professional if you have questions about your oral health.
          </p>

          <div className="mt-9">
            <LinkButton href="/shop" variant="lime" size="lg">
              Find Your Essentials
              <ArrowRight size={16} />
            </LinkButton>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
