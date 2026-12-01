
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Mail,
  MessageCircle,
  Clock,
  Send,
} from "lucide-react";

const subjects = [
  "Order enquiry",
  "Product information",
  "Shipping and delivery",
  "Returns and refunds",
  "Payment issue",
  "Other",
];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  };

  return (
    <main className="bg-[#F7F4EC] text-[#292D29]">
      {/* Hero */}
      <section className="px-6 py-20 text-center md:py-24">
        <div className="mx-auto max-w-3xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#164E41]">
            Get in Touch
          </p>

          <h1 className="text-4xl font-medium tracking-tight md:text-6xl">
            We'd love to
            <span className="text-[#164E41]"> hear from you.</span>
          </h1>

          <p className="mx-auto mt-7 max-w-xl text-base leading-8 text-[#777D75] md:text-lg">
            Have a question about our products or an order? Send us a
            message and we'll be happy to help.
          </p>
        </div>
      </section>

      {/* Contact section */}
      <section className="bg-white px-6 py-16 md:py-24">
        <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          {/* Left information */}
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#164E41]">
              Customer Support
            </p>

            <h2 className="text-3xl font-medium leading-tight md:text-4xl">
              Let's make things
              <br />
              simple.
            </h2>

            <p className="mt-6 max-w-md text-sm leading-7 text-[#777D75]">
              Whether you need help choosing a product, understanding
              an order or finding information, use the enquiry form to
              tell us what you need.
            </p>

            <div className="mt-12 space-y-8">
              <div className="flex gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#D9E5D5] text-[#164E41]">
                  <MessageCircle size={21} />
                </div>

                <div>
                  <h3 className="font-medium">General enquiries</h3>
                  <p className="mt-2 text-sm leading-6 text-[#777D75]">
                    Questions about products, ingredients and your
                    oral-care routine.
                  </p>
                </div>
              </div>

              <div className="flex gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#D9E5D5] text-[#164E41]">
                  <Mail size={21} />
                </div>

                <div>
                  <h3 className="font-medium">Order support</h3>
                  <p className="mt-2 text-sm leading-6 text-[#777D75]">
                    Help with order details, cancellations and
                    delivery-related questions.
                  </p>
                </div>
              </div>

              <div className="flex gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#D9E5D5] text-[#164E41]">
                  <Clock size={21} />
                </div>

                <div>
                  <h3 className="font-medium">Response time</h3>
                  <p className="mt-2 text-sm leading-6 text-[#777D75]">
                    Our support response hours and expected response
                    time will be published here once confirmed.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12 border-t border-[#E8E9E2] pt-7">
              <p className="text-sm text-[#777D75]">
                Looking for a quick answer?
              </p>

              <Link
                href="/faqs"
                className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-[#164E41] hover:underline"
              >
                Visit Frequently Asked Questions
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          {/* Enquiry form */}
          <div className="rounded-3xl border border-[#E8E9E2] bg-[#F7F4EC] p-7 md:p-10">
            <h2 className="text-2xl font-medium">Send us a message</h2>

            <p className="mt-3 text-sm leading-6 text-[#777D75]">
              Fill in the details below. All fields are required.
            </p>

            <form onSubmit={handleSubmit} className="mt-9 space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium"
                >
                  Full name
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="w-full rounded-xl border border-[#E0E2D9] bg-white px-4 py-3.5 text-sm outline-none transition placeholder:text-[#A0A49C] focus:border-[#164E41] focus:ring-2 focus:ring-[#164E41]/10"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium"
                >
                  Email address
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-[#E0E2D9] bg-white px-4 py-3.5 text-sm outline-none transition placeholder:text-[#A0A49C] focus:border-[#164E41] focus:ring-2 focus:ring-[#164E41]/10"
                />
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="mb-2 block text-sm font-medium"
                >
                  What is your enquiry about?
                </label>

                <select
                  id="subject"
                  name="subject"
                  required
                  value={form.subject}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-[#E0E2D9] bg-white px-4 py-3.5 text-sm outline-none transition focus:border-[#164E41] focus:ring-2 focus:ring-[#164E41]/10"
                >
                  <option value="" disabled>
                    Select a subject
                  </option>

                  {subjects.map((subject) => (
                    <option key={subject} value={subject}>
                      {subject}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium"
                >
                  Your message
                </label>

                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us how we can help..."
                  className="w-full resize-y rounded-xl border border-[#E0E2D9] bg-white px-4 py-3.5 text-sm outline-none transition placeholder:text-[#A0A49C] focus:border-[#164E41] focus:ring-2 focus:ring-[#164E41]/10"
                />
              </div>

              <button
                type="submit"
                disabled
                className="flex w-full cursor-not-allowed items-center justify-center gap-3 rounded-full bg-[#164E41]/60 px-7 py-4 text-sm font-medium text-white"
              >
                <Send size={16} />
                Submission integration pending
              </button>

              <p className="text-center text-xs leading-6 text-[#777D75]">
                This form is currently a frontend preview. Message
                submission will be enabled after the support email
                integration is configured.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="px-6 py-16 text-center">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-2xl font-medium md:text-3xl">
            Small changes. Better routines.
          </h2>

          <p className="mt-4 text-sm leading-7 text-[#777D75]">
            Explore the essentials and find what works for your
            everyday oral-care routine.
          </p>

          <Link
            href="/shop"
            className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#164E41] px-7 py-4 text-sm font-medium !text-white transition hover:bg-[#103D33]"
          >
            Explore the Shop
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}
