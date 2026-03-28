// Application-wide constants

export const LOCALES = ["en", "id"] as const
export type Locale = (typeof LOCALES)[number]
export const DEFAULT_LOCALE: Locale = "en"

export const CATEGORIES = [
  { id: "housing", label: "Housing", icon: "Home", color: "#0050cb" },
  { id: "food", label: "Food & Dining", icon: "UtensilsCrossed", color: "#f59e0b" },
  { id: "transport", label: "Transport", icon: "Car", color: "#8b5cf6" },
  { id: "entertainment", label: "Entertainment", icon: "Gamepad2", color: "#ec4899" },
  { id: "shopping", label: "Shopping", icon: "ShoppingBag", color: "#06b6d4" },
  { id: "utilities", label: "Utilities", icon: "Lightbulb", color: "#10b981" },
  { id: "health", label: "Health", icon: "HeartPulse", color: "#ef4444" },
  { id: "income", label: "Income", icon: "TrendingUp", color: "#006c49" },
  { id: "travel", label: "Travel", icon: "Plane", color: "#f97316" },
  { id: "subscription", label: "Subscriptions", icon: "RefreshCw", color: "#6366f1" },
  { id: "other", label: "Other", icon: "MoreHorizontal", color: "#9ca3af" },
] as const

export const TRANSACTION_SOURCES = [
  { id: "bank_sync", label: "Bank Sync", icon: "Landmark" },
  { id: "email", label: "Email Import", icon: "Mail" },
  { id: "telegram", label: "Telegram Bot", icon: "Send" },
  { id: "manual", label: "Manual Entry", icon: "PenLine" },
  { id: "sms", label: "SMS", icon: "MessageSquare" },
] as const

export const CURRENCIES = [
  { code: "USD", symbol: "$", label: "US Dollar" },
  { code: "EUR", symbol: "€", label: "Euro" },
  { code: "GBP", symbol: "£", label: "British Pound" },
  { code: "IDR", symbol: "Rp", label: "Indonesian Rupiah" },
  { code: "JPY", symbol: "¥", label: "Japanese Yen" },
] as const

export const TIMEZONES = [
  { value: "America/New_York", label: "(GMT-05:00) Eastern Time" },
  { value: "America/Los_Angeles", label: "(GMT-08:00) Pacific Time" },
  { value: "Europe/London", label: "(GMT+00:00) London" },
  { value: "Asia/Jakarta", label: "(GMT+07:00) Jakarta" },
  { value: "Asia/Tokyo", label: "(GMT+09:00) Tokyo" },
] as const

export const LANGUAGES = [
  { code: "en", label: "English (US)", flag: "🇺🇸" },
  { code: "id", label: "Bahasa Indonesia", flag: "🇮🇩" },
] as const

export const NAV_ITEMS = [
  { id: "dashboard", href: "/dashboard", icon: "LayoutDashboard", labelKey: "nav.dashboard" },
  { id: "transactions", href: "/transactions", icon: "CreditCard", labelKey: "nav.transactions" },
  { id: "review-queue", href: "/review-queue", icon: "ClipboardCheck", labelKey: "nav.reviewQueue", badge: true },
  { id: "budget", href: "/budget", icon: "PieChart", labelKey: "nav.budget" },
  { id: "settings", href: "/settings", icon: "Settings", labelKey: "nav.settings" },
] as const
