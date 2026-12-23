import type { Metadata } from "next";
import ProductCatalog from "@/components/shop/ProductCatalog";
import { EditorialHero } from "@/components/ui/EditorialHero";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Explore our collection of everyday oral-care essentials.",
};

export default function ShopPage() {
  return (
    <>
      <EditorialHero
        theme="charcoal"
        eyebrow="The Collection"
        indexLabel="SHOP"
        title={
          <>
            Shop{" "}
            <span className="font-editorial italic font-normal text-[#C8EB78]">
              oral care.
            </span>
          </>
        }
        description="Discover thoughtfully selected essentials for your everyday oral-care routine."
      />

      <section className="section-padding bg-[#F7F4EC]">
        <ProductCatalog />
      </section>
    </>
  );
}
