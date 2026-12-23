"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";
import Link, { type LinkProps } from "next/link";
import { LoaderCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export type ButtonVariant =
  | "primary"
  | "charcoal"
  | "lime"
  | "secondary"
  | "ivory"
  | "outlineLight"
  | "ghost"
  | "danger";

export type ButtonSize = "sm" | "md" | "lg";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-[#164E41] text-white border border-[#164E41] hover:bg-[#0E332A] hover:border-[#0E332A] shadow-[0_12px_28px_-14px_rgba(22,78,65,0.65)]",
  charcoal:
    "bg-[#141815] text-[#F7F4EC] border border-[#141815] hover:bg-[#232924] shadow-[0_12px_28px_-14px_rgba(20,24,21,0.6)]",
  lime:
    "bg-[#C8EB78] text-[#141815] border border-[#C8EB78] hover:bg-[#D7F396] shadow-[0_12px_28px_-12px_rgba(200,235,120,0.45)]",
  secondary:
    "bg-transparent text-[#171B18] border border-[#171B18] hover:bg-[#171B18] hover:text-[#F7F4EC]",
  ivory:
    "bg-[#F7F4EC] text-[#141815] border border-[#F7F4EC] hover:bg-white shadow-sm",
  outlineLight:
    "bg-transparent text-white border border-white/35 hover:border-[#C8EB78] hover:text-[#C8EB78]",
  ghost:
    "bg-white text-[#171B18] border border-[#DCD8CC] hover:border-[#164E41] hover:text-[#164E41] hover:bg-[#F7F4EC]",
  danger:
    "bg-red-600 text-white border border-red-600 hover:bg-red-700",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-xs gap-1.5",
  md: "px-6 py-3 text-xs sm:text-sm gap-2",
  lg: "px-7 py-4 text-xs sm:text-sm gap-2.5",
};

const baseClasses =
  "inline-flex items-center justify-center rounded-full font-bold uppercase tracking-[0.08em] transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 disabled:active:scale-100";

export function buttonClasses(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  className?: string
) {
  return cn(baseClasses, variantStyles[variant], sizeStyles[size], className);
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  children: ReactNode;
};

export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  className,
  children,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={buttonClasses(variant, size, className)}
      {...props}
    >
      {loading && <LoaderCircle size={15} className="animate-spin" />}
      {children}
    </button>
  );
}

type LinkButtonProps = LinkProps & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
};

export function LinkButton({
  variant = "primary",
  size = "md",
  className,
  children,
  ariaLabel,
  ...props
}: LinkButtonProps) {
  return (
    <Link
      aria-label={ariaLabel}
      className={buttonClasses(variant, size, className)}
      {...props}
    >
      {children}
    </Link>
  );
}
