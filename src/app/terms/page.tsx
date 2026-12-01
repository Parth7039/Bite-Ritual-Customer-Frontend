
import Link from "next/link";
import {
  ArrowRight,
  ShoppingBag,
  UserRound,
  CreditCard,
  FileText,
  Scale,
} from "lucide-react";

const sections = [
  {
    number: "01",
    title: "Acceptance of Terms",
    description:
      "By accessing or using this website, you agree to comply with these Terms & Conditions and the policies referenced on this website.",
    points: [
      "Please read these terms before using the website or placing an order.",
      "If you do not agree with these terms, you should discontinue use of the website.",
      "Additional terms may apply to specific services or promotions where clearly communicated.",
    ],
  },
  {
    number: "02",
    title: "Eligibility and Customer Accounts",
    description:
      "Certain website features, including checkout and order management, require a customer account.",
    points: [
      "You must provide accurate and complete information when registering.",
      "You are responsible for maintaining the confidentiality of your login credentials.",
      "You should notify us if you suspect unauthorized access to your account.",
      "You are responsible for activity carried out through your account, subject to applicable law.",
    ],
  },
  {
    number: "03",
    title: "Products and Product Information",
    description:
      "We aim to present product descriptions, images, specifications and other information as accurately as possible.",
    points: [
      "Product images are provided for illustrative purposes and may differ slightly from the actual product.",
      "Product descriptions and ingredient or material information should be read alongside the product packaging.",
      "Product availability may change without prior notice.",
      "Product information is not a substitute for professional dental or medical advice.",
    ],
  },
  {
    number: "04",
    title: "Pricing and Payments",
    description:
      "Product prices and applicable charges are displayed on the website and during checkout.",
    points: [
      "The final order amount is displayed before an order is submitted.",
      "Applicable shipping charges and discounts, where available, are shown during checkout.",
      "We reserve the right to correct genuine pricing or listing errors, subject to applicable law and customer rights.",
      "Available payment methods are those presented during checkout.",
    ],
  },
  {
    number: "05",
    title: "Orders and Order Acceptance",
    description:
      "Submitting an order constitutes a request to purchase the selected products. Order processing and acceptance are subject to verification.",
    points: [
      "Orders are subject to product availability and stock confirmation.",
      "We may contact you if clarification or additional information is required.",
      "An order may be declined or cancelled where permitted by applicable law, including in cases of genuine technical errors or suspected fraudulent activity.",
      "Order status and available tracking information can be viewed through your customer account.",
    ],
  },
  {
    number: "06",
    title: "Shipping and Delivery",
    description:
      "Orders are delivered according to the shipping arrangements and policies applicable to the purchase.",
    points: [
      "Customers are responsible for providing accurate delivery details.",
      "Delivery estimates may vary depending on location and courier operations.",
      "Shipping charges and delivery conditions are described in the Shipping Policy.",
      "Delivery-related issues should be reported through the customer support channel.",
    ],
    link: {
      label: "Read Shipping Policy",
      href: "/shipping-policy",
    },
  },
  {
    number: "07",
    title: "Cancellations, Returns and Refunds",
    description:
      "Cancellation, return, replacement and refund requests are handled according to the applicable policy and consumer-protection requirements.",
    points: [
      "Order cancellation availability depends on the order's fulfilment stage.",
      "Return eligibility may depend on product condition and applicable hygiene-related restrictions.",
      "Approved refunds are handled according to the applicable refund procedure.",
      "Nothing in these terms is intended to remove rights available to customers under applicable law.",
    ],
    link: {
      label: "Read Returns & Refunds Policy",
      href: "/returns-policy",
    },
  },
  {
    number: "08",
    title: "Acceptable Website Use",
    description:
      "You agree to use the website responsibly and not interfere with its operation or security.",
    points: [
      "Do not attempt unauthorized access to accounts, systems or data.",
      "Do not use the website for fraudulent, unlawful or harmful activities.",
      "Do not introduce malicious software or attempt to disrupt website functionality.",
      "Do not misuse website content, forms or ordering functionality.",
    ],
  },
  {
    number: "09",
    title: "Intellectual Property",
    description:
      "Website content, including text, graphics, logos, designs and other materials, may be protected by intellectual property laws.",
    points: [
      "Website content may not be copied, reproduced or commercially distributed without appropriate authorization.",
      "Brand names, logos and product materials remain the property of their respective owners.",
      "Third-party trademarks and references are acknowledged where applicable.",
    ],
  },
  {
    number: "10",
    title: "Privacy",
    description:
      "The collection and handling of personal information are described in our Privacy Policy.",
    points: [
      "Customer information is handled for purposes connected with website and order operations.",
      "Please review the Privacy Policy to understand our data practices.",
    ],
    link: {
      label: "Read Privacy Policy",
      href: "/privacy-policy",
    },
  },
  {
    number: "11",
    title: "Third-Party Services and Links",
    description:
      "The website may use or link to services operated by third parties.",
    points: [
      "Third-party services may be governed by their own terms and privacy policies.",
      "We do not control the content or availability of external websites.",
      "Any third-party integration will be subject to its applicable terms and configuration.",
    ],
  },
  {
    number: "12",
    title: "Limitation of Liability",
    description:
      "To the extent permitted by applicable law, responsibility for losses arising from website use will be assessed in accordance with the circumstances and applicable legal requirements.",
    points: [
      "Nothing in these terms excludes liability that cannot legally be excluded.",
      "Nothing in these terms limits consumer rights or remedies provided by applicable law.",
      "Product-related concerns should be raised through the customer support channel.",
    ],
  },
  {
    number: "13",
    title: "Changes to These Terms",
    description:
      "These terms may be updated when our services, business practices or legal obligations change.",
    points: [
      "Updated terms will be published on this page.",
      "The revised date will be displayed at the top.",
      "Customers should review the terms periodically.",
    ],
  },
  {
    number: "14",
    title: "Governing Law and Disputes",
    description:
      "The governing law, jurisdiction and dispute-resolution arrangements applicable to the business will be specified in the final published version.",
    points: [
      "Applicable consumer-protection rights remain unaffected.",
      "Any dispute-resolution process must comply with applicable law.",
    ],
  },
];

