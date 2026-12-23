import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { FadeIn } from "@/components/motion/MotionPrimitives";

export function EmptyState({
  icon,
  eyebrow,
  title,
  description,
  action,
  className,
}: {
  icon: ReactNode;
  eyebrow?: string;
  title: string;
  description: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <FadeIn>
      <div
        className={cn(
          "mx-auto max-w-xl rounded-2xl border border-[#DCD8CC] bg-white px-6 py-14 text-center shadow-[0_24px_50px_-30px_rgba(22,78,65,0.22)] sm:px-10",
          className
        )}
      >
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#141815] text-[#C8EB78]">
          {icon}
        </div>

        {eyebrow && <p className="section-label justify-center">{eyebrow}</p>}

        <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#171B18]">
          {title}
        </h2>

        <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[#5D635B]">
          {description}
        </p>

        {action && <div className="mt-8 flex justify-center">{action}</div>}
      </div>
    </FadeIn>
  );
}
