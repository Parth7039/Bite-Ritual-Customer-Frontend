
import Link from "next/link";
import {
  ArrowRight,
  PackageCheck,
  RefreshCw,
  Wallet,
  AlertCircle,
  Headphones,
} from "lucide-react";

const policySections = [
  {
    number: "01",
    title: "Return Eligibility",
    description:
      "Return eligibility will depend on the product condition, order details and the final return policy applicable to your purchase.",
    details: [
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
    details: [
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
    details: [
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
    details: [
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
    details: [
      "Contact support with your order number.",
      "Explain whether the request concerns damage, a defect or an incorrect item.",
      "Our team will communicate the available resolution.",
    ],
    note: "Exchange and replacement conditions will be confirmed in the final policy.",
  },
];

export default function ReturnsPolicyPage() {
  return (
    <main className="bg-[#F7F4EC] text-[#292D29]">
      {/* Hero */}
      <section className="px-6 py-20 text-center md:py-28">
        <div className="mx-auto max-w-4xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#164E41]">
            Customer Care
          </p>

          <h1 className="text-4xl font-medium tracking-tight md:text-6xl">
            Returns &
            <span className="text-[#164E41]"> Refunds.</span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-[#777D75] md:text-lg">
            Important information about cancellations, return requests,
            replacements and refunds.
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="bg-white px-6 py-14">
        <div className="mx-auto max-w-4xl">
          <div className="flex gap-5 rounded-2xl border border-[#E8E9E2] bg-[#F7F4EC] p-6 md:p-8">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#D9E5D5] text-[#164E41]">
              <PackageCheck size={23} />
            </div>

            <div>
              <h2 className="text-lg font-medium">
                We're here to help.
              </h2>

              <p className="mt-3 text-sm leading-7 text-[#777D75]">
                We want you to have a clear experience when shopping
                with us. This page outlines the return and refund
                process. Final eligibility conditions and timelines
                will be published once our policies are confirmed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Policy sections */}
      <section className="px-6 py-20 md:py-24">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#164E41]">
              Policy Details
            </p>

            <h2 className="text-3xl font-medium tracking-tight md:text-4xl">
              Understand the process.
            </h2>
          </div>

          <div className="space-y-6">
            {policySections.map((section) => (
              <article
                key={section.number}
                className="rounded-3xl border border-[#E5E6DF] bg-white p-7 md:p-9"
              >
                <div className="flex gap-5">
                  <span className="pt-1 text-sm font-semibold tracking-widest text-[#164E41]">
                    {section.number}
                  </span>

                  <div className="min-w-0">
                    <h3 className="text-xl font-medium">
                      {section.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-[#777D75]">
                      {section.description}
                    </p>

                    <ul className="mt-5 space-y-3">
                      {section.details.map((detail) => (
                        <li
                          key={detail}
                          className="flex gap-3 text-sm leading-6 text-[#777D75]"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#164E41]" />
                          {detail}
                        </li>
                      ))}
                    </ul>

                    <p className="mt-6 border-l-2 border-[#D9E5D5] pl-4 text-xs leading-6 text-[#777D75]">
                      {section.note}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Important note */}
      <section className="bg-white px-6 py-16">
        <div className="mx-auto max-w-4xl">
          <div className="flex gap-5 rounded-2xl border border-[#E8E9E2] p-6 md:p-8">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#D9E5D5] text-[#164E41]">
              <AlertCircle size={21} />
            </div>

            <div>
              <h3 className="font-medium">
                Important information
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#777D75]">
                Nothing on this draft page should be treated as a
                finalized return or refund commitment. The published
                policy must reflect the actual business process and
                applicable consumer-protection requirements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="px-6 py-20 md:py-24">
        <div className="mx-auto max-w-4xl rounded-[2rem] bg-[#164E41] px-7 py-14 text-center text-white md:px-14 md:py-20">
          <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-white/10">
            <Headphones size={25} />
          </div>

          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#D9E5D5]">
            Need Assistance?
          </p>

          <h2 className="text-3xl font-medium tracking-tight md:text-4xl">
            Let's resolve it together.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/75">
            Have an issue with an order or need clarification about a
            return? Reach out to our customer support team.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 rounded-full bg-[#F7F4EC] px-7 py-4 text-sm font-medium !text-black transition hover:bg-white"
            >
              Contact Us
              <ArrowRight size={17} />
            </Link>

            <Link
              href="/account/orders"
              className="inline-flex items-center gap-3 rounded-full border border-white/30 px-7 py-4 text-sm font-medium text-white transition hover:bg-white/10"
            >
              View Orders
              <RefreshCw size={16} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
