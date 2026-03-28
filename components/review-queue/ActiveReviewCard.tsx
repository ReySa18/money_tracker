"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { useTranslations } from "next-intl"
import { toast } from "sonner"
import {
  Send, Mail, MessageSquare, CheckCircle, AlertTriangle,
  XCircle, Trash2, FileText, CheckSquare, Info, ChevronDown,
  ChevronRight, Sparkles, Bot,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { cn, formatCurrency, formatDate, getConfidenceLabel } from "@/lib/utils"
import { useQueueStore } from "@/lib/stores/useQueueStore"
import { CATEGORIES } from "@/lib/constants"
import { ReviewQueueItem } from "@/lib/mock/review-queue"

const schema = z.object({
  merchant: z.string().min(1, "Merchant is required"),
  amount: z.coerce.number().min(0.01, "Amount must be > 0"),
  category: z.string().min(1, "Category is required"),
  date: z.string().min(1, "Date is required"),
  notes: z.string().optional(),
})

type FormData = z.infer<typeof schema>

const SOURCE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  telegram: Bot,
  email: Mail,
  sms: MessageSquare,
  bank_sync: CheckCircle,
  manual: FileText,
}

function ConfidenceBadge({ confidence, level }: { confidence: number; level: string }) {
  const color = level === "high" ? "var(--income)" : level === "medium" ? "#f59e0b" : "var(--expense)"
  const Icon = level === "high" ? CheckCircle : level === "medium" ? AlertTriangle : XCircle
  return (
    <div className="flex items-center gap-1.5">
      <Icon className="w-3.5 h-3.5" style={{ color }} />
      <span className="text-xs font-semibold" style={{ color }}>
        {getConfidenceLabel(confidence)} ({confidence}%)
      </span>
      <Progress
        value={confidence}
        className="w-16 h-1.5 bg-[var(--surface-high)]"
        style={{ "--progress-color": color } as React.CSSProperties}
      />
    </div>
  )
}

interface ActiveReviewCardProps {
  item: ReviewQueueItem
}

