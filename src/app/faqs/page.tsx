import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { EditorialHero } from "@/components/ui/EditorialHero";
import { LinkButton } from "@/components/ui/Button";
import { FaqAccordion, type FaqSection } from "@/components/faqs/FaqAccordion";
import { FadeIn } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "FAQs",
  description:
    "Frequently asked questions about Bite Ritual products, orders, shipping, and accounts.",
};

const faqSections: FaqSection[] = [
  {
    id: "products-ingredients",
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
          href: "/ingredrients",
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
    id: "using-caring",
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
    id: "orders-payments",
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
    id: "shipping-returns",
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
    id: "account-support",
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
    <div className="bg-[#F7F4EC] text-[#171B18]">
      <EditorialHero
        theme="charcoal"
        eyebrow="Help Centre"
        indexLabel="FAQ"
        title={
          <>
            Frequently asked{" "}
            <span className="font-editorial italic font-normal text-[#C8EB78]">
              questions.
            </span>
          </>
        }
        description="Everything you need to know about our products, your orders and building a simple oral-care routine."
      />

      {/* FAQ content */}
      <section className="bg-white px-4 py-16 sm:px-6 md:py-24">
        <div className="container">
          <FaqAccordion sections={faqSections} />
        </div>
      </section>

      {/* Contact CTA */}
      <section className="px-4 py-16 sm:px-6 md:py-24">
        <FadeIn>
          <div className="container mx-auto max-w-4xl rounded-2xl border border-[#0E332A] bg-[#164E41] px-6 py-14 text-center text-white dark-grid-bg sm:px-14 md:py-20">
            <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#C8EB78]">
              Still Have Questions?
            </p>

            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight md:text-5xl">
              We&apos;re here to help.
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/80">
              Can&apos;t find the answer you&apos;re looking for? Visit our
              contact page and get in touch with our team.
            </p>

            <div className="mt-8">
              <LinkButton href="/contact" variant="lime" size="lg">
                Contact Us
                <ArrowRight size={16} />
              </LinkButton>
            </div>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
