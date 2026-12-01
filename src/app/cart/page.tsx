
import type { Metadata } from "next";
import CartContent from "@/components/cart/CartContent";

export const metadata: Metadata = {
  title: "Your Cart",
  description: "Review the products in your shopping cart.",
};

export default function CartPage() {
  return (
    <section className="bg-white">
      <CartContent />
    </section>
  );
}
