
import {
  FeaturedProducts,
  BrandIntroduction,
  BenefitsSection,
  StarterKitSection,
  FAQPreview,
} from "@/components/home/HomeSections";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#f7f4ec]">
        <div className="container grid min-h-[600px] items-center gap-12 py-20 lg:grid-cols-2">
          <div className="max-w-xl">
            <p className="section-label">
              A FRESH PERSPECTIVE ON ORAL CARE
            </p>

            <h1 className="mt-6 text-5xl font-semibold leading-[1.12] tracking-tight text-[#164e41] sm:text-6xl lg:text-7xl">
              Small changes.
              <br />
              Better routines.
            </h1>

            <p className="mt-7 max-w-md text-base leading-8 text-[#777d75]">
              Discover a thoughtful collection of everyday oral-care
              essentials, designed to make exploring your routine simpler.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a href="#featured" className="primary-button">
                Explore the collection
              </a>

              <a href="#our-story" className="secondary-button">
                Get to know us
              </a>
            </div>

            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-xs font-medium tracking-wider text-[#777d75]">
              <span>THOUGHTFUL ESSENTIALS</span>
              <span>EVERYDAY ROUTINES</span>
            </div>
          </div>

          <div className="relative flex min-h-[420px] items-center justify-center overflow-hidden rounded-[2rem] bg-[#d9e5d5]">
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-[#164e41]/10" />
            <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full border border-[#164e41]/10" />

            <div className="relative flex items-center gap-4">
              <div className="flex h-56 w-36 -rotate-6 items-center justify-center rounded-xl bg-[#fffdf6] p-4 shadow-xl">
                <div className="text-center">
                  <span className="text-[9px] tracking-widest text-[#164e41]">
                    CLEAN ORAL CARE
                  </span>
                  <div className="my-6 text-3xl text-[#164e41]">✳</div>
                  <p className="text-sm font-semibold text-[#292d29]">
                    DAILY
                    <br />
                    ESSENTIALS
                  </p>
                </div>
              </div>

              <div className="flex h-48 w-32 rotate-6 items-center justify-center rounded-xl bg-[#164e41] p-4 shadow-xl">
                <div className="text-center text-white">
                  <span className="text-[9px] tracking-widest">
                    CLEAN ORAL CARE
                  </span>
                  <div className="my-5 text-3xl">✳</div>
                  <p className="text-sm font-semibold">
                    A BETTER
                    <br />
                    ROUTINE
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute bottom-5 left-5 rounded-full bg-white/80 px-4 py-2 text-xs tracking-wider text-[#164e41]">
              EVERYDAY, RECONSIDERED
            </div>
          </div>
        </div>
      </section>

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
