
import Link from "next/link";
import {
  ArrowRight,
  Atom,
  BookOpen,
  Layers3,
  ShieldCheck,
} from "lucide-react";

const features = [
  {
    icon: Layers3,
    title: "A mineral found in teeth",
    description:
      "Hydroxyapatite is a calcium phosphate mineral that makes up the main mineral component of tooth enamel and dentin.",
  },
  {
    icon: Atom,
    title: "A biomimetic ingredient",
    description:
      "Biomimetic means designed to imitate or work in a way inspired by a natural biological structure. Hydroxyapatite used in oral care is designed with the mineral structure of teeth in mind.",
  },
  {
    icon: ShieldCheck,
    title: "Studied in oral care",
    description:
      "Researchers have investigated hydroxyapatite in toothpaste and other oral-care formulations, including its potential role in enamel remineralisation and caries prevention.",
  },
];

export default function WhyHydroxyapatitePage() {
  return (
    <main className="bg-[#f7f4ec] text-[#292d29]">
      {/* Hero */}
      <section className="bg-[#164e41] px-6 py-24 text-white md:py-32">
        <div className="container mx-auto max-w-5xl text-center">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-white/65">
            Understanding the ingredient
          </p>

          <h1 className="mx-auto max-w-4xl text-4xl font-medium leading-tight md:text-6xl">
            Meet hydroxyapatite.
            <br />
            A mineral inspired by your teeth.
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-white/75 md:text-lg">
            An ingredient attracting attention in modern oral-care
            formulations. Here's what it is, why it matters and
            what research has explored so far.
          </p>
        </div>
      </section>

      {/* What is it */}
      <section className="container mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-2 md:items-center md:py-28">
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#777d75]">
            The basics
          </p>

          <h2 className="text-3xl font-medium leading-tight text-[#164e41] md:text-4xl">
            So, what exactly is hydroxyapatite?
          </h2>
        </div>

        <div className="space-y-5 text-sm leading-8 text-[#777d75] md:text-base">
          <p>
            Hydroxyapatite is a naturally occurring calcium
            phosphate mineral. It is the principal mineral
            component of human tooth enamel and is also found
            in dentin and bones.
          </p>

          <p>
            In oral-care products, hydroxyapatite can be
            manufactured synthetically and incorporated into
            formulations such as toothpaste.
          </p>

          <p>
            Its similarity to the mineral structure of teeth
            is one reason researchers have studied its
            potential applications in everyday oral care.
          </p>
        </div>
      </section>

      {/* Feature cards */}
      <section className="bg-[#e9eee5] px-6 py-20 md:py-28">
        <div className="container mx-auto max-w-6xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#777d75]">
              Getting to know the ingredient
            </p>

            <h2 className="text-3xl font-medium text-[#164e41] md:text-4xl">
              Why is it being explored?
            </h2>

            <p className="mt-5 text-sm leading-7 text-[#777d75] md:text-base">
              Its natural relationship with tooth mineral
              makes hydroxyapatite an interesting ingredient
              for oral-care research.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <article
                  key={feature.title}
                  className="rounded-2xl border border-[#d6dfd2] bg-[#f7f4ec] p-8"
                >
                  <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-full bg-[#164e41] text-white">
                    <Icon size={21} />
                  </div>

                  <h3 className="text-xl font-medium text-[#164e41]">
                    {feature.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[#777d75]">
                    {feature.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Research */}
      <section className="container mx-auto max-w-5xl px-6 py-20 md:py-28">
        <div className="grid gap-10 md:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#777d75]">
              What does research say?
            </p>

            <h2 className="text-3xl font-medium leading-tight text-[#164e41] md:text-4xl">
              Beyond the ingredient label.
            </h2>
          </div>

          <div className="space-y-6 text-sm leading-8 text-[#777d75] md:text-base">
            <p>
              Published research has investigated hydroxyapatite
              toothpaste in relation to enamel remineralisation
              and the prevention of dental caries.
            </p>

            <p>
              A 2024 systematic review and meta-analysis in
              the Journal of Dentistry examined clinical and
              in-situ studies involving hydroxyapatite-based
              oral-care products. The authors reported
              expanding evidence for its potential role in
              caries prevention.
            </p>

            <p>
              However, formulations, concentrations and study
              designs differ. Research on an ingredient should
              not be interpreted as proof that every product
              containing it delivers the same results.
            </p>

            <a
              href="https://pubmed.ncbi.nlm.nih.gov/39471896/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-semibold text-[#164e41] transition hover:gap-3"
            >
              Read the published research
              <ArrowRight size={17} />
            </a>
          </div>
        </div>
      </section>

      {/* Important note */}
      <section className="bg-[#164e41] px-6 py-16 text-white md:py-20">
        <div className="container mx-auto max-w-4xl text-center">
          <BookOpen size={30} className="mx-auto mb-6 text-white/80" />

          <h2 className="text-2xl font-medium md:text-3xl">
            Informed choices matter.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-white/75 md:text-base">
            Hydroxyapatite is one of several ingredients
            studied in oral care. Choosing an oral-care
            product should take its complete formulation,
            directions for use and your individual dental
            needs into account. Speak with your dentist
            about the option most appropriate for you.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto max-w-5xl px-6 py-20 text-center md:py-24">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#777d75]">
          Keep exploring
        </p>

        <h2 className="text-3xl font-medium text-[#164e41] md:text-4xl">
          Knowledge is part of a better routine.
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#777d75]">
          Explore the collection and learn more about
          everyday oral-care essentials.
        </p>

        <Link
          href="/shop"
          className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#164e41] px-8 py-4 text-sm font-semibold !text-white transition hover:bg-[#103b32]"
        >
          Explore the collection
          <ArrowRight size={17} />
        </Link>
      </section>
    </main>
  );
}
