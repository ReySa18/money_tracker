"use client"

import { useTranslations } from "next-intl"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { formatCurrency, clampProgress } from "@/lib/utils"
import { BudgetCategory } from "@/lib/mock/budgets"
import {
  ShoppingBag, Home, Gamepad2, HeartPulse, Car, UtensilsCrossed,
} from "lucide-react"

const ICON_MAP: Record<string, React.ComponentType<{ className?: string, style?: React.CSSProperties }>> = {
  Home, Car, UtensilsCrossed, Gamepad2, HeartPulse, ShoppingBag,
}

interface BudgetListProps {
  categories: BudgetCategory[]
}

export function BudgetList({ categories }: BudgetListProps) {
  const t = useTranslations("budget")

  return (
    <div className="card-lift p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h3 className="font-heading font-semibold text-base text-[var(--on-surface)]">
            {t("categoryBreakdown")}
          </h3>
        </div>
      </div>

      <div className="space-y-6">
        {categories.map((cat) => {
          const Icon = ICON_MAP[cat.icon] || ShoppingBag
          const progress = clampProgress(cat.spent, cat.limit)

          return (
            <div key={cat.id} className="group transition-all">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div
                    className="flex items-center justify-center w-8 h-8 rounded-xl shrink-0"
                    style={{ background: `${cat.color}15` }}
                  >
                    <Icon className="w-4 h-4" style={{ color: cat.color }} />
                  </div>
                  <span className="font-semibold text-sm text-[var(--on-surface)]">
                    {cat.name}
                  </span>
                </div>
                
                <div className="text-right">
                  <div className="flex items-baseline gap-1.5 justify-end">
                    <span className="font-heading font-bold text-sm text-[var(--on-surface)]">
                      {formatCurrency(cat.spent)}
                    </span>
                    <span className="text-xs text-[var(--on-surface-variant)] font-medium">
                      / {formatCurrency(cat.limit)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="relative pt-1">
                <Progress
                  value={progress}
                  className="h-2 rounded-full overflow-hidden bg-[var(--surface-high)]"
                  style={{ "--progress-color": cat.color } as React.CSSProperties}
                />
                <div className="flex justify-between mt-2.5 items-center">
                  <Badge
                    variant="outline"
                    className="text-[10px] uppercase font-bold tracking-wider px-2 py-0 border-0"
                    style={{ 
                      backgroundColor: `${cat.color}10`, 
                      color: cat.color 
                    }}
                  >
                    {t(
                      cat.status === "on-track" ? "onTrack" 
                    : cat.status === "warning" ? "warning"
                    : cat.status === "savings" ? "savings"
                    : "exceeded"
                    )}
                  </Badge>
                  <span className="text-[11px] font-semibold text-[var(--on-surface-variant)]">
                    {progress.toFixed(1)}%
                  </span>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
