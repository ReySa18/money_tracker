import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import dayjs from "dayjs"
import utc from "dayjs/plugin/utc"
import timezonePlugin from "dayjs/plugin/timezone"
import { usePreferencesStore } from "./stores/usePreferencesStore"

dayjs.extend(utc)
dayjs.extend(timezonePlugin)

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(
  amount: number,
  fallbackCurrency?: string,
  fallbackLocale?: string
): string {
  // Gracefully fallback during SSR or if store isn't ready
  let currency = fallbackCurrency || "USD"
  let locale = fallbackLocale || "en-US"
  
  if (typeof window !== "undefined") {
    const preferences = usePreferencesStore.getState()
    currency = preferences.currency || currency
    if (currency === "IDR") locale = "id-ID"
    if (currency === "EUR") locale = "de-DE"
    if (currency === "GBP") locale = "en-GB"
  }

  // Simulated exchange rates (Base: 1 USD)
  const EXCHANGE_RATES: Record<string, number> = {
    USD: 1,
    IDR: 15500, // 1 USD = ~15,500 IDR
    EUR: 0.92,  // 1 USD = ~0.92 EUR
    GBP: 0.79,  // 1 USD = ~0.79 GBP
  }

  const rate = EXCHANGE_RATES[currency] || 1
  const finalAmount = amount * rate

  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    minimumFractionDigits: currency === "IDR" ? 0 : 2,
    maximumFractionDigits: currency === "IDR" ? 0 : 2,
  }).format(finalAmount)
}

export function formatDate(date: string | Date, format: string = "MMM DD, YYYY"): string {
  let tz = "America/New_York"
  if (typeof window !== "undefined") {
    tz = usePreferencesStore.getState().timezone || tz
  }
  return dayjs(date).tz(tz).format(format)
}

export function formatRelativeDate(date: string | Date): string {
  let tz = "America/New_York"
  if (typeof window !== "undefined") {
    tz = usePreferencesStore.getState().timezone || tz
  }
  
  const d = dayjs(date).tz(tz)
  const now = dayjs().tz(tz)
  const diffHours = now.diff(d, "hour")

  if (diffHours < 1) return "Just now"
  if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? "s" : ""} ago`
  if (diffHours < 48) return "Yesterday"
  return d.format("MMM DD, YYYY")
}

export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export function getConfidenceColor(confidence: number): string {
  if (confidence >= 80) return "income"
  if (confidence >= 60) return "warning"
  return "expense"
}

export function getConfidenceLabel(confidence: number): string {
  if (confidence >= 80) return "High"
  if (confidence >= 60) return "Medium"
  return "Low"
}

export function clampProgress(value: number, max: number): number {
  return Math.min((value / max) * 100, 100)
}
