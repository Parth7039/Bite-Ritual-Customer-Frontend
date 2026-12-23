"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock, Mail, MessageCircle, Send } from "lucide-react";
import { EditorialHero } from "@/components/ui/EditorialHero";
import { Button, LinkButton } from "@/components/ui/Button";
import {
  FieldLabel,
  SelectInput,
  TextareaInput,
  TextInput,
} from "@/components/ui/Input";
import { StatusAlert } from "@/components/ui/StatusAlert";
import { FadeIn, SlideIn } from "@/components/motion/MotionPrimitives";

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
    <div className="bg-[#F7F4EC] text-[#171B18]">
      <EditorialHero
        theme="charcoal"
        eyebrow="Get In Touch"
        indexLabel="ASK"
        title={
          <>
            We&apos;d love to{" "}
            <span className="font-editorial italic font-normal text-[#C8EB78]">
              hear from you.
            </span>
          </>
        }
        description="Have a question about our products or an order? Send us a message and we'll be happy to help."
      />

      {/* Contact section */}
      <section className="px-4 py-16 sm:px-6 md:py-24">
        <div className="container mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          {/* Left information */}
          <SlideIn direction="left">
            <p className="section-label">
              <span className="h-2 w-2 rounded-full bg-[#164E41]" />
              Customer Support
            </p>

            <h2 className="font-display mt-3 text-4xl font-bold leading-[1.02] tracking-[-0.03em] text-[#171B18]">
              Let&apos;s make things{" "}
              <span className="font-editorial italic font-normal text-[#164E41]">
                simple.
              </span>
            </h2>

            <p className="mt-5 max-w-md text-sm leading-7 text-[#5D635B]">
              Whether you need help choosing a product, understanding an order
              or finding information, use the enquiry form to tell us what you
              need.
            </p>

            <div className="mt-10 space-y-4">
              <div className="flex gap-4 rounded-2xl border border-[#DCD8CC] bg-white p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#164E41] text-[#C8EB78]">
                  <MessageCircle size={19} />
                </div>

                <div>
                  <h3 className="font-bold text-[#171B18]">
                    General enquiries
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-[#5D635B]">
                    Questions about products, ingredients and your oral-care
                    routine.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 rounded-2xl border border-[#DCD8CC] bg-white p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#164E41] text-[#C8EB78]">
                  <Mail size={19} />
                </div>

                <div>
                  <h3 className="font-bold text-[#171B18]">Order support</h3>
                  <p className="mt-1 text-sm leading-6 text-[#5D635B]">
                    Help with order details, cancellations and delivery-related
                    questions.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 rounded-2xl border border-[#DCD8CC] bg-white p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#164E41] text-[#C8EB78]">
                  <Clock size={19} />
                </div>

                <div>
                  <h3 className="font-bold text-[#171B18]">Response time</h3>
                  <p className="mt-1 text-sm leading-6 text-[#5D635B]">
                    Our support response hours and expected response time will
                    be published here once confirmed.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-[#252B26] bg-[#141815] p-6 text-[#F7F4EC]">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C8EB78]">
                Looking for a quick answer?
              </p>

              <Link
                href="/faqs"
                className="group mt-2 inline-flex items-center gap-2 text-sm font-bold text-white transition hover:text-[#C8EB78]"
              >
                <span>Visit Frequently Asked Questions</span>
                <ArrowRight
                  size={15}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </div>
          </SlideIn>

          {/* Enquiry form */}
          <SlideIn direction="right" delay={0.08}>
            <div className="rounded-2xl border border-[#DCD8CC] bg-white p-6 shadow-sm sm:p-10">
              <h2 className="font-display text-3xl font-bold text-[#171B18]">
                Send us a message
              </h2>

              <p className="mt-2 text-sm leading-6 text-[#5D635B]">
                Fill in the details below. All fields are required.
              </p>

              <div className="mt-5">
                <StatusAlert variant="info">
                  This form is currently a frontend preview. Message submission
                  will be enabled after the support email integration is
                  configured.
                </StatusAlert>
              </div>

              <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                <div>
                  <FieldLabel htmlFor="name">Full name</FieldLabel>
                  <TextInput
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <FieldLabel htmlFor="email">Email address</FieldLabel>
                  <TextInput
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                  />
                </div>

                <div>
                  <FieldLabel htmlFor="subject">
                    What is your enquiry about?
                  </FieldLabel>

                  <div className="mb-3 flex flex-wrap gap-2">
                    {subjects.map((subject) => {
                      const active = form.subject === subject;

                      return (
                        <button
                          key={subject}
                          type="button"
                          onClick={() => setForm({ ...form, subject })}
                          className={
                            active
                              ? "rounded-full bg-[#141815] px-3.5 py-1.5 text-[11px] font-bold text-[#C8EB78] transition"
                              : "rounded-full border border-[#DCD8CC] bg-[#F7F4EC] px-3.5 py-1.5 text-[11px] font-semibold text-[#5D635B] transition hover:border-[#164E41] hover:text-[#171B18]"
                          }
                        >
                          {subject}
                        </button>
                      );
                    })}
                  </div>

                  <SelectInput
                    id="subject"
                    name="subject"
                    required
                    value={form.subject}
                    onChange={handleChange}
                  >
                    <option value="" disabled>
                      Select a subject
                    </option>
                    {subjects.map((subject) => (
                      <option key={subject} value={subject}>
                        {subject}
                      </option>
                    ))}
                  </SelectInput>
                </div>

                <div>
                  <FieldLabel htmlFor="message">Your message</FieldLabel>
                  <TextareaInput
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us how we can help..."
                    className="resize-y"
                  />
                </div>

                <Button
                  type="submit"
                  variant="charcoal"
                  disabled
                  size="lg"
                  className="w-full py-4"
                >
                  <Send size={15} />
                  Submission integration pending
                </Button>
              </form>
            </div>
          </SlideIn>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="border-t border-[#DCD8CC] bg-white px-4 py-16 text-center sm:px-6">
        <FadeIn className="container mx-auto max-w-2xl">
          <h2 className="font-display text-3xl font-bold text-[#171B18] md:text-4xl">
            Small changes.{" "}
            <span className="font-editorial italic font-normal text-[#164E41]">
              Better routines.
            </span>
          </h2>

          <p className="mt-4 text-sm leading-7 text-[#5D635B]">
            Explore the essentials and find what works for your everyday
            oral-care routine.
          </p>

          <div className="mt-7">
            <LinkButton href="/shop" variant="charcoal" size="lg">
              Explore the Shop
              <ArrowRight size={16} />
            </LinkButton>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
