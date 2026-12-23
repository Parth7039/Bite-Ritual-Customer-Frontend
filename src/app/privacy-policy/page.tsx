import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Database,
  LockKeyhole,
  Mail,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import {
  PolicyPageLayout,
  type PolicySectionItem,
} from "@/components/ui/PolicyLayout";
import { LinkButton } from "@/components/ui/Button";
import { FadeIn } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Bite Ritual collects, uses, stores, and protects customer information.",
};

const sections: PolicySectionItem[] = [
  {
    number: "01",
    title: "Information We Collect",
    description:
      "When you use our website, we may collect information needed to provide our shopping and account services.",
    points: [
      "Account information, including your name and email address.",
      "Delivery information, including your phone number and saved shipping addresses.",
      "Order information, including purchased products, quantities, order status and payment method.",
      "Customer enquiries and the information you choose to provide when contacting us.",
      "Cart information stored in your browser to support your shopping experience.",
    ],
  },
  {
    number: "02",
    title: "How We Use Your Information",
    description:
      "We use personal information for purposes connected with operating and improving the store, including:",
    points: [
      "Creating and managing customer accounts.",
      "Processing orders and managing deliveries.",
      "Displaying order history, order status and available tracking information.",
      "Managing cancellations, returns and customer support requests.",
      "Maintaining website security and preventing unauthorized activity.",
      "Meeting applicable legal and regulatory obligations.",
    ],
  },
  {
    number: "03",
    title: "Account and Authentication Data",
    description:
      "Our website uses account authentication to provide access to customer-specific features.",
    points: [
      "Your login credentials are used to authenticate your account.",
      "Authentication information may be maintained through a browser cookie.",
      "You should keep your login credentials confidential and avoid sharing access to your account.",
      "You can log out through the account interface when you finish using the website.",
    ],
  },
  {
    number: "04",
    title: "Cookies and Browser Storage",
    description:
      "Our website uses browser storage technologies to support essential functionality.",
    points: [
      "An authentication cookie is used to maintain your signed-in session.",
      "Browser local storage is used to preserve shopping cart information.",
      "These technologies help the website remember relevant information between visits.",
      "You can manage cookies and browser storage through your browser settings, although clearing them may affect website functionality.",
    ],
  },
  {
    number: "05",
    title: "Sharing of Information",
    description:
      "Personal information may need to be shared with service providers when necessary to operate the store or fulfil an order.",
    points: [
      "Delivery and logistics providers, when required to deliver an order.",
      "Payment service providers, when online payment processing is introduced.",
      "Technology and hosting providers that support website operations.",
      "Government authorities or other parties where disclosure is required by applicable law.",
    ],
  },
  {
    number: "06",
    title: "Data Storage and Retention",
    description:
      "We retain personal information for as long as reasonably necessary for the purposes for which it was collected.",
    points: [
      "Account information is retained while needed to provide account services.",
      "Order and transaction records may be retained to manage purchases and meet legal obligations.",
      "Customer support information may be retained to resolve enquiries and maintain relevant records.",
      "Information will be handled in accordance with applicable retention and deletion requirements.",
    ],
  },
  {
    number: "07",
    title: "Data Security",
    description:
      "We take reasonable steps to protect information handled through our website.",
    points: [
      "Access to customer information should be limited to authorized purposes.",
      "Authentication and access controls help protect customer accounts.",
      "Technical and organizational safeguards should be maintained to protect stored information.",
      "No online service can guarantee absolute security, so customers should also protect their account credentials.",
    ],
  },
  {
    number: "08",
    title: "Your Privacy Rights",
    description:
      "Depending on applicable law, you may have rights concerning your personal information.",
    points: [
      "Request information about personal data associated with your account.",
      "Request correction or updating of inaccurate information.",
      "Request deletion of personal information where legally applicable.",
      "Withdraw consent where processing is based on consent.",
      "Raise a privacy-related grievance through the available contact channel.",
    ],
  },
  {
    number: "09",
    title: "Changes to This Policy",
    description:
      "We may update this Privacy Policy when our services, data practices or legal requirements change.",
    points: [
      "The revised policy will be published on this page.",
      "The updated date will be displayed at the top of the page.",
      "We encourage customers to review this page periodically.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <PolicyPageLayout
      eyebrow="Your Privacy Matters"
      indexLabel="PRIV"
      heroIcon={<ShieldCheck size={22} />}
      title="Privacy"
      highlight="Policy."
      subtitle="This policy explains what information we collect, why we use it and how we handle information when you visit or shop through our website."
      lastUpdated="Last updated: December 1, 2026"
      introIcon={<LockKeyhole size={20} />}
      introTitle="Your information deserves care."
      introBody={
        <>
          <p>
            We respect the privacy of our customers. This policy describes how
            personal information is collected and used when you access our
            website, create an account, place an order or contact us.
          </p>
          <p>
            This policy should be read alongside our Terms &amp; Conditions and
            other applicable website policies.
          </p>
        </>
      }
      sectionsEyebrow="Privacy Information"
      sectionsTitle="How we handle your data."
      sections={sections}
      extraMiddle={
        <section className="border-y border-[#DCD8CC] bg-white px-4 py-16 sm:px-6 md:py-20">
          <FadeIn className="container mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-[#DCD8CC] bg-[#F7F4EC] p-7">
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[#164E41] text-[#C8EB78]">
                <UserRound size={20} />
              </div>

              <h3 className="font-display text-2xl font-bold text-[#171B18]">
                Manage your account information
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#5D635B]">
                You can access your customer account to review and update
                supported profile and delivery-address information.
              </p>

              <Link
                href="/account"
                className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#164E41] hover:underline"
              >
                Go to your account
                <ArrowRight size={14} />
              </Link>
            </div>

            <div className="rounded-2xl border border-[#252B26] bg-[#141815] p-7 text-[#F7F4EC]">
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[#C8EB78] text-[#141815]">
                <Database size={20} />
              </div>

              <h3 className="font-display text-2xl font-bold text-white">
                Questions about your data?
              </h3>

              <p className="mt-3 text-sm leading-7 text-white/75">
                If you have a privacy-related question or want to make a request
                concerning your personal information, contact us through our
                customer support page.
              </p>

              <Link
                href="/contact"
                className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#C8EB78] hover:underline"
              >
                Contact Us
                <ArrowRight size={14} />
              </Link>
            </div>
          </FadeIn>
        </section>
      }
      ctaIcon={<Mail size={22} />}
      ctaEyebrow="We're Here To Help"
      ctaTitle="Your privacy questions matter."
      ctaBody="Reach out if you need clarification about this policy or how your personal information is handled."
      ctaActions={
        <LinkButton href="/contact" variant="lime" size="lg">
          Contact Support
          <ArrowRight size={16} />
        </LinkButton>
      }
    />
  );
}
