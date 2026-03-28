"use client"

import { useTranslations } from "next-intl"
import { Lightbulb, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

interface SpendingInsightProps {
  insight: string
  onReview?: () => void
}

export function SpendingInsight({ insight, onReview }: SpendingInsightProps) {
  const t = useTranslations("dashboard")

  return (
    <div className="card-lift p-6 border-l-4 border-[var(--primary)]">
      <div className="flex items-start gap-3">
        <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-[var(--primary)]/10 shrink-0">
          <Lightbulb className="w-4.5 h-4.5 text-[var(--primary)]" />
        </div>
        <div className="flex-1">
          <h3 className="font-heading font-semibold text-sm text-[var(--on-surface)] mb-1.5">
            {t("spendingInsight")}
          </h3>
          <p className="text-sm text-[var(--on-surface-variant)] leading-relaxed">{insight}</p>
          <Button
            variant="ghost"
            size="sm"
            onClick={onReview}
            className="mt-3 -ml-1 text-[var(--primary)] hover:text-[var(--primary)] hover:bg-[var(--primary)]/10 gap-1.5 h-7 text-xs font-semibold"
          >
            {t("reviewTransactions")}
            <ArrowRight className="w-3.5 h-3.5" />
          </Button>
        </div>
      </div>
    </div>
  )
}
