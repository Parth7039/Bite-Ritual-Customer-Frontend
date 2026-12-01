
import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  Database,
  LockKeyhole,
  UserRound,
  Cookie,
  Mail,
} from "lucide-react";

const sections = [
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
    <main className="bg-[#F7F4EC] text-[#292D29]">
      {/* Hero */}
      <section className="px-6 py-20 text-center md:py-28">
        <div className="mx-auto max-w-4xl">
          <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-[#D9E5D5] text-[#164E41]">
            <ShieldCheck size={27} />
          </div>

          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#164E41]">
            Your Privacy Matters
          </p>

          <h1 className="text-4xl font-medium tracking-tight md:text-6xl">
            Privacy
            <span className="text-[#164E41]"> Policy.</span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-[#777D75] md:text-lg">
            This policy explains what information we collect, why we
            use it and how we handle information when you visit or
            shop through our website.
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
                <LockKeyhole size={22} />
              </div>

              <div>
                <h2 className="text-xl font-medium">
                  Your information deserves care.
                </h2>

                <p className="mt-4 text-sm leading-7 text-[#777D75]">
                  We respect the privacy of our customers. This policy
                  describes how personal information is collected and
                  used when you access our website, create an account,
                  place an order or contact us.
                </p>

                <p className="mt-3 text-sm leading-7 text-[#777D75]">
                  This policy should be read alongside our Terms &
                  Conditions and other applicable website policies.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Policy sections */}
      <section className="px-6 py-20 md:py-24">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#164E41]">
              Privacy Information
            </p>

            <h2 className="text-3xl font-medium tracking-tight md:text-4xl">
              How we handle your data.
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
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Privacy rights */}
      <section className="bg-white px-6 py-16 md:py-20">
        <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-2">
          <div>
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#D9E5D5] text-[#164E41]">
              <UserRound size={22} />
            </div>

            <h3 className="text-xl font-medium">
              Manage your account information
            </h3>

            <p className="mt-4 text-sm leading-7 text-[#777D75]">
              You can access your customer account to review and
              update supported profile and delivery-address
              information.
            </p>

            <Link
              href="/account"
              className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#164E41] hover:underline"
            >
              Go to your account
              <ArrowRight size={15} />
            </Link>
          </div>

          <div>
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#D9E5D5] text-[#164E41]">
              <Database size={22} />
            </div>

            <h3 className="text-xl font-medium">
              Questions about your data?
            </h3>

            <p className="mt-4 text-sm leading-7 text-[#777D75]">
              If you have a privacy-related question or want to make
              a request concerning your personal information, contact
              us through our customer support page.
            </p>

            <Link
              href="/contact"
              className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#164E41] hover:underline"
            >
              Contact Us
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="px-6 py-20 md:py-24">
        <div className="mx-auto max-w-4xl rounded-[2rem] bg-[#164E41] px-7 py-14 text-center text-white md:px-14 md:py-20">
          <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-white/10">
            <Mail size={25} />
          </div>

          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#D9E5D5]">
            We're Here to Help
          </p>

          <h2 className="text-3xl font-medium tracking-tight md:text-4xl">
            Your privacy questions matter.
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/75">
            Reach out if you need clarification about this policy or
            how your personal information is handled.
          </p>

          <Link
            href="/contact"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#F7F4EC] px-7 py-4 text-sm font-medium !text-black transition hover:bg-white"
          >
            Contact Support
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}
