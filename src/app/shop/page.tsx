
import type { Metadata } from "next";
import ProductCatalog from "@/components/shop/ProductCatalog";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Explore our collection of everyday oral-care essentials.",
};

export default function ShopPage() {
  return (
    <>
      <section className="bg-[#f7f4ec] py-20 sm:py-24">
        <div className="container text-center">
          <p className="section-label">THE COLLECTION</p>

          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-[#164e41] sm:text-6xl">
            Shop oral care.
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-[#777d75]">
            Discover thoughtfully selected essentials for your everyday
            oral-care routine.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <ProductCatalog />
      </section>
    </>
  );
}
