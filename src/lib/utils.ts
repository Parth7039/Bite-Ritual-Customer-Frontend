import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatINR(amount: number, maximumFractionDigits = 0): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits,
  }).format(amount);
}

export function formatDateIN(date: string, withTime = false): string {
  return new Date(date).toLocaleString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    ...(withTime ? { hour: "numeric", minute: "2-digit" } : {}),
  });
}

export function formatStatusLabel(status: string): string {
  return status
    .replace(/_/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

const CATEGORY_LABELS: Record<string, string> = {
  toothpaste: "Toothpaste Tablets",
  toothbrush: "Toothbrushes",
  "tongue-care": "Tongue Scrapers",
  bundles: "Bundles",
};

const CATEGORY_EYEBROWS: Record<string, string> = {
  toothpaste: "DAILY ORAL CARE",
  toothbrush: "EVERYDAY ESSENTIAL",
  "tongue-care": "DAILY ESSENTIAL",
  bundles: "CURATED BUNDLE",
};

export function getCategoryLabel(category: string): string {
  return CATEGORY_LABELS[category] ?? category;
}

export function getCategoryEyebrow(category: string): string {
  return CATEGORY_EYEBROWS[category] ?? getCategoryLabel(category).toUpperCase();
}

export function isImageSource(value?: string | null): boolean {
  if (!value) return false;
  return (
    value.startsWith("http://") ||
    value.startsWith("https://") ||
    value.startsWith("/") ||
    value.startsWith("data:image/")
  );
}
