import type { Metadata } from "next";
import {
  AlertCircle,
  ArrowRight,
  Headphones,
  PackageCheck,
  RefreshCw,
} from "lucide-react";
import {
  PolicyPageLayout,
  type PolicySectionItem,
} from "@/components/ui/PolicyLayout";
import { LinkButton } from "@/components/ui/Button";
import { FadeIn } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Returns & Refunds Policy",
  description:
    "Information about cancellations, return requests, replacements, and refunds at Bite Ritual.",
};

const policySections: PolicySectionItem[] = [
  {
    number: "01",
    title: "Return Eligibility",
    description:
      "Return eligibility will depend on the product condition, order details and the final return policy applicable to your purchase.",
    points: [
      "Products must meet the conditions specified in the final return policy.",
      "Certain hygiene-related products may have restrictions on returns once opened or used, subject to applicable law.",
      "Proof of purchase or a valid order number may be required.",
    ],
    note: "The eligible return period and exact product conditions must be confirmed before launch.",
  },
  {
    number: "02",
    title: "Damaged, Defective or Incorrect Products",
    description:
      "If you receive a product that is damaged, defective or different from what you ordered, please contact our support team.",
    points: [
      "Provide your order number and a description of the issue.",
      "Photographs of the product and packaging may help us assess the issue.",
      "Our team will review the information and communicate the next steps.",
    ],
    note: "The reporting window and resolution options are yet to be finalized.",
  },
  {
    number: "03",
    title: "Order Cancellation",
    description:
      "Eligible orders may be cancelled through the customer account before they progress beyond the permitted order stage.",
    points: [
      "Open your account and visit Order History.",
      "Select the order you want to cancel.",
      "Use the cancellation option if it is available for that order.",
    ],
    note: "Orders that have progressed to later fulfilment stages may not be eligible for cancellation.",
  },
  {
    number: "04",
    title: "Refund Processing",
    description:
      "Where a refund is applicable, the amount and processing method will depend on the order, payment method and approved resolution.",
    points: [
      "Refund eligibility will be assessed after the request is reviewed.",
      "Approved refunds will be processed using the applicable refund method.",
      "The expected processing time will be communicated once the refund procedure is finalized.",
    ],
    note: "Refund timelines and payment-method-specific procedures are yet to be confirmed.",
  },
  {
    number: "05",
    title: "Exchanges and Replacements",
    description:
      "Replacement or exchange requests will be reviewed based on product availability and the reason for the request.",
    points: [
      "Contact support with your order number.",
      "Explain whether the request concerns damage, a defect or an incorrect item.",
      "Our team will communicate the available resolution.",
    ],
    note: "Exchange and replacement conditions will be confirmed in the final policy.",
  },
];

export default function ReturnsPolicyPage() {
  return (
    <PolicyPageLayout
      eyebrow="Customer Care"
      indexLabel="RET"
      title="Returns &"
      highlight="Refunds."
      subtitle="Important information about cancellations, return requests, replacements and refunds."
      introIcon={<PackageCheck size={21} />}
      introTitle="We're here to help."
      introBody={
        <p>
          We want you to have a clear experience when shopping with us. This
          page outlines the return and refund process. Final eligibility
          conditions and timelines will be published once our policies are
          confirmed.
        </p>
      }
      sectionsEyebrow="Policy Details"
      sectionsTitle="Understand the process."
      sections={policySections}
      extraMiddle={
        <section className="border-y border-[#DCD8CC] bg-white px-4 py-14 sm:px-6">
          <FadeIn className="container mx-auto max-w-4xl">
            <div className="flex flex-col gap-5 rounded-2xl border border-[#252B26] bg-[#141815] p-6 text-[#F7F4EC] sm:flex-row sm:items-start sm:p-8">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#C8EB78] text-[#141815]">
                <AlertCircle size={20} />
              </div>

              <div>
                <h3 className="font-display text-2xl font-bold text-[#C8EB78]">
                  Important information
                </h3>

                <p className="mt-2.5 text-sm leading-7 text-white/80">
                  Nothing on this draft page should be treated as a finalized
                  return or refund commitment. The published policy must reflect
                  the actual business process and applicable consumer-protection
                  requirements.
                </p>
              </div>
            </div>
          </FadeIn>
        </section>
      }
      ctaIcon={<Headphones size={22} />}
      ctaEyebrow="Need Assistance?"
      ctaTitle="Let's resolve it together."
      ctaBody="Have an issue with an order or need clarification about a return? Reach out to our customer support team."
      ctaActions={
        <>
          <LinkButton href="/contact" variant="lime" size="lg">
            Contact Us
            <ArrowRight size={16} />
          </LinkButton>

          <LinkButton href="/account/orders" variant="outlineLight" size="lg">
            View Orders
            <RefreshCw size={15} />
          </LinkButton>
        </>
      }
    />
  );
}
