import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function splitTextIntoWords(text: string) {
  return text.split(" ").filter(Boolean);
}

export function splitTextIntoLines(text: string) {
  return text.split("\n").filter(Boolean);
}

export function formatNumber(num: number) {
  return new Intl.NumberFormat("en-IN").format(num);
}

export function getWhatsAppLink(phone: string, message?: string) {
  const base = `https://wa.me/${phone.replace(/\D/g, "")}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export const productCategories = [
  { id: "all", label: "All Spices" },
  { id: "whole", label: "Whole Spices" },
  { id: "ground", label: "Ground Spices" },
  { id: "seeds", label: "Seeds" },
  { id: "leaves", label: "Leaves & Herbs" },
  { id: "blends", label: "Blends" },
] as const;

export type ProductCategory = (typeof productCategories)[number]["id"];
