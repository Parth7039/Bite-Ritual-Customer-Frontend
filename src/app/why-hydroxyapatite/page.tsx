import type { Metadata } from "next";
import {
  ArrowRight,
  ArrowUpRight,
  Atom,
  BookOpen,
  Layers3,
  ShieldCheck,
} from "lucide-react";
import { EditorialHero } from "@/components/ui/EditorialHero";
import { LinkButton } from "@/components/ui/Button";
import {
  FadeIn,
  SlideIn,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Why Hydroxyapatite",
  description:
    "Understand hydroxyapatite, a biomimetic calcium phosphate mineral studied in modern oral care.",
};

const features = [
  {
    number: "01",
    icon: Layers3,
    title: "A mineral found in teeth",
    description:
      "Hydroxyapatite is a calcium phosphate mineral that makes up the main mineral component of tooth enamel and dentin.",
  },
  {
    number: "02",
    icon: Atom,
    title: "A biomimetic ingredient",
    description:
      "Biomimetic means designed to imitate or work in a way inspired by a natural biological structure. Hydroxyapatite used in oral care is designed with the mineral structure of teeth in mind.",
  },
  {
    number: "03",
    icon: ShieldCheck,
    title: "Studied in oral care",
    description:
      "Researchers have investigated hydroxyapatite in toothpaste and other oral-care formulations, including its potential role in enamel remineralisation and caries prevention.",
  },
];

