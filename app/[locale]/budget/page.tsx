import type { Metadata } from "next"
import { useTranslations } from "next-intl"
import { BudgetHealthCard, BudgetList, AdjustmentHistory } from "@/components/budget"
import { SpendingInsight } from "@/components/dashboard/SpendingInsight"
import { mockBudget } from "@/lib/mock/budgets"
import { AlertTriangle, TrendingUp } from "lucide-react"

export const metadata: Metadata = {
  title: "Budget — Digital Ledger",
  description: "Track your category limits, review adjustments, and monitor financial health.",
}

export default function BudgetPage() {
  const t = useTranslations("budget")
  const b = mockBudget

  return (
    <div className="space-y-6 max-w-7xl">
      <div className="flex flex-col md:flex-row justify-between md:items-end gap-3 mb-6">
        <div>
          <p className="text-sm text-[var(--on-surface-variant)] font-medium uppercase tracking-wider mb-1">
            {t("currentPeriod")}
          </p>
          <h2 className="font-heading font-bold text-2xl text-[var(--on-surface)] flex items-center gap-2">
            {b.period}
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <BudgetHealthCard 
            totalSpent={b.totalSpent}
            monthlyLimit={b.monthlyLimit}
            remaining={b.remaining}
            overallStatus={b.overallStatus}
          />

          {b.criticalAlerts.length > 0 && (
            <div className="card-lift p-5 border-l-4 border-amber-500 bg-gradient-to-r from-amber-500/5 to-transparent">
              <div className="flex items-center gap-3 mb-3">
                <AlertTriangle className="w-5 h-5 text-amber-500" />
                <h3 className="font-heading font-bold text-sm text-[var(--on-surface)]">
                  {t("criticalAlerts")}
                </h3>
              </div>
              <ul className="space-y-2">
                {b.criticalAlerts.map((alert, idx) => (
                  <li key={idx} className="flex items-start justify-between text-sm">
                    <span className="font-semibold text-[var(--on-surface)]">{alert.category}</span>
                    <span className="text-amber-600 font-medium">{alert.message}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <SpendingInsight insight={b.aiProjection} />

          <AdjustmentHistory adjustments={b.recentAdjustments} />
        </div>

        <div className="lg:col-span-1">
          <BudgetList categories={b.categories} />
        </div>
      </div>
    </div>
  )
}