export function ActiveReviewCard({ item }: ActiveReviewCardProps) {
  const t = useTranslations("reviewQueue")
  const { approveItem, rejectItem, saveDraft, updateItem } = useQueueStore()
  const SourceIcon = SOURCE_ICONS[item.source] || Mail

  const form = useForm({
    resolver: zodResolver(schema) as any,
    defaultValues: {
      merchant: item.merchant,
      amount: Math.abs(item.amount),
      category: item.category,
      date: item.date,
      notes: item.notes,
    },
  })

  const handleApprove = form.handleSubmit((data) => {
    updateItem(item.id, {
      merchant: data.merchant,
      amount: data.amount,
      category: data.category,
      date: data.date,
      notes: data.notes,
    })
    approveItem(item.id)
    toast.success("Transaction approved and posted!", {
      description: `${data.merchant} • ${formatCurrency(data.amount)}`,
    })
  })

  const handleDraft = form.handleSubmit((data) => {
    saveDraft(item.id, {
      merchant: data.merchant,
      amount: data.amount,
      category: data.category,
      date: data.date,
      notes: data.notes,
    })
    toast.info("Saved as draft")
  })

  const handleReject = () => {
    rejectItem(item.id)
    toast.error("Entry rejected")
  }

  return (
    <div className="card-lift overflow-hidden">
      {/* Raw source */}
      <div className="p-4 bg-[var(--surface-low)] border-b border-[var(--surface-high)]">
        <div className="flex items-center gap-2 mb-3">
          <span className="label-md text-[var(--on-surface-variant)]">{t("rawSource")}</span>
          <Badge className="text-[9px] font-bold px-2 py-0.5 rounded-full border-0 bg-[var(--surface-highest)] text-[var(--on-surface-variant)] uppercase tracking-wider">
            {item.sourceLabel}
          </Badge>
        </div>
        <div className="flex items-start gap-3">
          <div className="flex items-center justify-center w-8 h-8 rounded-xl bg-[var(--primary)]/10 shrink-0 mt-0.5">
            <SourceIcon className="w-4 h-4 text-[var(--primary)]" />
          </div>
          <div>
            <p className="text-sm text-[var(--on-surface)] italic leading-relaxed">
              &ldquo;{item.rawMessage}&rdquo;
            </p>
            <p className="text-[10px] text-[var(--on-surface-variant)] mt-1">
              {formatDate(item.capturedAt, "HH:mm A")} · {t("captured")}: {formatDate(item.capturedAt, "MMM DD, YYYY")}
            </p>
          </div>
        </div>
      </div>

      {/* Transaction form */}
      <div className="p-5 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-heading font-semibold text-sm text-[var(--on-surface)]">{t("transactionDetails")}</h3>
            <p className="text-xs text-[var(--on-surface-variant)] mt-0.5">{t("aiExtracted")}</p>
          </div>
          <ConfidenceBadge confidence={item.confidence} level={item.confidenceLevel} />
        </div>

        {/* Merchant */}
        <div className="space-y-1.5">
          <Label className="text-xs font-medium text-[var(--on-surface-variant)] flex items-center gap-1.5">
            {t("merchant")}
            <CheckCircle className="w-3 h-3 text-[var(--income)]" />
          </Label>
          <Input
            {...form.register("merchant")}
            className="h-9 text-sm border-0 bg-[var(--surface-low)] rounded-lg focus-visible:ring-1 focus-visible:ring-[var(--primary)]"
          />
          {form.formState.errors.merchant && (
            <p className="text-xs text-[var(--expense)]">{form.formState.errors.merchant.message}</p>
          )}
        </div>

        {/* Amount */}
        <div className="space-y-1.5">
          <Label className="text-xs font-medium text-[var(--on-surface-variant)]">{t("totalAmount")}</Label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-medium text-[var(--on-surface-variant)]">$</span>
            <Input
              {...form.register("amount")}
              type="number"
              step="0.01"
              className="h-9 text-sm pl-7 border-0 bg-[var(--surface-low)] rounded-lg focus-visible:ring-1 focus-visible:ring-[var(--primary)]"
            />
          </div>
          <p className="text-[10px] text-[var(--on-surface-variant)]">* {t("sumDetected")}</p>
          {form.formState.errors.amount && (
            <p className="text-xs text-[var(--expense)]">{form.formState.errors.amount.message}</p>
          )}
        </div>

        {/* Category */}
        <div className="space-y-1.5">
          <Label className="text-xs font-medium text-[var(--on-surface-variant)]">{t("category")}</Label>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.slice(0, 6).map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => form.setValue("category", cat.id)}
                className={cn(
                  "px-3 py-1.5 text-xs font-medium rounded-lg border transition-all",
                  form.watch("category") === cat.id
                    ? "border-[var(--primary)] text-[var(--primary)] bg-[var(--primary)]/8"
                    : "border-[var(--outline-variant)] text-[var(--on-surface-variant)] hover:border-[var(--primary)]/40"
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Date */}
        <div className="space-y-1.5">
          <Label className="text-xs font-medium text-[var(--on-surface-variant)]">{t("transactionDate")}</Label>
          <Input
            {...form.register("date")}
            type="date"
            className="h-9 text-sm border-0 bg-[var(--surface-low)] rounded-lg focus-visible:ring-1 focus-visible:ring-[var(--primary)]"
          />
        </div>

        {/* Notes */}
        <div className="space-y-1.5">
          <Label className="text-xs font-medium text-[var(--on-surface-variant)]">{t("internalNotes")}</Label>
          <Textarea
            {...form.register("notes")}
            rows={2}
            placeholder="Optional notes..."
            className="text-sm border-0 bg-[var(--surface-low)] rounded-lg resize-none focus-visible:ring-1 focus-visible:ring-[var(--primary)]"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 pt-2">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleReject}
            className="gap-1.5 text-[var(--expense)] hover:bg-[var(--expense)]/8 hover:text-[var(--expense)]"
          >
            <Trash2 className="w-3.5 h-3.5" />
            {t("rejectEntry")}
          </Button>
          <div className="flex items-center gap-2 ml-auto">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleDraft}
              className="gap-1.5 border-0 bg-[var(--surface-high)] text-xs"
            >
              <FileText className="w-3.5 h-3.5" />
              {t("saveDraft")}
            </Button>
            <Button
              type="button"
              size="sm"
              onClick={handleApprove}
              className="gap-1.5 btn-primary-gradient border-0 text-white text-xs hover:opacity-90"
            >
              <CheckSquare className="w-3.5 h-3.5" />
              {t("approvePost")}
            </Button>
          </div>
        </div>
      </div>

      {/* How was this parsed */}
      <div className="px-5 pb-4">
        <Accordion>
          <AccordionItem value="parse-info" className="border-0">
            <AccordionTrigger className="py-2 text-xs text-[var(--on-surface-variant)] hover:no-underline hover:text-[var(--on-surface)] gap-2">
              <div className="flex items-center gap-1.5">
                <Info className="w-3.5 h-3.5" />
                {t("howParsed")}
              </div>
            </AccordionTrigger>
            <AccordionContent className="pb-2">
              <div className="flex items-start gap-2 text-xs text-[var(--on-surface-variant)] bg-[var(--surface-low)] rounded-lg p-3">
                <Sparkles className="w-3.5 h-3.5 text-[var(--primary)] shrink-0 mt-0.5" />
                <p className="leading-relaxed">{item.parseExplanation}</p>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  )
}
