import type { ReactNode } from "react";
import { cn, formatStatusLabel } from "@/lib/utils";

export type BadgeVariant =
  | "forest"
  | "charcoal"
  | "lime"
  | "sage"
  | "gold"
  | "ivory"
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "muted";

const badgeVariants: Record<BadgeVariant, string> = {
  forest: "bg-[#164E41] text-white border border-[#164E41]",
  charcoal: "bg-[#141815] text-[#F7F4EC] border border-[#141815]",
  lime: "bg-[#C8EB78] text-[#141815] border border-[#B2D95E]",
  sage: "bg-[#D9E5D5] text-[#164E41] border border-[#C1D4BC]",
  gold: "bg-[#F5E8CB] text-[#785314] border border-[#D8A84E]/50",
  ivory: "bg-[#FCFAF4]/95 text-[#171B18] border border-[#DCD8CC]",
  success: "bg-emerald-50 text-emerald-800 border border-emerald-200",
  warning: "bg-amber-50 text-amber-800 border border-amber-200",
  danger: "bg-red-50 text-red-700 border border-red-200",
  info: "bg-sky-50 text-sky-800 border border-sky-200",
  muted: "bg-[#ECE9DF] text-[#5D635B] border border-[#DCD8CC]",
};

export function Badge({
  children,
  variant = "sage",
  className,
}: {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em]",
        badgeVariants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

export function getOrderStatusVariant(status: string): BadgeVariant {
  switch (status) {
    case "delivered":
    case "paid":
      return "success";
    case "cancelled":
    case "failed":
    case "delivery_failed":
    case "refunded":
      return "danger";
    case "shipped":
    case "out_for_delivery":
      return "info";
    default:
      return "warning";
  }
}

export function StatusBadge({
  status,
  prefix,
  label,
  className,
}: {
  status: string;
  prefix?: string;
  label?: string;
  className?: string;
}) {
  return (
    <Badge
      variant={getOrderStatusVariant(status)}
      className={cn("normal-case tracking-normal text-xs", className)}
    >
      {prefix ? `${prefix}: ` : ""}
      {label ?? formatStatusLabel(status)}
    </Badge>
  );
}
