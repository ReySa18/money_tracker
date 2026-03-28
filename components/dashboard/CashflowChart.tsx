"use client"

import { useState } from "react"
import { useTranslations } from "next-intl"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"
import { cn, formatCurrency } from "@/lib/utils"

type Period = "weekly" | "monthly" | "yearly"

interface CashflowChartProps {
  data: {
    weekly: { week: string; income: number; expense: number }[]
    monthly: { month: string; income: number; expense: number }[]
    yearly: { year: string; income: number; expense: number }[]
  }
}

const CustomTooltip = ({ active, payload, label }: {
  active?: boolean
  payload?: { value: number; dataKey: string; color: string }[]
  label?: string
}) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-xl border-0 shadow-xl p-3 min-w-36"
        style={{ background: "var(--surface-lowest)", boxShadow: "0 8px 32px rgba(0,0,0,0.12)" }}>
        <p className="text-xs font-semibold text-[var(--on-surface)] mb-2">{label}</p>
        {payload.map((entry) => (
          <div key={entry.dataKey} className="flex items-center justify-between gap-4 mb-1">
            <span className="text-xs text-[var(--on-surface-variant)] capitalize">{entry.dataKey}</span>
            <span className="text-xs font-semibold" style={{ color: entry.color }}>
              {formatCurrency(entry.value)}
            </span>
          </div>
        ))}
      </div>
    )
  }
  return null
}

export function CashflowChart({ data }: CashflowChartProps) {
  const t = useTranslations("dashboard")
  const [period, setPeriod] = useState<Period>("weekly")

  const periodLabels: { key: Period; label: string }[] = [
    { key: "weekly", label: "W" },
    { key: "monthly", label: "M" },
    { key: "yearly", label: "Y" },
  ]

  const chartData = data[period].map((item) => ({
    name: "week" in item ? item.week : "month" in item ? item.month : (item as { year: string }).year,
    income: item.income,
    expense: item.expense,
  }))

  return (
    <div className="card-lift p-6">
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h3 className="font-heading font-semibold text-base text-[var(--on-surface)]">
            {t("cashflowPerformance")}
          </h3>
          <p className="text-xs text-[var(--on-surface-variant)] mt-0.5">{t("weeklyAnalysis")}</p>
        </div>
        <div className="flex items-center gap-1 bg-[var(--surface-high)] rounded-lg p-1">
          {periodLabels.map((p) => (
            <button
              key={p.key}
              onClick={() => setPeriod(p.key)}
              className={cn(
                "px-3 py-1 text-xs font-semibold rounded-md transition-all",
                period === p.key
                  ? "bg-[var(--primary)] text-white shadow-sm"
                  : "text-[var(--on-surface-variant)] hover:text-[var(--on-surface)]"
              )}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={chartData} barCategoryGap="35%" barGap={4}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--outline-variant)" strokeOpacity={0.4} vertical={false} />
          <XAxis
            dataKey="name"
            tick={{ fontSize: 11, fill: "var(--on-surface-variant)", fontFamily: "Inter" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 10, fill: "var(--on-surface-variant)", fontFamily: "Inter" }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
            width={40}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: "var(--surface-high)", radius: 6 }} />
          <Legend
            iconType="circle"
            iconSize={8}
            wrapperStyle={{ fontSize: 11, fontFamily: "Inter", color: "var(--on-surface-variant)", paddingTop: 12 }}
          />
          <Bar dataKey="income" name={t("income")} fill="#006c49" radius={[4, 4, 0, 0]} />
          <Bar dataKey="expense" name={t("expenses")} fill="#b21320"  radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
