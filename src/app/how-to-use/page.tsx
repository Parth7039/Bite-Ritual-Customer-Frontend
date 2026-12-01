
import Link from "next/link";
import {
  ArrowRight,
  Droplets,
  Sparkles,
  Brush,
  CheckCircle2,
  Clock,
  ShieldCheck,
} from "lucide-react";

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
    <main className="bg-[#F7F4EC] text-[#292D29]">
      {/* Hero */}
      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto max-w-5xl text-center">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#164E41]">
            Your Daily Routine
          </p>

          <h1 className="mx-auto max-w-4xl text-4xl font-medium leading-tight tracking-tight md:text-6xl">
            Better habits begin with
            <span className="text-[#164E41]"> simple steps.</span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-[#777D75] md:text-lg">
            A thoughtful oral-care routine does not need to be complicated.
            Learn how to incorporate your everyday essentials into a
            consistent routine.
          </p>

          <div className="mt-9 flex justify-center">
            <Link
              href="/shop"
              className="inline-flex items-center gap-3 rounded-full bg-[#164E41] px-7 py-4 text-sm font-medium !text-white transition hover:bg-[#103D33]"
            >
              Explore Products
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* Routine */}
      <section className="bg-white px-6 py-20 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 max-w-2xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#164E41]">
              The Everyday Essentials
            </p>

            <h2 className="text-3xl font-medium tracking-tight md:text-4xl">
              Four simple steps to build your routine.
            </h2>

            <p className="mt-5 leading-7 text-[#777D75]">
              Use this as a general routine guide. Always follow the
              directions supplied with each product.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {routineSteps.map((step) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.number}
                  className="rounded-3xl border border-[#E8E9E2] bg-[#F7F4EC] p-8 transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="mb-7 flex items-center justify-between">
                    <span className="text-sm font-medium tracking-widest text-[#164E41]">
                      STEP {step.number}
                    </span>

                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#D9E5D5] text-[#164E41]">
                      <Icon size={22} />
                    </div>
                  </div>

                  <h3 className="text-xl font-medium">{step.title}</h3>

                  <p className="mt-4 text-sm leading-7 text-[#777D75]">
                    {step.description}
                  </p>

                  <p className="mt-5 border-t border-[#E0E2D9] pt-4 text-xs leading-6 text-[#777D75]">
                    {step.note}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Product guides */}
      <section className="px-6 py-20 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#164E41]">
              Know Your Essentials
            </p>

            <h2 className="text-3xl font-medium tracking-tight md:text-4xl">
              A little care goes a long way.
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {productGuides.map((product) => (
              <div
                key={product.title}
                className="rounded-3xl border border-[#E2E4DC] bg-white p-8"
              >
                <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-full bg-[#D9E5D5] text-[#164E41]">
                  <ShieldCheck size={21} />
                </div>

                <h3 className="text-xl font-medium">{product.title}</h3>

                <p className="mt-4 text-sm leading-7 text-[#777D75]">
                  {product.description}
                </p>

                <p className="mt-6 text-xs font-medium text-[#164E41]">
                  {product.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Routine reminder */}
      <section className="bg-[#164E41] px-6 py-20 text-white md:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-white/10">
            <Clock size={26} />
          </div>

          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#D9E5D5]">
            A Gentle Reminder
          </p>

          <h2 className="text-3xl font-medium leading-tight md:text-5xl">
            Small changes.
            <br />
            Better routines.
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/75 md:text-base">
            Your oral-care routine should work for you. Follow product
            directions, use your tools correctly and consult a dental
            professional if you have questions about your oral health.
          </p>

          <Link
            href="/shop"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#F7F4EC] px-7 py-4 text-sm font-medium !text-black transition hover:bg-white"
          >
            Find Your Essentials
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}
