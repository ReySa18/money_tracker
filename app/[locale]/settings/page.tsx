import type { Metadata } from "next"
import { useTranslations } from "next-intl"
import { ConnectedServices, SmartCategorization, Preferences } from "@/components/settings"
import { Shield, Settings as SettingsIcon } from "lucide-react"

export const metadata: Metadata = {
  title: "Settings — Digital Ledger",
  description: "Configure your financial workspace and preferences.",
}

export default async function SettingsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  // To use useTranslations inside server component we need next-intl `getTranslations` instead,
  // but for simplicity in layout we will just pass locale down to client components when needed.
  // Alternatively we make this a client component, but let's just make it async server component 
  // and load string straight away.

  const t = (await import(`@/messages/${locale}.json`)).default.settings
  
  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-12">
      <div className="mb-6 flex items-start gap-4">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br flex items-center justify-center from-[var(--surface-high)] to-transparent shrink-0">
          <SettingsIcon className="w-6 h-6 text-[var(--on-surface)]" />
        </div>
        <div>
          <h2 className="font-heading font-bold text-2xl text-[var(--on-surface)]">
            {t.title || "Settings"}
          </h2>
          <p className="text-sm text-[var(--on-surface-variant)] mt-1.5 max-w-lg leading-relaxed">
            {t.subtitle || "Configure your financial workspace. Manage automated rules, connected services, and display preferences."}
          </p>
        </div>
      </div>

      <div className="space-y-6">
        <Preferences locale={locale} />
        <ConnectedServices />
        <SmartCategorization />
      </div>

      <div className="pt-8 flex flex-col items-center justify-center text-center">
        <Shield className="w-6 h-6 text-[var(--on-surface-variant)] mb-3 opacity-50" />
        <p className="text-[10px] uppercase tracking-widest font-bold text-[var(--on-surface-variant)] opacity-60">
          {t.security || "Your data is AES-256 encrypted"}
        </p>
        <p className="text-[10px] mt-1 text-[var(--on-surface-variant)] opacity-40 font-medium">
          {t.version || "System Version 4.2.0-Alpha"}
        </p>
      </div>
    </div>
  )
}