export default function TermsPage() {
  return (
    <main className="bg-[#F7F4EC] text-[#292D29]">
      {/* Hero */}
      <section className="px-6 py-20 text-center md:py-28">
        <div className="mx-auto max-w-4xl">
          <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-[#D9E5D5] text-[#164E41]">
            <Scale size={27} />
          </div>

          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#164E41]">
            Legal Information
          </p>

          <h1 className="text-4xl font-medium tracking-tight md:text-6xl">
            Terms &
            <span className="text-[#164E41]"> Conditions.</span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-[#777D75] md:text-lg">
            Please review the terms that apply when you access our
            website, create an account or purchase our products.
          </p>

          <p className="mt-6 text-xs text-[#777D75]">
            Last updated: December 1, 2026
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="bg-white px-6 py-14">
        <div className="mx-auto max-w-4xl">
          <div className="rounded-2xl border border-[#E8E9E2] bg-[#F7F4EC] p-7 md:p-9">
            <div className="flex gap-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#D9E5D5] text-[#164E41]">
                <FileText size={22} />
              </div>

              <div>
                <h2 className="text-xl font-medium">
                  Welcome to our store.
                </h2>

                <p className="mt-4 text-sm leading-7 text-[#777D75]">
                  These Terms & Conditions govern your access to and
                  use of this website and its shopping services.
                  References to "we", "us" and "our" refer to the
                  business operating this website. Its final legal
                  identity and contact details will be provided in
                  the published version.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Terms sections */}
      <section className="px-6 py-20 md:py-24">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#164E41]">
              Website Terms
            </p>

            <h2 className="text-3xl font-medium tracking-tight md:text-4xl">
              The details that matter.
            </h2>
          </div>

          <div className="space-y-5">
            {sections.map((section) => (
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
                      {section.points.map((point) => (
                        <li
                          key={point}
                          className="flex gap-3 text-sm leading-6 text-[#777D75]"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#164E41]" />
                          {point}
                        </li>
                      ))}
                    </ul>

                    {section.link && (
                      <Link
                        href={section.link.href}
                        className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#164E41] hover:underline"
                      >
                        {section.link.label}
                        <ArrowRight size={15} />
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Quick links */}
      <section className="bg-white px-6 py-16 md:py-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-10 text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#164E41]">
              Helpful Information
            </p>

            <h2 className="text-3xl font-medium tracking-tight">
              Explore our policies.
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            <Link
              href="/privacy-policy"
              className="group rounded-2xl border border-[#E5E6DF] p-7 transition hover:border-[#164E41]"
            >
              <UserRound
                size={23}
                className="text-[#164E41]"
              />

              <h3 className="mt-5 font-medium">
                Privacy Policy
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#777D75]">
                Learn how customer information is handled.
              </p>

              <ArrowRight
                size={17}
                className="mt-5 text-[#164E41] transition group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="/shipping-policy"
              className="group rounded-2xl border border-[#E5E6DF] p-7 transition hover:border-[#164E41]"
            >
              <ShoppingBag
                size={23}
                className="text-[#164E41]"
              />

              <h3 className="mt-5 font-medium">
                Shipping Policy
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#777D75]">
                Understand order delivery and tracking.
              </p>

              <ArrowRight
                size={17}
                className="mt-5 text-[#164E41] transition group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="/returns-policy"
              className="group rounded-2xl border border-[#E5E6DF] p-7 transition hover:border-[#164E41]"
            >
              <CreditCard
                size={23}
                className="text-[#164E41]"
              />

              <h3 className="mt-5 font-medium">
                Returns & Refunds
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#777D75]">
                Review cancellation and refund information.
              </p>

              <ArrowRight
                size={17}
                className="mt-5 text-[#164E41] transition group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="px-6 py-20 md:py-24">
        <div className="mx-auto max-w-4xl rounded-[2rem] bg-[#164E41] px-7 py-14 text-center text-white md:px-14 md:py-20">
          <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-white/10">
            <FileText size={25} />
          </div>

          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#D9E5D5]">
            Need Clarification?
          </p>

          <h2 className="text-3xl font-medium tracking-tight md:text-4xl">
            We're happy to help.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/75">
            If you have a question about these terms or your
            experience with our store, please contact our team.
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
