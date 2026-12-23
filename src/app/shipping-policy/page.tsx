import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Headphones, MapPin, Package, Truck } from "lucide-react";
import {
  PolicyPageLayout,
  type PolicySectionItem,
} from "@/components/ui/PolicyLayout";
import { LinkButton } from "@/components/ui/Button";
import { FadeIn } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Shipping Policy",
  description:
    "Clear information about how Bite Ritual orders are processed, shipped, and delivered.",
};

const shippingSections: PolicySectionItem[] = [
  {
    number: "01",
    title: "Order Processing",
    description:
      "Once an order is successfully placed, its details are recorded in our system. Orders are then reviewed and prepared for dispatch.",
    note: "The exact order processing time and dispatch schedule will be confirmed before launch.",
  },
  {
    number: "02",
    title: "Delivery Locations",
    description:
      "Delivery availability depends on the serviceable locations supported by our shipping partners. Available delivery options will be shown during checkout.",
    note: "Our final list of serviceable PIN codes and delivery regions is yet to be confirmed.",
  },
  {
    number: "03",
    title: "Shipping Charges",
    description:
      "Applicable shipping charges, if any, will be displayed during checkout before you place your order.",
    note: "Shipping fees and any free-shipping threshold will be announced once finalized.",
  },
  {
    number: "04",
    title: "Delivery Timelines",
    description:
      "Delivery estimates may vary depending on your location, courier availability, weather conditions and other logistical factors.",
    note: "Estimated delivery timelines will be published once courier arrangements are finalized.",
  },
  {
    number: "05",
    title: "Order Tracking",
    description:
      "Where tracking information is available, customers can sign in to their account and view their order details and the latest available tracking updates.",
    note: "Tracking availability depends on the shipment and courier integration.",
  },
  {
    number: "06",
    title: "Delivery Issues",
    description:
      "If your order is delayed, marked as delivered but not received, or arrives with an issue, please contact our support team with your order number.",
    note: "Our team will review the available order and shipment information to assist you.",
  },
];

export default function ShippingPolicyPage() {
  return (
    <PolicyPageLayout
      eyebrow="Delivery Information"
      indexLabel="SHIP"
      title="Shipping"
      highlight="Policy."
      subtitle="Clear information about how orders are processed, shipped and delivered to your doorstep."
      introIcon={<Package size={21} />}
      introTitle="Your order, handled with care."
      introBody={
        <p>
          We aim to make the ordering and delivery experience straightforward.
          The sections below explain our shipping process. Final operational
          details will be published once our delivery arrangements are
          confirmed.
        </p>
      }
      sectionsEyebrow="Shipping Guidelines"
      sectionsTitle="Everything you need to know."
      sections={shippingSections}
      extraMiddle={
        <section className="border-y border-[#DCD8CC] bg-white px-4 py-16 sm:px-6 md:py-20">
          <FadeIn className="container mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-[#DCD8CC] bg-[#F7F4EC] p-7">
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[#164E41] text-[#C8EB78]">
                <MapPin size={20} />
              </div>

              <h3 className="font-display text-2xl font-bold text-[#171B18]">
                Check your delivery details
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#5D635B]">
                Please ensure your delivery address, PIN code and contact number
                are accurate when placing an order. Incorrect information may
                affect delivery.
              </p>
            </div>

            <div className="rounded-2xl border border-[#252B26] bg-[#141815] p-7 text-[#F7F4EC]">
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[#C8EB78] text-[#141815]">
                <Truck size={20} />
              </div>

              <h3 className="font-display text-2xl font-bold text-white">
                Delivery updates
              </h3>

              <p className="mt-3 text-sm leading-7 text-white/75">
                Check your account&apos;s Order History for available order
                status and tracking updates after placing an order.
              </p>

              <Link
                href="/account/orders"
                className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#C8EB78] hover:underline"
              >
                View your orders
                <ArrowRight size={14} />
              </Link>
            </div>
          </FadeIn>
        </section>
      }
      ctaIcon={<Headphones size={22} />}
      ctaEyebrow="Need Assistance?"
      ctaTitle="We're here to help."
      ctaBody="Have a question about your delivery or an existing order? Get in touch with our support team."
      ctaActions={
        <LinkButton href="/contact" variant="lime" size="lg">
          Contact Us
          <ArrowRight size={16} />
        </LinkButton>
      }
    />
  );
}
