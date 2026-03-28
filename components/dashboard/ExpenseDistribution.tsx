"use client"

import { useTranslations } from "next-intl"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts"
import { formatCurrency } from "@/lib/utils"

interface ExpenseDistributionProps {
  data: { category: string; amount: number; percentage: number; color: string }[]
  total: number
}

const CustomTooltip = ({ active, payload }: {
  active?: boolean
  payload?: { payload: { category: string; amount: number; percentage: number; color: string } }[]
}) => {
  if (active && payload && payload.length) {
    const d = payload[0].payload
    return (
      <div
        className="rounded-xl border-0 shadow-xl p-3 min-w-32"
        style={{ background: "var(--surface-lowest)", boxShadow: "0 8px 32px rgba(0,0,0,0.12)" }}
      >
        <p className="text-xs font-semibold text-[var(--on-surface)] mb-1">{d.category}</p>
        <p className="text-sm font-bold" style={{ color: d.color }}>{formatCurrency(d.amount)}</p>
        <p className="text-xs text-[var(--on-surface-variant)]">{d.percentage}%</p>
      </div>
    )
  }
  return null
}

export function ExpenseDistribution({ data, total }: ExpenseDistributionProps) {
  const t = useTranslations("dashboard")

  return (
    <div className="card-lift p-6">
      <h3 className="font-heading font-semibold text-base text-[var(--on-surface)] mb-5">
        {t("expenseDistribution")}
      </h3>

      <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-8 w-full">
        {/* Donut chart */}
        <div className="relative shrink-0 w-[144px] h-[144px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={68}
                paddingAngle={2}
                dataKey="amount"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          {/* Center total */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none px-2">
            <p className="text-[10px] text-[var(--on-surface-variant)] uppercase tracking-wide font-medium leading-none mb-1">
              {t("total")}
            </p>
            <p 
              className="font-bold font-heading text-[var(--on-surface)] text-center leading-tight tracking-tight px-1 w-[90%]"
              style={{ fontSize: "clamp(10px, 1.5vw, 13px)", wordBreak: "break-word" }}
            >
              {formatCurrency(total)}
            </p>
          </div>
        </div>

        {/* Category list */}
        <div className="flex-1 min-w-[200px] w-full space-y-4">
          {data.map((item) => (
            <div key={item.category} className="flex items-center gap-3">
              <div
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ backgroundColor: item.color }}
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-medium text-[var(--on-surface)] truncate">{item.category}</span>
                  <span className="text-xs text-[var(--on-surface-variant)] ml-2 shrink-0">{item.percentage}%</span>
                </div>
                <div className="h-1 bg-[var(--surface-high)] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${item.percentage}%`, backgroundColor: item.color }}
                  />
                </div>
              </div>
              <span className="text-xs font-semibold text-[var(--on-surface)] shrink-0">
                {formatCurrency(item.amount)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
