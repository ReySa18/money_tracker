"use client"

import { useTranslations } from "next-intl"
import { Progress } from "@/components/ui/progress"
import { AlertCircle, ArrowUpCircle } from "lucide-react"
import { formatCurrency, clampProgress } from "@/lib/utils"

interface BudgetHealthCardProps {
  totalSpent: number
  monthlyLimit: number
  remaining: number
  overallStatus: "on-track" | "warning" | "exceeded"
}

export function BudgetHealthCard({
  totalSpent,
  monthlyLimit,
  remaining,
  overallStatus,
}: BudgetHealthCardProps) {
  const t = useTranslations("budget")

  const progress = clampProgress(totalSpent, monthlyLimit)

  return (
    <div className="card-lift p-6 md:p-8 overflow-hidden relative">
      <div className="flex flex-col md:flex-row justify-between items-start gap-6">
        {/* Left Stats */}
        <div>
          <h3 className="text-sm font-semibold text-[var(--on-surface-variant)] uppercase tracking-wide mb-1">
            {t("overallHealth")}
          </h3>
          <div className="flex items-baseline gap-2 mt-4 ml-1">
            <span className="font-heading font-bold text-4xl text-[var(--on-surface)]">
              {formatCurrency(totalSpent)}
            </span>
            <span className="text-sm font-medium text-[var(--on-surface-variant)]">
              / {formatCurrency(monthlyLimit)}
            </span>
          </div>

          <div className="mt-8">
            <div className="flex justify-between items-center text-sm font-medium mb-3">
              <span className="text-[var(--primary)] font-semibold">{t("remaining")}: {formatCurrency(remaining)}</span>
              <span className="text-[var(--on-surface-variant)]">{progress.toFixed(1)}% {t("ofLimit")}</span>
            </div>
            <Progress 
              value={progress} 
              className="h-2.5 rounded-full overflow-hidden bg-[var(--surface-high)]"
            />
          </div>
        </div>

        {/* Right Status */}
        <div className="shrink-0 flex items-center justify-center">
          <div className="flex flex-col items-center justify-center p-6 rounded-2xl bg-[var(--surface-lowest)] border border-[var(--surface-high)] shadow-sm min-w-44">
            {overallStatus === "on-track" ? (
              <>
                <div className="w-14 h-14 rounded-full bg-[var(--income)]/10 flex items-center justify-center mb-3">
                  <ArrowUpCircle className="w-7 h-7 text-[var(--income)]" />
                </div>
                <h4 className="font-heading font-bold text-base text-[var(--income)]">{t("onTrack")}</h4>
              </>
            ) : overallStatus === "warning" ? (
              <>
                <div className="w-14 h-14 rounded-full bg-amber-500/10 flex items-center justify-center mb-3">
                  <AlertCircle className="w-7 h-7 text-amber-500" />
                </div>
                <h4 className="font-heading font-bold text-base text-amber-500">{t("warning")}</h4>
              </>
            ) : (
              <>
                <div className="w-14 h-14 rounded-full bg-[var(--expense)]/10 flex items-center justify-center mb-3">
                  <AlertCircle className="w-7 h-7 text-[var(--expense)]" />
                </div>
                <h4 className="font-heading font-bold text-base text-[var(--expense)]">{t("exceeded")}</h4>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
