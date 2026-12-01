
import Link from "next/link";
import {
  ArrowRight,
  FlaskConical,
  Leaf,
  Search,
  ShieldCheck,
} from "lucide-react";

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
    <main className="bg-[#f7f4ec] text-[#292d29]">
      {/* Hero */}
      <section className="bg-[#164e41] px-6 py-24 text-white md:py-32">
        <div className="container mx-auto max-w-5xl text-center">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-white/65">
            What's inside matters
          </p>

          <h1 className="mx-auto max-w-4xl text-4xl font-medium leading-tight md:text-6xl">
            Know what goes into your everyday essentials.
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-white/75 md:text-lg">
            We believe product information should be clear,
            understandable and based on verified details.
            Explore our approach to ingredients and materials.
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="container mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-2 md:items-center md:py-24">
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#777d75]">
            Our approach
          </p>

          <h2 className="text-3xl font-medium leading-tight text-[#164e41] md:text-4xl">
            Transparency starts with the details.
          </h2>
        </div>

        <div className="space-y-5 text-sm leading-8 text-[#777d75] md:text-base">
          <p>
            An ingredient list is more than a collection of
            names. Understanding a product means knowing
            its ingredients, materials and intended use.
          </p>

          <p>
            Our goal is to make this information easier to
            explore, so customers can make informed choices
            about their everyday oral-care routine.
          </p>
        </div>
      </section>

      {/* Product information */}
      <section className="bg-[#e9eee5] px-6 py-20 md:py-28">
        <div className="container mx-auto max-w-6xl">
          <div className="mb-12 max-w-2xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#777d75]">
              Product information
            </p>

            <h2 className="text-3xl font-medium text-[#164e41] md:text-4xl">
              A closer look at our collection.
            </h2>

            <p className="mt-5 text-sm leading-7 text-[#777d75]">
              Product-specific ingredient and material
              information will be published as final
              specifications are verified.
            </p>
          </div>

          <div className="space-y-5">
            {productSections.map((product) => (
              <article
                key={product.number}
                className="grid gap-6 rounded-2xl border border-[#d6dfd2] bg-[#f7f4ec] p-7 md:grid-cols-[90px_1fr_auto] md:items-center md:p-9"
              >
                <span className="text-3xl font-light text-[#a1b29d]">
                  {product.number}
                </span>

                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#777d75]">
                    {product.subtitle}
                  </p>

                  <h3 className="text-xl font-medium text-[#164e41] md:text-2xl">
                    {product.title}
                  </h3>

                  <p className="mt-3 max-w-2xl text-sm leading-7 text-[#777d75]">
                    {product.description}
                  </p>
                </div>

                <span className="inline-flex w-fit rounded-full border border-[#d6dfd2] px-4 py-2 text-xs text-[#777d75]">
                  {product.status}
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="container mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <Leaf size={30} className="mx-auto mb-5 text-[#164e41]" />

          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#777d75]">
            What we value
          </p>

          <h2 className="text-3xl font-medium text-[#164e41] md:text-4xl">
            Information you can understand.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {principles.map((principle) => {
            const Icon = principle.icon;

            return (
              <article
                key={principle.title}
                className="rounded-2xl border border-[#e1e0d5] bg-white/60 p-8"
              >
                <Icon size={25} className="mb-6 text-[#164e41]" />

                <h3 className="text-xl font-medium text-[#164e41]">
                  {principle.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#777d75]">
                  {principle.description}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#164e41] px-6 py-20 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-white/65">
            Explore further
          </p>

          <h2 className="text-3xl font-medium md:text-4xl">
            Better routines begin with understanding.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/75">
            Discover the products and learn how they fit
            into your everyday oral-care routine.
          </p>

          <Link
            href="/shop"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#f7f4ec] px-8 py-4 text-sm font-semibold text-[#164e41] transition hover:bg-white"
          >
            Explore the collection
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}
