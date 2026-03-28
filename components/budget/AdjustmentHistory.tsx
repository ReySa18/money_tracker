"use client"

import { useTranslations } from "next-intl"
import { formatCurrency, formatDate } from "@/lib/utils"
import { BudgetAdjustment } from "@/lib/mock/budgets"
import { 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

interface AdjustmentHistoryProps {
  adjustments: BudgetAdjustment[]
}

export function AdjustmentHistory({ adjustments }: AdjustmentHistoryProps) {
  const t = useTranslations("budget")

  return (
    <div className="card-lift">
      <div className="px-6 py-4 border-b border-[var(--surface-high)]">
        <h3 className="font-heading font-semibold text-base text-[var(--on-surface)]">
          {t("recentAdjustments")}
        </h3>
      </div>
      
      <div className="overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="border-b border-[var(--surface-high)] hover:bg-transparent">
              <TableHead className="py-2.5 px-6 bg-[var(--surface-low)] font-semibold text-xs tracking-wide uppercase text-[var(--on-surface-variant)]">
                {t("date")}
              </TableHead>
              <TableHead className="py-2.5 px-6 bg-[var(--surface-low)] font-semibold text-xs tracking-wide uppercase text-[var(--on-surface-variant)]">
                {t("category")}
              </TableHead>
              <TableHead className="py-2.5 px-6 bg-[var(--surface-low)] font-semibold text-xs tracking-wide uppercase text-[var(--on-surface-variant)]">
                {t("reason")}
              </TableHead>
              <TableHead className="py-2.5 px-6 bg-[var(--surface-low)] font-semibold text-xs tracking-wide uppercase text-[var(--on-surface-variant)] text-right">
                {t("adjustment")}
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {adjustments.map((adj) => (
              <TableRow key={adj.id} className="border-b border-[var(--surface-low)] last:border-0 hover:bg-[var(--surface-low)] transition-colors">
                <TableCell className="py-3 px-6 text-sm text-[var(--on-surface-variant)] font-medium">
                  {formatDate(adj.date, "MMM DD, YYYY")}
                </TableCell>
                <TableCell className="py-3 px-6 text-sm font-semibold text-[var(--on-surface)]">
                  {adj.category}
                </TableCell>
                <TableCell className="py-3 px-6 text-sm text-[var(--on-surface)]">
                  {adj.reason}
                </TableCell>
                <TableCell className="py-3 px-6 text-right font-bold text-sm">
                  <span className={adj.adjustment > 0 ? "amount-income" : adj.adjustment < 0 ? "amount-expense" : "text-[var(--on-surface-variant)]"}>
                    {adj.adjustment > 0 ? "+" : ""}{formatCurrency(adj.adjustment)}
                  </span>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
