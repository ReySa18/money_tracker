"use client"

import { useTranslations } from "next-intl"
import { usePathname, useRouter } from "next/navigation"
import { useTheme } from "next-themes"
import { Globe, Clock, Palette, CheckCircle2, Moon, Sun, Monitor } from "lucide-react"
import { usePreferencesStore } from "@/lib/stores/usePreferencesStore"
import { useEffect, useState } from "react"

export function Preferences({ locale }: { locale: string }) {
  const t = useTranslations("settings")
  const { theme, setTheme } = useTheme()
  const router = useRouter()
  const pathname = usePathname()
  
  const { currency, setCurrency, timezone, setTimezone } = usePreferencesStore()
  const [mounted, setMounted] = useState(false)



  useEffect(() => {
    setMounted(true)
  }, [])

  const handleLocaleChange = (newLocale: string) => {
    const newPath = pathname.replace(`/${locale}`, `/${newLocale}`)
    router.push(newPath)
  }

  if (!mounted) {
    return (
      <div className="card-lift">
        <div className="px-6 py-5 border-b border-[var(--surface-high)] flex items-center gap-3">
          <Globe className="w-5 h-5 text-[#8b5cf6]" />
          <h3 className="font-heading font-semibold text-lg text-[var(--on-surface)]">
            {t("preferences")}
          </h3>
        </div>
        <div className="p-6 space-y-6 opacity-0"></div>
      </div>
    )
  }

  return (
    <div className="card-lift">
      <div className="px-6 py-5 border-b border-[var(--surface-high)] flex items-center gap-3">
        <Globe className="w-5 h-5 text-[#8b5cf6]" />
        <h3 className="font-heading font-semibold text-lg text-[var(--on-surface)]">
          {t("preferences")}
        </h3>
      </div>
      
      <div className="p-6 space-y-6">
        {/* Language */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Globe className="w-4.5 h-4.5 text-[var(--on-surface-variant)]" />
            <span className="font-medium text-sm text-[var(--on-surface)]">{t("language")}</span>
          </div>
          <div className="flex bg-[var(--surface-low)] p-1 rounded-xl">
            <button
              onClick={() => handleLocaleChange("en")}
              className={`flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg transition-all ${
                locale === "en" ? "bg-[var(--surface)] text-[var(--primary)] shadow-sm" : "text-[var(--on-surface-variant)] hover:text-[var(--on-surface)]"
              }`}
            >
              🇺🇸 English
              {locale === "en" && <CheckCircle2 className="w-3.5 h-3.5" />}
            </button>
            <button
              onClick={() => handleLocaleChange("id")}
              className={`flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg transition-all ${
                locale === "id" ? "bg-[var(--surface)] text-[var(--primary)] shadow-sm" : "text-[var(--on-surface-variant)] hover:text-[var(--on-surface)]"
              }`}
            >
              🇮🇩 Indonesian
              {locale === "id" && <CheckCircle2 className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {/* Currency */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="font-heading text-lg font-bold text-[var(--on-surface-variant)] w-4.5 text-center">$</span>
            <span className="font-medium text-sm text-[var(--on-surface)]">{t("primaryCurrency")}</span>
          </div>
          <select 
            className="h-10 px-3 py-2 rounded-xl border border-[var(--surface-high)] bg-[var(--surface-low)] text-sm font-medium text-[var(--on-surface)] focus:ring-1 focus:ring-[var(--primary)] outline-none min-w-48 appearance-none cursor-pointer"
            value={currency}
            onChange={(e) => {
              setCurrency(e.target.value)
              window.location.reload()
            }}
          >
            <option value="USD">🇺🇸 USD - US Dollar</option>
            <option value="IDR">🇮🇩 IDR - Indonesian Rupiah</option>
            <option value="EUR">🇪🇺 EUR - Euro</option>
            <option value="GBP">🇬🇧 GBP - British Pound</option>
          </select>
        </div>

        {/* Timezone */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Clock className="w-4.5 h-4.5 text-[var(--on-surface-variant)]" />
            <span className="font-medium text-sm text-[var(--on-surface)]">{t("timezone")}</span>
          </div>
          <select 
            className="h-10 px-3 py-2 rounded-xl border border-[var(--surface-high)] bg-[var(--surface-low)] text-sm font-medium text-[var(--on-surface)] focus:ring-1 focus:ring-[var(--primary)] outline-none min-w-48 appearance-none cursor-pointer"
            value={timezone}
            onChange={(e) => {
              setTimezone(e.target.value)
              window.location.reload()
            }}
          >
            <option value="America/New_York">(GMT-05:00) Eastern Time</option>
            <option value="America/Los_Angeles">(GMT-08:00) Pacific Time</option>
            <option value="Asia/Jakarta">(GMT+07:00) Jakarta</option>
          </select>
        </div>

        {/* Appearance */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Palette className="w-4.5 h-4.5 text-[var(--on-surface-variant)]" />
            <span className="font-medium text-sm text-[var(--on-surface)]">{t("appearance")}</span>
          </div>
          
          <div className="flex bg-[var(--surface-low)] p-1 rounded-xl">
            <button
              onClick={() => setTheme("light")}
              className={`flex items-center justify-center w-10 h-10 rounded-lg transition-all ${
                theme === "light" ? "bg-[var(--surface)] text-[var(--primary)] shadow-sm" : "text-[var(--on-surface-variant)] hover:text-[var(--on-surface)]"
              }`}
            >
              <Sun className="w-4.5 h-4.5" />
            </button>
            <button
              onClick={() => setTheme("dark")}
              className={`flex items-center justify-center w-10 h-10 rounded-lg transition-all ${
                theme === "dark" ? "bg-[var(--surface)] text-[var(--primary)] shadow-sm" : "text-[var(--on-surface-variant)] hover:text-[var(--on-surface)]"
              }`}
            >
              <Moon className="w-4.5 h-4.5" />
            </button>
            <button
              onClick={() => setTheme("system")}
              className={`flex items-center justify-center w-10 h-10 rounded-lg transition-all ${
                theme === "system" ? "bg-[var(--surface)] text-[var(--primary)] shadow-sm" : "text-[var(--on-surface-variant)] hover:text-[var(--on-surface)]"
              }`}
            >
              <Monitor className="w-4.5 h-4.5" />
            </button>
          </div>
        </div>

      </div>
    </div>
  )
}
