
import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";

const faqSections = [
  {
    title: "Products & Ingredients",
    questions: [
      {
        question: "What are toothpaste tablets?",
        answer:
          "Toothpaste tablets are a tablet-based alternative to conventional toothpaste. Follow the preparation and brushing instructions provided on the product packaging.",
      },
      {
        question: "What is hydroxyapatite?",
        answer:
          "Hydroxyapatite is a form of calcium phosphate and a naturally occurring mineral component of tooth enamel and dentin. Read our educational guide to learn more about it.",
        link: {
          label: "Learn about hydroxyapatite",
          href: "/why-hydroxyapatite",
        },
      },
      {
        question: "What ingredients are used in your products?",
        answer:
          "We are preparing detailed ingredient and material information for each product. Please refer to the final product packaging and verified product information for the complete details.",
        link: {
          label: "View ingredient information",
          href: "/ingredients",
        },
      },
      {
        question: "Are your products suitable for everyone?",
        answer:
          "Individual oral-care needs vary. If you have dental concerns, sensitivities or specific oral-health requirements, consult your dentist before changing your routine.",
      },
    ],
  },
  {
    title: "Using & Caring for Products",
    questions: [
      {
        question: "How should I use toothpaste tablets?",
        answer:
          "Follow the exact preparation, brushing and post-use instructions printed on the product packaging. Product-specific directions will be provided with the final product.",
      },
      {
        question: "How do I care for my bamboo toothbrush?",
        answer:
          "Rinse the toothbrush after use and allow it to dry in a clean, ventilated place. Follow any additional care instructions supplied with the product.",
      },
      {
        question: "How should I clean my tongue scraper?",
        answer:
          "Clean the tongue scraper after each use according to its manufacturer's instructions. Handle it gently and store it hygienically.",
      },
      {
        question: "Where can I find usage instructions?",
        answer:
          "Visit our How to Use page for general guidance. Always follow the specific directions supplied with each product.",
        link: {
          label: "Read the usage guide",
          href: "/how-to-use",
        },
      },
    ],
  },
  {
    title: "Orders & Payments",
    questions: [
      {
        question: "How do I place an order?",
        answer:
          "Browse the shop, add your preferred products to the cart, proceed to checkout, select a saved or new delivery address and place your order.",
      },
      {
        question: "Which payment methods are currently available?",
        answer:
          "The current checkout supports Cash on Delivery (COD). Additional online payment options may be introduced in the future.",
      },
      {
        question: "Can I cancel my order?",
        answer:
          "Eligible orders can be cancelled from the order details page. Cancellation is available only while the order is in an eligible processing stage. Orders that have progressed further may no longer be cancellable through the customer account.",
      },
      {
        question: "Where can I check my order status?",
        answer:
          "Sign in to your account and visit Order History. Select an order to view its details and the latest available status or tracking information.",
        link: {
          label: "Go to your account",
          href: "/account",
        },
      },
      {
        question: "Can I reorder a previous purchase?",
        answer:
          "Yes. Open a previous order and use the Reorder option. Products that are no longer available or do not have sufficient stock may be skipped.",
      },
    ],
  },
  {
    title: "Shipping, Returns & Refunds",
    questions: [
      {
        question: "How long does delivery take?",
        answer:
          "Delivery timelines depend on the destination and shipping arrangements. Final delivery estimates will be published once our shipping policy and courier arrangements are confirmed.",
      },
      {
        question: "How much does shipping cost?",
        answer:
          "Shipping charges and any applicable free-shipping conditions will be displayed during checkout once the final shipping policy is configured.",
      },
      {
        question: "Can I return or exchange a product?",
        answer:
          "Return and exchange eligibility depends on the final returns policy. Please review the published policy before placing an order.",
        link: {
          label: "View Returns & Refunds",
          href: "/returns-policy",
        },
      },
      {
        question: "How are refunds handled?",
        answer:
          "Refund eligibility, timelines and processing methods will be specified in the final Returns & Refunds policy. Please contact customer support for assistance with an existing order.",
      },
    ],
  },
  {
    title: "Account & Support",
    questions: [
      {
        question: "Do I need an account to place an order?",
        answer:
          "You need to sign in or create an account to complete checkout and manage your orders through the customer account area.",
      },
      {
        question: "Can I update my delivery address?",
        answer:
          "Yes. Sign in and open your account settings to add, edit, remove or select a default delivery address.",
      },
      {
        question: "How can I contact customer support?",
        answer:
          "Use our Contact Us page to find the available customer support options.",
        link: {
          label: "Contact Us",
          href: "/contact",
        },
      },
    ],
  },
];

export default function FAQsPage() {
  return (
    <main className="bg-[#F7F4EC] text-[#292D29]">
      {/* Hero */}
      <section className="px-6 py-20 text-center md:py-28">
        <div className="mx-auto max-w-4xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#164E41]">
            Help Centre
          </p>

          <h1 className="text-4xl font-medium tracking-tight md:text-6xl">
            Frequently asked
            <span className="text-[#164E41]"> questions.</span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-[#777D75] md:text-lg">
            Everything you need to know about our products, your orders
            and building a simple oral-care routine.
          </p>
        </div>
      </section>

      {/* FAQ content */}
      <section className="bg-white px-6 py-16 md:py-24">
        <div className="mx-auto max-w-4xl">
          {faqSections.map((section, sectionIndex) => (
            <div
              key={section.title}
              className={sectionIndex === 0 ? "" : "mt-16"}
            >
              <div className="mb-7 flex items-center gap-4">
                <div className="h-8 w-1 rounded-full bg-[#164E41]" />

                <h2 className="text-2xl font-medium tracking-tight">
                  {section.title}
                </h2>
              </div>

              <div className="divide-y divide-[#E8E9E2] border-y border-[#E8E9E2]">
                {section.questions.map((faq) => (
                  <details key={faq.question} className="group py-6">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-5">
                      <span className="text-base font-medium leading-7 transition group-hover:text-[#164E41]">
                        {faq.question}
                      </span>

                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F7F4EC] text-[#164E41] transition group-open:rotate-45">
                        <Plus size={19} />
                      </span>
                    </summary>

                    <div className="max-w-3xl pr-10 pt-5 text-sm leading-7 text-[#777D75]">
                      <p>{faq.answer}</p>

                      {faq.link && (
                        <Link
                          href={faq.link.href}
                          className="mt-3 inline-flex items-center gap-2 font-medium text-[#164E41] hover:underline"
                        >
                          {faq.link.label}
                          <ArrowRight size={15} />
                        </Link>
                      )}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact CTA */}
      <section className="px-6 py-20 md:py-24">
        <div className="mx-auto max-w-4xl rounded-[2rem] bg-[#164E41] px-7 py-14 text-center text-white md:px-14 md:py-20">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#D9E5D5]">
            Still Have Questions?
          </p>

          <h2 className="text-3xl font-medium tracking-tight md:text-4xl">
            We're here to help.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/75">
            Can't find the answer you're looking for? Visit our contact
            page and get in touch with our team.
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
