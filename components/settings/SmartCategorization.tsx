"use client"

import { useTranslations } from "next-intl"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { PlusCircle, Sparkles, X } from "lucide-react"

export function SmartCategorization() {
  const t = useTranslations("settings")

  const rules = [
    { id: 1, pattern: "UBER *", category: "Transport", added: "2023-10-14" },
    { id: 2, pattern: "NETFLIX.COM", category: "Subscriptions", added: "2023-08-01" },
    { id: 3, pattern: "STARBUCKS STORE", category: "Food & Dining", added: "2023-09-22" },
  ]

  return (
    <div className="card-lift">
      <div className="px-6 py-5 border-b border-[var(--surface-high)] flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Sparkles className="w-5 h-5 text-amber-500" />
          <h3 className="font-heading font-semibold text-lg text-[var(--on-surface)]">
            {t("smartCategorization")}
          </h3>
        </div>
        <Button size="sm" className="h-8 gap-2 bg-[var(--surface-lowest)] border border-[var(--surface-high)] hover:border-[var(--primary)] hover:text-[var(--primary)] text-xs text-[var(--on-surface-variant)]">
          <PlusCircle className="w-3.5 h-3.5" />
          {t("addRule")}
        </Button>
      </div>

      <div className="overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="border-b border-[var(--surface-high)] hover:bg-transparent">
              <TableHead className="py-2.5 px-6 font-semibold text-xs tracking-wide uppercase text-[var(--on-surface-variant)]">
                {t("merchantPattern")}
              </TableHead>
              <TableHead className="py-2.5 px-6 font-semibold text-xs tracking-wide uppercase text-[var(--on-surface-variant)]">
                {t("targetCategory")}
              </TableHead>
              <TableHead className="py-2.5 px-6 w-16"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rules.map((r) => (
              <TableRow key={r.id} className="border-b border-[var(--surface-low)] hover:bg-[var(--surface-low)] transition-colors">
                <TableCell className="py-3 px-6">
                  <code className="text-xs px-2 py-1 rounded bg-[var(--surface-high)] font-medium text-[var(--on-surface)] font-mono">
                    {r.pattern}
                  </code>
                </TableCell>
                <TableCell className="py-3 px-6">
                  <Badge variant="outline" className="border-[var(--outline-variant)] text-[var(--on-surface-variant)] text-[10px]">
                    {r.category}
                  </Badge>
                </TableCell>
                <TableCell className="py-3 px-6 text-right">
                  <Button variant="ghost" size="icon" className="h-7 w-7 text-[var(--on-surface-variant)] hover:text-[var(--expense)] hover:bg-[var(--expense)]/10 rounded-md">
                    <X className="w-3.5 h-3.5" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
