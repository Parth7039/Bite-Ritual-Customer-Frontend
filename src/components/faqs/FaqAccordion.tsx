"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Plus, Search, X } from "lucide-react";
import { cn } from "@/lib/utils";

export type FaqItem = {
  question: string;
  answer: string;
  link?: {
    label: string;
    href: string;
  };
};

export type FaqSection = {
  id: string;
  title: string;
  questions: FaqItem[];
};

export function FaqAccordion({ sections }: { sections: FaqSection[] }) {
  const [query, setQuery] = useState("");
  const [openKey, setOpenKey] = useState<string | null>(
    sections[0]?.questions[0] ? `${sections[0].id}-0` : null
  );

  const filteredSections = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return sections;

    return sections
      .map((section) => ({
        ...section,
        questions: section.questions.filter(
          (faq) =>
            faq.question.toLowerCase().includes(term) ||
            faq.answer.toLowerCase().includes(term)
        ),
      }))
      .filter((section) => section.questions.length > 0);
  }, [sections, query]);

  return (
    <div className="mx-auto max-w-4xl">
      {/* Search Bar */}
      <div className="relative mb-6">
        <Search
          size={17}
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#164E41]"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search questions (e.g. tablets, hydroxyapatite, shipping, orders)..."
          aria-label="Search FAQs"
          className="w-full rounded-full border border-[#DCD8CC] bg-[#F7F4EC] py-3.5 pl-11 pr-11 text-sm text-[#171B18] outline-none transition placeholder:text-[#7B8079] focus:border-[#164E41] focus:bg-white"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
            className="absolute right-3 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#5D635B] hover:text-[#171B18]"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* Category jump pills */}
      <div className="no-scrollbar mb-12 flex gap-2 overflow-x-auto pb-2">
        {filteredSections.map((section) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            className="shrink-0 rounded-full border border-[#DCD8CC] bg-[#F7F4EC] px-4 py-2 text-xs font-bold uppercase tracking-[0.08em] text-[#171B18] transition hover:border-[#141815] hover:bg-[#141815] hover:text-[#C8EB78]"
          >
            {section.title}
          </a>
        ))}
      </div>

      {filteredSections.length === 0 ? (
        <div className="rounded-2xl border border-[#DCD8CC] bg-[#FCFAF4] p-10 text-center">
          <p className="font-display text-2xl font-bold text-[#171B18]">
            No matching questions
          </p>
          <p className="mt-2 text-sm text-[#5D635B]">
            Try another keyword or clear the search box to view all topics.
          </p>
        </div>
      ) : (
        filteredSections.map((section, sectionIndex) => (
          <div
            key={section.id}
            id={section.id}
            className={cn("scroll-mt-28", sectionIndex === 0 ? "" : "mt-14")}
          >
            <div className="mb-6 flex items-center gap-3.5">
              <span className="font-display text-2xl font-bold text-[#164E41]">
                0{sectionIndex + 1}
              </span>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#171B18]">
                {section.title}
              </h2>
            </div>

            <div className="divide-y divide-[#DCD8CC] rounded-2xl border border-[#DCD8CC] bg-[#FCFAF4] px-5 sm:px-8">
              {section.questions.map((faq, idx) => {
                const itemKey = `${section.id}-${idx}`;
                const isOpen = openKey === itemKey;

                return (
                  <div key={faq.question} className="py-5">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenKey(isOpen ? null : itemKey)}
                      className="group flex w-full items-center justify-between gap-4 text-left"
                    >
                      <span className="text-sm font-bold leading-6 text-[#171B18] transition group-hover:text-[#164E41] sm:text-base">
                        {faq.question}
                      </span>

                      <span
                        className={cn(
                          "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300",
                          isOpen
                            ? "rotate-45 border-[#141815] bg-[#141815] text-[#C8EB78]"
                            : "border-[#DCD8CC] bg-white text-[#171B18] group-hover:border-[#164E41]"
                        )}
                      >
                        <Plus size={16} />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.24 }}
                          className="overflow-hidden"
                        >
                          <div className="max-w-3xl pr-8 pt-4 text-sm leading-7 text-[#5D635B]">
                            <p>{faq.answer}</p>

                            {faq.link && (
                              <Link
                                href={faq.link.href}
                                className="mt-3 inline-flex items-center gap-2 font-bold text-[#164E41] hover:underline"
                              >
                                {faq.link.label}
                                <ArrowRight size={14} />
                              </Link>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        ))
      )}
    </div>
  );
}
