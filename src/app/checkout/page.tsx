import type { Metadata } from "next";
import CheckoutContent from "@/components/checkout/CheckoutContent";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Confirm your delivery details and place your Bite Ritual order.",
};

export default function CheckoutPage() {
  return <CheckoutContent />;
}
