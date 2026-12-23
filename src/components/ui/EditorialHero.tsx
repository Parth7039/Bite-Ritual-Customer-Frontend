import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { FadeIn, HeadlineReveal } from "@/components/motion/MotionPrimitives";

export function EditorialHero({
  eyebrow,
  title,
  description,
  theme = "charcoal",
  icon,
  meta,
  actions,
  indexLabel,
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  theme?: "forest" | "ivory" | "charcoal";
  icon?: ReactNode;
  meta?: ReactNode;
  actions?: ReactNode;
  indexLabel?: string;
  className?: string;
}) {
  const isDark = theme === "forest" || theme === "charcoal";
  const bgClass =
    theme === "charcoal"
      ? "border-[#252B26] bg-[#141815] text-[#F7F4EC] dark-grid-bg"
      : theme === "forest"
        ? "border-[#0E332A] bg-[#164E41] text-[#F7F4EC] dark-grid-bg"
        : "border-[#DCD8CC] bg-[#F7F4EC] text-[#171B18] editorial-grid-bg";

  return (
    <section
      className={cn(
        "relative overflow-hidden border-b px-4 py-16 sm:px-6 md:py-24",
        bgClass,
        className
      )}
    >
      {indexLabel && (
        <span
          aria-hidden="true"
          className={cn(
            "font-display pointer-events-none absolute -bottom-8 right-6 select-none text-[120px] font-bold leading-none sm:text-[180px]",
            isDark ? "text-white/[0.04]" : "text-[#164E41]/[0.05]"
          )}
        >
          {indexLabel}
        </span>
      )}

      <div className="container relative">
        <div className="grid items-end gap-8 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="min-w-0">
            <div className="flex items-center gap-3">
              {icon && (
                <div
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-xl border",
                    isDark
                      ? "border-[#C8EB78]/30 bg-[#C8EB78]/10 text-[#C8EB78]"
                      : "border-[#164E41]/20 bg-[#D9E5D5] text-[#164E41]"
                  )}
                >
                  {icon}
                </div>
              )}

              <p
                className={cn(
                  "inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.26em]",
                  isDark ? "text-[#C8EB78]" : "text-[#164E41]"
                )}
              >
                <span
                  className={cn(
                    "h-2 w-2 rounded-full",
                    isDark ? "bg-[#C8EB78]" : "bg-[#164E41]"
                  )}
                />
                {eyebrow}
              </p>
            </div>

            <HeadlineReveal delay={0.05}>
              <h1
                className={cn(
                  "font-display mt-5 break-words text-[clamp(2rem,5.5vw,3.9rem)] font-bold leading-[0.98] tracking-[-0.03em]",
                  isDark ? "text-[#F7F4EC]" : "text-[#171B18]"
                )}
              >
                {title}
              </h1>
            </HeadlineReveal>
          </div>

          <FadeIn delay={0.14} y={16} className="min-w-0 lg:pb-1">
            {description && (
              <p
                className={cn(
                  "border-l-2 pl-5 text-sm leading-7 sm:text-base",
                  isDark
                    ? "border-[#C8EB78]/60 text-white/75"
                    : "border-[#164E41] text-[#5D635B]"
                )}
              >
                {description}
              </p>
            )}

            {meta && <div className="mt-5">{meta}</div>}
            {actions && (
              <div className="mt-6 flex flex-wrap gap-3">{actions}</div>
            )}
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
