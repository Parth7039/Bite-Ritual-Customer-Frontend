
import Link from "next/link";
import {
  ArrowRight,
  Package,
  MapPin,
  Truck,
  Clock,
  Headphones,
} from "lucide-react";

const shippingSections = [
  {
    number: "01",
    title: "Order Processing",
    content:
      "Once an order is successfully placed, its details are recorded in our system. Orders are then reviewed and prepared for dispatch.",
    note:
      "The exact order processing time and dispatch schedule will be confirmed before launch.",
  },
  {
    number: "02",
    title: "Delivery Locations",
    content:
      "Delivery availability depends on the serviceable locations supported by our shipping partners. Available delivery options will be shown during checkout.",
    note:
      "Our final list of serviceable PIN codes and delivery regions is yet to be confirmed.",
  },
  {
    number: "03",
    title: "Shipping Charges",
    content:
      "Applicable shipping charges, if any, will be displayed during checkout before you place your order.",
    note:
      "Shipping fees and any free-shipping threshold will be announced once finalized.",
  },
  {
    number: "04",
    title: "Delivery Timelines",
    content:
      "Delivery estimates may vary depending on your location, courier availability, weather conditions and other logistical factors.",
    note:
      "Estimated delivery timelines will be published once courier arrangements are finalized.",
  },
  {
    number: "05",
    title: "Order Tracking",
    content:
      "Where tracking information is available, customers can sign in to their account and view their order details and the latest available tracking updates.",
    note:
      "Tracking availability depends on the shipment and courier integration.",
  },
  {
    number: "06",
    title: "Delivery Issues",
    content:
      "If your order is delayed, marked as delivered but not received, or arrives with an issue, please contact our support team with your order number.",
    note:
      "Our team will review the available order and shipment information to assist you.",
  },
];

export default function ShippingPolicyPage() {
  return (
    <main className="bg-[#F7F4EC] text-[#292D29]">
      {/* Hero */}
      <section className="px-6 py-20 text-center md:py-28">
        <div className="mx-auto max-w-4xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#164E41]">
            Delivery Information
          </p>

          <h1 className="text-4xl font-medium tracking-tight md:text-6xl">
            Shipping
            <span className="text-[#164E41]"> Policy.</span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-[#777D75] md:text-lg">
            Clear information about how orders are processed, shipped
            and delivered to your doorstep.
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="bg-white px-6 py-14">
        <div className="mx-auto max-w-4xl">
          <div className="flex gap-5 rounded-2xl border border-[#E8E9E2] bg-[#F7F4EC] p-6 md:p-8">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#D9E5D5] text-[#164E41]">
              <Package size={23} />
            </div>

            <div>
              <h2 className="text-lg font-medium">
                Your order, handled with care.
              </h2>

              <p className="mt-3 text-sm leading-7 text-[#777D75]">
                We aim to make the ordering and delivery experience
                straightforward. The sections below explain our
                shipping process. Final operational details will be
                published once our delivery arrangements are confirmed.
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
              Shipping Guidelines
            </p>

            <h2 className="text-3xl font-medium tracking-tight md:text-4xl">
              Everything you need to know.
            </h2>
          </div>

          <div className="space-y-5">
            {shippingSections.map((section) => (
              <article
                key={section.number}
                className="rounded-3xl border border-[#E5E6DF] bg-white p-7 md:p-9"
              >
                <div className="flex gap-5">
                  <span className="pt-1 text-sm font-semibold tracking-widest text-[#164E41]">
                    {section.number}
                  </span>

                  <div>
                    <h3 className="text-xl font-medium">
                      {section.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-[#777D75]">
                      {section.content}
                    </p>

                    <p className="mt-4 border-l-2 border-[#D9E5D5] pl-4 text-xs leading-6 text-[#777D75]">
                      {section.note}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Important information */}
      <section className="bg-white px-6 py-16 md:py-20">
        <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-2">
          <div>
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#D9E5D5] text-[#164E41]">
              <MapPin size={22} />
            </div>

            <h3 className="text-xl font-medium">
              Check your delivery details
            </h3>

            <p className="mt-4 text-sm leading-7 text-[#777D75]">
              Please ensure your delivery address, PIN code and contact
              number are accurate when placing an order. Incorrect
              information may affect delivery.
            </p>
          </div>

          <div>
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#D9E5D5] text-[#164E41]">
              <Truck size={22} />
            </div>

            <h3 className="text-xl font-medium">
              Delivery updates
            </h3>

            <p className="mt-4 text-sm leading-7 text-[#777D75]">
              Check your account's Order History for available order
              status and tracking updates after placing an order.
            </p>

            <Link
              href="/account/orders"
              className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#164E41] hover:underline"
            >
              View your orders
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="px-6 py-20 md:py-24">
        <div className="mx-auto max-w-4xl rounded-[2rem] bg-[#164E41] px-7 py-14 text-center text-white md:px-14 md:py-20">
          <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-white/10">
            <Headphones size={25} />
          </div>

          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#D9E5D5]">
            Need Assistance?
          </p>

          <h2 className="text-3xl font-medium tracking-tight md:text-4xl">
            We're here to help.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/75">
            Have a question about your delivery or an existing order?
            Get in touch with our support team.
          </p>

          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#F7F4EC] px-7 py-4 text-sm font-medium !text-black transition hover:bg-white"
          >
            Contact Us
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}
