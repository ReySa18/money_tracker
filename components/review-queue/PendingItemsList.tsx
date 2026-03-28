"use client"

import { useTranslations } from "next-intl"
import { CheckCircle, AlertTriangle, XCircle, ChevronRight, Mail, MessageSquare, Bot, FileText } from "lucide-react"
import { cn, formatCurrency, formatRelativeDate, getConfidenceLabel } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { useQueueStore } from "@/lib/stores/useQueueStore"
import { ReviewQueueItem } from "@/lib/mock/review-queue"

const SOURCE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  telegram: Bot,
  email: Mail,
  sms: MessageSquare,
  bank_sync: CheckCircle,
  manual: FileText,
}

function ConfidenceIcon({ level }: { level: string }) {
  if (level === "high") return <CheckCircle className="w-3.5 h-3.5 text-[var(--income)]" />
  if (level === "medium") return <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
  return <XCircle className="w-3.5 h-3.5 text-[var(--expense)]" />
}

function StatusBadge({ status }: { status: string }) {
  const configs = {
    approved: { color: "var(--income)", bg: "var(--income-container)", label: "Approved" },
    rejected: { color: "var(--expense)", bg: "var(--expense-container)", label: "Rejected" },
    draft: { color: "#f59e0b", bg: "#f59e0b20", label: "Draft" },
  }
  const c = configs[status as keyof typeof configs]
  if (!c) return null
  return (
    <Badge
      className="text-[9px] font-semibold px-1.5 py-0.5 border-0"
      style={{ background: c.bg, color: c.color }}
    >
      {c.label}
    </Badge>
  )
}

export function PendingItemsList() {
  const t = useTranslations("reviewQueue")
  const { items, activeItemId, setActiveItem } = useQueueStore()

  const nonActiveItems = items.filter((i) => i.id !== activeItemId)

  return (
    <div className="card-lift overflow-hidden">
      <div className="px-4 py-3.5 border-b border-[var(--surface-high)] bg-[var(--surface-low)]">
        <h3 className="font-heading font-semibold text-sm text-[var(--on-surface)]">
          {t("otherPending")}
        </h3>
      </div>

      <div className="divide-y divide-[var(--surface-high)] overflow-y-auto max-h-[560px]">
        {nonActiveItems.map((item) => {
          const SourceIcon = SOURCE_ICONS[item.source] || Mail
          return (
            <button
              key={item.id}
              onClick={() => item.status === "pending" && setActiveItem(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3.5 text-left transition-colors",
                item.status === "pending"
                  ? "hover:bg-[var(--surface-low)] cursor-pointer"
                  : "opacity-60 cursor-default"
              )}
            >
              <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-[var(--surface-high)] shrink-0">
                <SourceIcon className="w-3.5 h-3.5 text-[var(--on-surface-variant)]" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <p className="text-xs font-semibold text-[var(--on-surface)] truncate">{item.merchant}</p>
                  <StatusBadge status={item.status} />
                </div>
                <p className="text-[10px] text-[var(--on-surface-variant)]">
                  {item.sourceLabel} · {formatRelativeDate(item.capturedAt)}
                </p>
              </div>
              <div className="text-right shrink-0">
                <p className="text-sm font-bold amount-expense">{formatCurrency(item.amount)}</p>
                <div className="flex items-center gap-0.5 justify-end mt-0.5">
                  <ConfidenceIcon level={item.confidenceLevel} />
                  <span className="text-[10px] text-[var(--on-surface-variant)]">
                    {item.confidence}%
                  </span>
                </div>
              </div>
              {item.status === "pending" && (
                <ChevronRight className="w-4 h-4 text-[var(--on-surface-variant)] shrink-0" />
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
