import type { Metadata } from "next";
import { ArrowRight, FlaskConical, Leaf, Search, ShieldCheck } from "lucide-react";
import { EditorialHero } from "@/components/ui/EditorialHero";
import { Badge } from "@/components/ui/Badge";
import { LinkButton } from "@/components/ui/Button";
import {
  FadeIn,
  SlideIn,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Ingredients & Materials",
  description:
    "Explore Bite Ritual's transparent approach to oral-care ingredients and materials.",
};

const productSections = [
  {
    number: "01",
    title: "Toothpaste Tablets",
    subtitle: "Understanding the formulation",
    description:
      "The ingredient list, ingredient functions and formulation details for our toothpaste tablets will be published here after the final product specifications are confirmed.",
    status: "Ingredient list pending verification",
  },
  {
    number: "02",
    title: "Bamboo Toothbrush",
    subtitle: "Understanding the materials",
    description:
      "Details about the bamboo source, bristle material, product construction and care instructions will be added once the final material specifications are available.",
    status: "Material specifications pending",
  },
  {
    number: "03",
    title: "Reusable Tongue Scraper",
    subtitle: "Understanding the materials",
    description:
      "The exact material composition, care instructions and product specifications will be published after confirmation from the product supplier.",
    status: "Material specifications pending",
  },
];

const principles = [
  {
    icon: Search,
    title: "Clarity",
    description:
      "We want customers to be able to understand what goes into the products they choose.",
  },
  {
    icon: FlaskConical,
    title: "Verified information",
    description:
      "Ingredient names, functions and material specifications should be based on confirmed product documentation.",
  },
  {
    icon: ShieldCheck,
    title: "Responsible claims",
    description:
      "We aim to communicate product information accurately without making claims that have not been substantiated.",
  },
];

export default function IngredientsPage() {
  return (
    <div className="bg-[#F7F4EC] text-[#171B18]">
      <EditorialHero
        theme="charcoal"
        eyebrow="What's Inside Matters"
        indexLabel="ING"
        title={
          <>
            Know what goes into{" "}
            <span className="font-editorial italic font-normal text-[#C8EB78]">
              your everyday essentials.
            </span>
          </>
        }
        description="We believe product information should be clear, understandable and based on verified details. Explore our approach to ingredients and materials."
      />

      {/* Overlapping Intro */}
      <section className="relative z-10 -mt-8 px-4 pb-20 sm:px-6 md:pb-24">
        <div className="container mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <SlideIn direction="left">
            <div className="rounded-2xl border border-[#2C6B5B] bg-[#164E41] p-8 text-[#F7F4EC] shadow-2xl sm:p-11">
              <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.24em] text-[#C8EB78]">
                <span className="h-2 w-2 rounded-full bg-[#C8EB78]" />
                Our Approach
              </p>

              <h2 className="font-display mt-4 text-4xl font-bold leading-[0.98] tracking-[-0.03em] sm:text-5xl">
                Transparency starts{" "}
                <span className="font-editorial italic font-normal text-[#C8EB78]">
                  with the details.
                </span>
              </h2>
            </div>
          </SlideIn>

          <SlideIn direction="right" delay={0.08}>
            <div className="space-y-5 rounded-2xl border border-[#DCD8CC] bg-white p-7 text-sm leading-8 text-[#5D635B] shadow-sm sm:p-10 md:text-base">
              <p>
                An ingredient list is more than a collection of names.
                Understanding a product means knowing its ingredients, materials
                and intended use.
              </p>

              <p>
                Our goal is to make this information easier to explore, so
                customers can make informed choices about their everyday
                oral-care routine.
              </p>
            </div>
          </SlideIn>
        </div>
      </section>

      {/* Product specifications */}
      <section className="border-y border-[#252B26] bg-[#141815] px-4 py-20 text-[#F7F4EC] dark-grid-bg sm:px-6 md:py-28">
        <div className="container mx-auto max-w-6xl">
          <FadeIn className="mb-12 max-w-2xl">
            <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.24em] text-[#C8EB78]">
              <span className="h-2 w-2 rounded-full bg-[#C8EB78]" />
              Product Information
            </p>

            <h2 className="font-display mt-3 text-3xl font-bold tracking-[-0.03em] text-white md:text-5xl">
              A closer look at{" "}
              <span className="font-editorial italic font-normal text-[#C8EB78]">
                our collection.
              </span>
            </h2>

            <p className="mt-4 text-sm leading-7 text-white/75">
              Product-specific ingredient and material information will be
              published as final specifications are verified.
            </p>
          </FadeIn>

          <StaggerGroup className="space-y-4">
            {productSections.map((product) => (
              <StaggerItem key={product.number}>
                <article className="grid gap-6 rounded-2xl border border-white/12 bg-[#1B221D] p-7 transition hover:border-[#C8EB78]/50 md:grid-cols-[84px_1fr_auto] md:items-center md:p-9">
                  <span className="font-display text-4xl font-bold text-[#C8EB78]">
                    {product.number}
                  </span>

                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/60">
                      {product.subtitle}
                    </p>

                    <h3 className="font-display mt-1.5 text-2xl font-bold text-white md:text-3xl">
                      {product.title}
                    </h3>

                    <p className="mt-3 max-w-2xl text-sm leading-7 text-white/75">
                      {product.description}
                    </p>
                  </div>

                  <Badge variant="gold" className="w-fit normal-case tracking-normal">
                    {product.status}
                  </Badge>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Principles */}
      <section className="px-4 py-20 sm:px-6 md:py-28">
        <div className="container mx-auto max-w-6xl">
          <FadeIn className="mx-auto mb-14 max-w-2xl text-center">
            <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#164E41] text-[#C8EB78]">
              <Leaf size={21} />
            </div>

            <p className="section-label justify-center">
              <span className="h-2 w-2 rounded-full bg-[#164E41]" />
              What We Value
            </p>

            <h2 className="section-heading mt-3">
              Information you{" "}
              <span className="font-editorial italic font-normal text-[#164E41]">
                can understand.
              </span>
            </h2>
          </FadeIn>

          <StaggerGroup className="grid gap-6 md:grid-cols-3">
            {principles.map((principle) => {
              const Icon = principle.icon;

              return (
                <StaggerItem key={principle.title}>
                  <article className="h-full rounded-2xl border border-[#DCD8CC] bg-white p-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#164E41]">
                    <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-xl bg-[#164E41] text-[#C8EB78]">
                      <Icon size={20} />
                    </div>

                    <h3 className="font-display text-2xl font-bold text-[#171B18]">
                      {principle.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-[#5D635B]">
                      {principle.description}
                    </p>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#164E41] px-4 py-20 text-center text-white dark-grid-bg sm:px-6">
        <FadeIn className="container mx-auto max-w-3xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#C8EB78]">
            Explore Further
          </p>

          <h2 className="font-display mt-3 text-3xl font-bold md:text-5xl">
            Better routines begin{" "}
            <span className="font-editorial italic font-normal text-[#C8EB78]">
              with understanding.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/80">
            Discover the products and learn how they fit into your everyday
            oral-care routine.
          </p>

          <div className="mt-9">
            <LinkButton href="/shop" variant="lime" size="lg">
              Explore the collection
              <ArrowRight size={16} />
            </LinkButton>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
