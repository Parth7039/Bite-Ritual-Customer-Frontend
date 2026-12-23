import type {
  InputHTMLAttributes,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";
import { cn } from "@/lib/utils";

export const fieldBaseClass =
  "w-full rounded-xl border border-[#E5E2D8] bg-white px-4 py-3 text-sm text-[#292D29] outline-none transition placeholder:text-[#9CA19A] focus:border-[#164E41] focus:ring-2 focus:ring-[#164E41]/10 disabled:cursor-not-allowed disabled:bg-[#F7F4EC] disabled:text-[#6A7068]";

export function FieldLabel({
  htmlFor,
  children,
  className,
}: {
  htmlFor?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className={cn(
        "mb-2 block text-xs font-semibold uppercase tracking-[0.12em] text-[#292D29]",
        className
      )}
    >
      {children}
    </label>
  );
}

export function TextInput({
  className,
  ...props
}: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(fieldBaseClass, className)} {...props} />;
}

export function SelectInput({
  className,
  children,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select className={cn(fieldBaseClass, className)} {...props}>
      {children}
    </select>
  );
}

export function TextareaInput({
  className,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={cn(fieldBaseClass, className)} {...props} />;
}
