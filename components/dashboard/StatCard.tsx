"use client"

import { TrendingUp, TrendingDown, CheckCircle } from "lucide-react"
import { useTranslations } from "next-intl"
import { cn, formatCurrency } from "@/lib/utils"

interface StatCardProps {
  type: "income" | "expense" | "cashflow"
  amount: number
  change?: number
  previousAmount?: number
  currency?: string
}

export function StatCard({ type, amount, change, previousAmount, currency = "USD" }: StatCardProps) {
  const t = useTranslations("dashboard")

  const config = {
    income: {
      label: t("totalIncome"),
      icon: TrendingUp,
      iconBg: "bg-[var(--income)]/10",
      iconColor: "text-[var(--income)]",
      amountColor: "text-[var(--income)]",
      changeIcon: TrendingUp,
      changeColor: "text-[var(--income)]",
    },
    expense: {
      label: t("totalExpense"),
      icon: TrendingDown,
      iconBg: "bg-[var(--expense)]/10",
      iconColor: "text-[var(--expense)]",
      amountColor: "text-[var(--expense)]",
      changeIcon: TrendingUp,
      changeColor: "text-[var(--expense)]",
    },
    cashflow: {
      label: t("netCashflow"),
      icon: CheckCircle,
      iconBg: "bg-[var(--primary)]/10",
      iconColor: "text-[var(--primary)]",
      amountColor: "text-[var(--on-surface)]",
      changeIcon: CheckCircle,
      changeColor: "text-[var(--income)]",
    },
  }

  const c = config[type]
  const Icon = c.icon

  return (
    <div className="card-lift p-6 flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className={cn("flex items-center justify-center w-10 h-10 rounded-xl", c.iconBg)}>
          <Icon className={cn("w-5 h-5", c.iconColor)} />
        </div>
        {type === "cashflow" && (
          <span className="flex items-center gap-1.5 text-xs font-medium text-[var(--income)] bg-[var(--income)]/10 px-2.5 py-1 rounded-full">
            <CheckCircle className="w-3.5 h-3.5" />
            {t("healthy")}
          </span>
        )}
      </div>

      {/* Label */}
      <p className="label-md text-[var(--on-surface-variant)]">{c.label}</p>

      {/* Amount */}
      <p className={cn("font-heading text-3xl font-bold tracking-tight", c.amountColor)} suppressHydrationWarning>
        {type === "expense" ? "-" : ""}{formatCurrency(Math.abs(amount), currency)}
      </p>

      {/* Change / subtitle */}
      {type === "cashflow" ? (
        <p className="text-xs text-[var(--on-surface-variant)]">{t("availableForInvestment")}</p>
      ) : change !== undefined && previousAmount !== undefined ? (
        <div className="flex items-center gap-1.5">
          <TrendingUp className={cn("w-3.5 h-3.5", c.changeColor)} />
          <span className={cn("text-xs font-semibold", c.changeColor)}>{change}%</span>
          <span className="text-xs text-[var(--on-surface-variant)]" suppressHydrationWarning>
            {t("vsLastMonth")} ({formatCurrency(previousAmount, currency)})
          </span>
        </div>
      ) : null}
    </div>
  )
}
