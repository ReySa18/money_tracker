"use client"

import { useTranslations } from "next-intl"
import { Bot, Mail, CheckCircle, RefreshCcw } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ConnectedServices() {
  const t = useTranslations("settings")

  return (
    <div className="card-lift">
      <div className="px-6 py-5 border-b border-[var(--surface-high)] flex items-center gap-3">
        <RefreshCcw className="w-5 h-5 text-[var(--primary)]" />
        <h3 className="font-heading font-semibold text-lg text-[var(--on-surface)]">
          {t("connectedServices")}
        </h3>
      </div>
      
      <div className="divide-y divide-[var(--surface-high)]">
        {/* Telegram Bot */}
        <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-[#0088cc]/10 shrink-0">
              <Bot className="w-6 h-6 text-[#0088cc]" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h4 className="font-heading font-semibold text-[var(--on-surface)]">{t("telegramBot")}</h4>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-[var(--income)]/10 text-[var(--income)] uppercase tracking-wide">
                  {t("active")}
                </span>
              </div>
              <p className="text-sm text-[var(--on-surface-variant)] leading-relaxed max-w-sm">
                {t("telegramDesc")}
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-2 min-w-32">
            <Button variant="outline" size="sm" className="w-full text-xs hover:text-[var(--primary)] border-[var(--surface-highest)]">
              {t("configureAliases")}
            </Button>
            <Button variant="ghost" size="sm" className="w-full text-xs text-[var(--expense)] hover:bg-[var(--expense)]/10 hover:text-[var(--expense)]">
              {t("disconnect")}
            </Button>
          </div>
        </div>

        {/* Email Integration */}
        <div className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-[var(--expense)]/10 shrink-0 opacity-60">
              <Mail className="w-6 h-6 text-[var(--expense)]" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h4 className="font-heading font-semibold text-[var(--on-surface)] opacity-70">{t("emailIntegration")}</h4>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-[var(--surface-high)] text-[var(--on-surface-variant)] uppercase tracking-wide">
                  {t("disconnected")}
                </span>
              </div>
              <p className="text-sm text-[var(--on-surface-variant)] leading-relaxed max-w-sm">
                {t("emailDesc")}
              </p>
            </div>
          </div>
          <Button className="md:w-32 h-9 text-xs btn-primary-gradient border-0 text-white">
            {t("connect")}
          </Button>
        </div>
      </div>
    </div>
  )
}
