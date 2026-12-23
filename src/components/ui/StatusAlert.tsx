import type { ReactNode } from "react";
import { AlertCircle, CheckCircle2, Info, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

type AlertVariant = "error" | "success" | "info" | "warning";

const alertStyles: Record<
  AlertVariant,
  { container: string; icon: ReactNode }
> = {
  error: {
    container: "border-red-200 bg-red-50/90 text-red-800",
    icon: <AlertCircle size={18} className="mt-0.5 shrink-0 text-red-600" />,
  },
  success: {
    container: "border-[#C6DBC3] bg-[#EBF3E9] text-[#164E41]",
    icon: (
      <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[#164E41]" />
    ),
  },
  info: {
    container: "border-[#D9E5D5] bg-[#F7F4EC] text-[#292D29]",
    icon: <Info size={18} className="mt-0.5 shrink-0 text-[#164E41]" />,
  },
  warning: {
    container: "border-[#D8A84E]/45 bg-[#FCF6E8] text-[#6E4B10]",
    icon: (
      <AlertTriangle size={18} className="mt-0.5 shrink-0 text-[#B8862D]" />
    ),
  },
};

export function StatusAlert({
  variant = "info",
  children,
  className,
  role,
}: {
  variant?: AlertVariant;
  children: ReactNode;
  className?: string;
  role?: "alert" | "status";
}) {
  const { container, icon } = alertStyles[variant];

  return (
    <div
      role={role ?? (variant === "error" ? "alert" : "status")}
      className={cn(
        "flex items-start gap-3 rounded-2xl border px-4 py-3.5 text-sm leading-6",
        container,
        className
      )}
    >
      {icon}
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