export default function WhyHydroxyapatitePage() {
  return (
    <div className="bg-[#F7F4EC] text-[#171B18]">
      <EditorialHero
        theme="forest"
        eyebrow="Understanding The Ingredient"
        indexLabel="HAp"
        title={
          <>
            Meet hydroxyapatite.{" "}
            <span className="font-editorial italic font-normal text-[#C8EB78]">
              A mineral inspired by your teeth.
            </span>
          </>
        }
        description="An ingredient attracting attention in modern oral-care formulations. Here's what it is, why it matters and what research has explored so far."
      />

      {/* What is it */}
      <section className="relative z-10 -mt-8 px-4 pb-20 sm:px-6 md:pb-28">
        <div className="container mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <SlideIn direction="left">
            <div className="rounded-2xl border border-[#252B26] bg-[#141815] p-8 text-[#F7F4EC] shadow-2xl sm:p-11">
              <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.24em] text-[#C8EB78]">
                <span className="h-2 w-2 rounded-full bg-[#C8EB78]" />
                The Basics
              </p>

              <h2 className="font-display mt-4 text-4xl font-bold leading-[0.98] tracking-[-0.03em] sm:text-5xl">
                So, what exactly is{" "}
                <span className="font-editorial italic font-normal text-[#C8EB78]">
                  hydroxyapatite?
                </span>
              </h2>
            </div>
          </SlideIn>

          <SlideIn direction="right" delay={0.08}>
            <div className="space-y-5 rounded-2xl border border-[#DCD8CC] bg-white p-7 text-sm leading-8 text-[#5D635B] shadow-sm sm:p-10 md:text-base">
              <p>
                Hydroxyapatite is a naturally occurring calcium phosphate
                mineral. It is the principal mineral component of human tooth
                enamel and is also found in dentin and bones.
              </p>

              <p>
                In oral-care products, hydroxyapatite can be manufactured
                synthetically and incorporated into formulations such as
                toothpaste.
              </p>

              <p>
                Its similarity to the mineral structure of teeth is one reason
                researchers have studied its potential applications in everyday
                oral care.
              </p>
            </div>
          </SlideIn>
        </div>
      </section>

      {/* Feature cards */}
      <section className="border-y border-[#DCD8CC] bg-white px-4 py-20 sm:px-6 md:py-28">
        <div className="container mx-auto max-w-6xl">
          <FadeIn className="mb-14 max-w-2xl">
            <p className="section-label">
              <span className="h-2 w-2 rounded-full bg-[#164E41]" />
              Getting To Know The Ingredient
            </p>

            <h2 className="section-heading mt-4">
              Why is it{" "}
              <span className="font-editorial italic font-normal text-[#164E41]">
                being explored?
              </span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#5D635B] md:text-base">
              Its natural relationship with tooth mineral makes hydroxyapatite
              an interesting ingredient for oral-care research.
            </p>
          </FadeIn>

          <StaggerGroup className="grid gap-6 md:grid-cols-3">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              const isDark = idx === 1;

              return (
                <StaggerItem key={feature.title}>
                  <article
                    className={
                      isDark
                        ? "h-full rounded-2xl border border-[#141815] bg-[#141815] p-8 text-[#F7F4EC] transition-transform duration-300 hover:-translate-y-1.5"
                        : "h-full rounded-2xl border border-[#DCD8CC] bg-[#F7F4EC] p-8 text-[#171B18] transition-transform duration-300 hover:-translate-y-1.5"
                    }
                  >
                    <div className="flex items-center justify-between">
                      <div
                        className={
                          isDark
                            ? "flex h-12 w-12 items-center justify-center rounded-xl bg-[#C8EB78] text-[#141815]"
                            : "flex h-12 w-12 items-center justify-center rounded-xl bg-[#164E41] text-[#C8EB78]"
                        }
                      >
                        <Icon size={20} />
                      </div>
                      <span
                        className={
                          isDark
                            ? "font-display text-2xl font-bold text-[#C8EB78]"
                            : "font-display text-2xl font-bold text-[#164E41]"
                        }
                      >
                        {feature.number}
                      </span>
                    </div>

                    <h3 className="font-display mt-8 text-2xl font-bold tracking-tight">
                      {feature.title}
                    </h3>

                    <p
                      className={
                        isDark
                          ? "mt-3 text-sm leading-7 text-white/75"
                          : "mt-3 text-sm leading-7 text-[#5D635B]"
                      }
                    >
                      {feature.description}
                    </p>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* Research */}
      <section className="px-4 py-20 sm:px-6 md:py-28">
        <div className="container mx-auto grid max-w-6xl gap-10 md:grid-cols-[0.9fr_1.2fr] md:items-start">
          <FadeIn>
            <p className="section-label">
              <span className="h-2 w-2 rounded-full bg-[#164E41]" />
              What Does Research Say?
            </p>

            <h2 className="section-heading mt-4">
              Beyond the{" "}
              <span className="font-editorial italic font-normal text-[#164E41]">
                ingredient label.
              </span>
            </h2>
          </FadeIn>

          <FadeIn delay={0.08}>
            <div className="space-y-6 text-sm leading-8 text-[#5D635B] md:text-base">
              <p>
                Published research has investigated hydroxyapatite toothpaste in
                relation to enamel remineralisation and the prevention of dental
                caries.
              </p>

              <p>
                A 2024 systematic review and meta-analysis in the Journal of
                Dentistry examined clinical and in-situ studies involving
                hydroxyapatite-based oral-care products. The authors reported
                expanding evidence for its potential role in caries prevention.
              </p>

              <p>
                However, formulations, concentrations and study designs differ.
                Research on an ingredient should not be interpreted as proof
                that every product containing it delivers the same results.
              </p>

              <div className="rounded-2xl border border-[#252B26] bg-[#141815] p-6 text-[#F7F4EC]">
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#C8EB78]">
                  Published Literature Reference
                </p>
                <p className="font-display mt-2 text-2xl font-bold text-white">
                  Journal of Dentistry (2024) — Systematic Review &amp;
                  Meta-Analysis
                </p>
                <a
                  href="https://pubmed.ncbi.nlm.nih.gov/39471896/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-4 inline-flex items-center gap-2 rounded-full bg-[#C8EB78] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.1em] text-[#141815] transition hover:bg-[#D7F396]"
                >
                  <span>Read on PubMed</span>
                  <ArrowUpRight
                    size={15}
                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Important note */}
      <section className="bg-[#164E41] px-4 py-16 text-white dark-grid-bg sm:px-6 md:py-20">
        <FadeIn className="container mx-auto max-w-4xl text-center">
          <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#C8EB78]/30 bg-[#C8EB78]/15 text-[#C8EB78]">
            <BookOpen size={24} />
          </div>

          <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
            Informed choices matter.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-white/80 md:text-base">
            Hydroxyapatite is one of several ingredients studied in oral care.
            Choosing an oral-care product should take its complete formulation,
            directions for use and your individual dental needs into account.
            Speak with your dentist about the option most appropriate for you.
          </p>
        </FadeIn>
      </section>

      {/* CTA */}
      <section className="px-4 py-20 text-center sm:px-6 md:py-24">
        <FadeIn className="container mx-auto max-w-3xl">
          <p className="section-label justify-center">
            <span className="h-2 w-2 rounded-full bg-[#164E41]" />
            Keep Exploring
          </p>

          <h2 className="section-heading mt-4">
            Knowledge is part of{" "}
            <span className="font-editorial italic font-normal text-[#164E41]">
              a better routine.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#5D635B]">
            Explore the collection and learn more about everyday oral-care
            essentials.
          </p>

          <div className="mt-9">
            <LinkButton href="/shop" variant="charcoal" size="lg">
              Explore the collection
              <ArrowRight size={16} />
            </LinkButton>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
