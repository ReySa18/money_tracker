"use client"

import { useTranslations } from "next-intl"
import { ActiveReviewCard, PendingItemsList } from "@/components/review-queue"
import { useQueueStore } from "@/lib/stores/useQueueStore"
import { CheckSquare, AlertTriangle } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ReviewQueueClient() {
  const t = useTranslations("reviewQueue")
  const { items, activeItemId, pendingCount, bulkApproveHighConfidence } = useQueueStore()

  const activeItem = items.find((i) => i.id === activeItemId)
  const highConfidenceCount = items.filter((i) => i.status === "pending" && i.confidenceLevel === "high").length

  return (
    <div className="space-y-6 max-w-7xl">
      {/* Header & Bulk Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 card-lift p-5 bg-gradient-to-r from-[var(--surface-high)] to-transparent border-0">
        <div>
          <h2 className="font-heading font-bold text-lg text-[var(--on-surface)] flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-[var(--expense)]" />
            {pendingCount()} {t("subtitle")}
          </h2>
        </div>

        {highConfidenceCount > 0 && (
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-[var(--on-surface-variant)]">
              {highConfidenceCount} {t("highConfidence")}
            </span>
            <Button
              onClick={bulkApproveHighConfidence}
              className="gap-2 btn-primary-gradient text-white border-0 shadow-md hover:opacity-90 transition-opacity"
            >
              <CheckSquare className="w-4 h-4" />
              {t("bulkApprove")}
            </Button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Active Item Review (Left 2 cols) */}
        <div className="lg:col-span-2 space-y-4">
          {activeItem ? (
            <ActiveReviewCard item={activeItem} />
          ) : (
            <div className="card-lift p-12 flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 rounded-full bg-[var(--income)]/10 flex items-center justify-center mb-4">
                <CheckSquare className="w-8 h-8 text-[var(--income)]" />
              </div>
              <h3 className="font-heading font-bold text-lg text-[var(--on-surface)] mb-2">
                All caught up!
              </h3>
              <p className="text-sm text-[var(--on-surface-variant)] max-w-md">
                There are no pending transactions waiting for your review. Your ledger is fully synchronized.
              </p>
            </div>
          )}
        </div>

        {/* Pending Items List (Right col) */}
        <div className="lg:col-span-1">
          <PendingItemsList />
        </div>
      </div>
    </div>
  )
}
