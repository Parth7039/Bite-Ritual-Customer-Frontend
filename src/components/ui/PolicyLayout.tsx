import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EditorialHero } from "./EditorialHero";
import { FadeIn } from "@/components/motion/MotionPrimitives";

export type PolicySectionItem = {
  number: string;
  title: string;
  description: string;
  points?: string[];
  note?: string;
  link?: {
    label: string;
    href: string;
  };
};

export function PolicyPageLayout({
  eyebrow,
  title,
  highlight,
  subtitle,
  lastUpdated,
  heroIcon,
  introIcon,
  introTitle,
  introBody,
  sectionsEyebrow,
  sectionsTitle,
  sections,
  extraMiddle,
  ctaIcon,
  ctaEyebrow,
  ctaTitle,
  ctaBody,
  ctaActions,
  indexLabel = "DOC",
}: {
  eyebrow: string;
  title: string;
  highlight: string;
  subtitle: string;
  lastUpdated?: string;
  heroIcon?: ReactNode;
  introIcon: ReactNode;
  introTitle: string;
  introBody: ReactNode;
  sectionsEyebrow: string;
  sectionsTitle: string;
  sections: PolicySectionItem[];
  extraMiddle?: ReactNode;
  ctaIcon: ReactNode;
  ctaEyebrow: string;
  ctaTitle: string;
  ctaBody: string;
  ctaActions: ReactNode;
  indexLabel?: string;
}) {
  return (
    <div className="bg-[#F7F4EC] text-[#171B18]">
      <EditorialHero
        theme="charcoal"
        eyebrow={eyebrow}
        icon={heroIcon}
        indexLabel={indexLabel}
        title={
          <>
            {title}{" "}
            <span className="font-editorial italic font-normal text-[#C8EB78]">
              {highlight}
            </span>
          </>
        }
        description={subtitle}
        meta={
          lastUpdated ? (
            <span className="inline-flex items-center rounded-full border border-[#C8EB78]/35 bg-[#C8EB78]/10 px-4 py-1.5 text-xs font-semibold text-[#C8EB78]">
              {lastUpdated}
            </span>
          ) : undefined
        }
      />

      {/* Overlapping Intro Highlight */}
      <section className="relative z-10 -mt-8 px-4 sm:px-6">
        <div className="container mx-auto max-w-5xl">
          <FadeIn>
            <div className="flex flex-col gap-5 rounded-2xl border border-[#DCD8CC] bg-white p-6 shadow-[0_24px_60px_-30px_rgba(20,24,21,0.22)] sm:flex-row sm:items-start sm:p-8">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#164E41] text-[#C8EB78]">
                {introIcon}
              </div>

              <div>
                <h2 className="font-display text-2xl font-bold tracking-tight text-[#171B18]">
                  {introTitle}
                </h2>
                <div className="mt-2.5 space-y-3 text-sm leading-7 text-[#5D635B]">
                  {introBody}
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Main Policy Sections with sticky dark index on desktop */}
      <section className="px-4 py-16 sm:px-6 md:py-24">
        <div className="container mx-auto max-w-6xl">
          <div className="mb-12 max-w-2xl">
            <p className="section-label">
              <span className="h-2 w-2 rounded-full bg-[#164E41]" />
              {sectionsEyebrow}
            </p>
            <h2 className="section-heading mt-3">{sectionsTitle}</h2>
          </div>

          <div className="grid gap-10 lg:grid-cols-[280px_1fr]">
            <aside className="hidden lg:block">
              <div className="sticky top-28 rounded-2xl border border-[#252B26] bg-[#141815] p-5 text-[#F7F4EC]">
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#C8EB78]">
                  Document Index
                </p>
                <nav className="mt-4 space-y-1.5" aria-label="Policy sections">
                  {sections.map((section) => (
                    <a
                      key={section.number}
                      href={`#section-${section.number}`}
                      className="flex items-baseline gap-2.5 rounded-lg px-2.5 py-2 text-xs text-white/70 transition hover:bg-white/8 hover:text-[#C8EB78]"
                    >
                      <span className="font-bold text-[#C8EB78]">
                        {section.number}
                      </span>
                      <span className="truncate">{section.title}</span>
                    </a>
                  ))}
                </nav>
              </div>
            </aside>

            <div className="space-y-4">
              {sections.map((section) => (
                <FadeIn key={section.number}>
                  <article
                    id={`section-${section.number}`}
                    className="scroll-mt-28 rounded-2xl border border-[#DCD8CC] bg-white p-6 transition-all duration-300 hover:border-[#164E41] sm:p-8"
                  >
                    <div className="flex flex-col gap-4 sm:flex-row sm:gap-6">
                      <span className="font-display text-3xl font-bold text-[#164E41] sm:pt-0.5">
                        {section.number}
                      </span>

                      <div className="min-w-0 flex-1">
                        <h3 className="font-display text-2xl font-bold tracking-tight text-[#171B18]">
                          {section.title}
                        </h3>

                        <p className="mt-3 text-sm leading-7 text-[#5D635B]">
                          {section.description}
                        </p>

                        {section.points && section.points.length > 0 && (
                          <ul className="mt-5 space-y-2.5">
                            {section.points.map((point) => (
                              <li
                                key={point}
                                className="flex gap-3 text-sm leading-6 text-[#5D635B]"
                              >
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#164E41]" />
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        {section.note && (
                          <p className="mt-5 rounded-xl border-l-4 border-[#C8EB78] bg-[#141815] px-4 py-3 text-xs leading-6 text-white/85">
                            {section.note}
                          </p>
                        )}

                        {section.link && (
                          <Link
                            href={section.link.href}
                            className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[#164E41] transition hover:gap-2.5 hover:underline"
                          >
                            {section.link.label}
                            <ArrowRight size={14} />
                          </Link>
                        )}
                      </div>
                    </div>
                  </article>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {extraMiddle}

      {/* Closing CTA */}
      <section className="px-4 py-16 sm:px-6 md:py-24">
        <FadeIn>
          <div className="container mx-auto max-w-5xl overflow-hidden rounded-2xl border border-[#0E332A] bg-[#164E41] px-6 py-14 text-center text-white dark-grid-bg sm:px-14 md:py-20">
            <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#C8EB78]/30 bg-[#C8EB78]/15 text-[#C8EB78]">
              {ctaIcon}
            </div>

            <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#C8EB78]">
              {ctaEyebrow}
            </p>

            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight md:text-5xl">
              {ctaTitle}
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/80">
              {ctaBody}
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              {ctaActions}
            </div>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
