import type { Metadata } from "next";
import CartContent from "@/components/cart/CartContent";

export const metadata: Metadata = {
  title: "Your Cart",
  description: "Review the products in your shopping cart.",
};

export default function CartPage() {
  return (
    <section className="min-h-[70vh] bg-[#F7F4EC]">
      <CartContent />
    </section>
  );
}
