import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  theme = "light",
  action,
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  theme?: "light" | "dark";
  action?: ReactNode;
  className?: string;
}) {
  const isCenter = align === "center";
  const isDark = theme === "dark";

  return (
    <div
      className={cn(
        "flex flex-col gap-5",
        isCenter
          ? "mx-auto max-w-3xl items-center text-center"
          : "sm:flex-row sm:items-end sm:justify-between",
        className
      )}
    >
      <div className={isCenter ? "text-center" : "max-w-2xl"}>
        <p
          className={cn(
            "inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.24em]",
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

        <h2
          className={cn(
            "font-display mt-3 break-words text-[clamp(1.75rem,3.8vw,3.25rem)] font-bold leading-[1.02] tracking-[-0.03em]",
            isDark ? "text-[#F7F4EC]" : "text-[#171B18]"
          )}
        >
          {title}
        </h2>

        {description && (
          <p
            className={cn(
              "mt-4 text-sm leading-7 sm:text-base",
              isCenter ? "mx-auto max-w-xl" : "max-w-xl",
              isDark ? "text-white/75" : "text-[#5D635B]"
            )}
          >
            {description}
          </p>
        )}
      </div>

      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
