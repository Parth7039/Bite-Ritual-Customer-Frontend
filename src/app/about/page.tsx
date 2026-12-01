
import Link from "next/link";
import { ArrowRight, Leaf, Sparkles, Heart } from "lucide-react";

const principles = [
  {
    icon: Sparkles,
    title: "Thoughtful essentials",
    description:
      "Everyday oral care should feel simple. We focus on products designed to fit naturally into daily routines.",
  },
  {
    icon: Leaf,
    title: "A conscious approach",
    description:
      "We believe everyday choices matter. Our approach considers not only the products we use, but also the resources and packaging behind them.",
  },
  {
    icon: Heart,
    title: "Care made simple",
    description:
      "Good routines don't need to be complicated. We want to make exploring and maintaining everyday oral care more approachable.",
  },
];

export default function AboutPage() {
  return (
    <main className="bg-[#f7f4ec] text-[#292d29]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#164e41] px-6 py-24 text-white md:py-32">
        <div className="container mx-auto max-w-5xl text-center">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-white/65">
            Our Story
          </p>

          <h1 className="mx-auto max-w-4xl text-4xl font-medium leading-tight tracking-tight md:text-6xl">
            A fresh perspective on everyday oral care.
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-white/75 md:text-lg">
            We believe everyday essentials deserve more thought.
            Our approach is built around simpler routines,
            considered products and a more conscious way
            of looking after your oral care.
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="container mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-2 md:items-center md:py-28">
        <div>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#777d75]">
            The idea behind CLEAN
          </p>

          <h2 className="text-3xl font-medium leading-tight text-[#164e41] md:text-4xl">
            Small changes.
            <br />
            Better routines.
          </h2>
        </div>

        <div className="space-y-5 text-sm leading-8 text-[#777d75] md:text-base">
          <p>
            Oral care is part of everyday life, yet the products
            and habits behind it are often taken for granted.
          </p>

          <p>
            CLEAN ORAL CARE is built around a simple idea:
            make everyday oral care more thoughtful, more
            approachable and easier to make part of your routine.
          </p>

          <p>
            From exploring alternative formats to rethinking
            everyday essentials, we want to encourage a more
            considered approach to daily care.
          </p>
        </div>
      </section>

      {/* Principles */}
      <section className="bg-[#e9eee5] px-6 py-20 md:py-28">
        <div className="container mx-auto max-w-6xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#777d75]">
              What guides us
            </p>

            <h2 className="text-3xl font-medium text-[#164e41] md:text-4xl">
              A little more thought in every routine.
            </h2>

            <p className="mt-5 text-sm leading-7 text-[#777d75] md:text-base">
              The principles behind how we think about everyday oral care.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {principles.map((principle) => {
              const Icon = principle.icon;

              return (
                <div
                  key={principle.title}
                  className="rounded-2xl border border-[#d6dfd2] bg-[#f7f4ec] p-8"
                >
                  <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-full bg-[#164e41] text-white">
                    <Icon size={21} />
                  </div>

                  <h3 className="text-xl font-medium text-[#164e41]">
                    {principle.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-[#777d75]">
                    {principle.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="container mx-auto max-w-5xl px-6 py-20 text-center md:py-28">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#777d75]">
          Explore the collection
        </p>

        <h2 className="text-3xl font-medium text-[#164e41] md:text-4xl">
          Make room for a better everyday routine.
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#777d75]">
          Discover our range of everyday oral-care essentials
          and find what fits your routine.
        </p>

        <Link
          href="/shop"
          className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#164e41] px-8 py-4 text-sm font-semibold !text-white transition hover:bg-[#103b32]"
        >
          Explore the shop
          <ArrowRight size={17} />
        </Link>
      </section>
    </main>
  );
}
