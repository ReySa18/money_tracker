"use client"

import { useTranslations } from "next-intl"
import { Landmark, TrendingUp, Wallet, ChevronRight, Star } from "lucide-react"
import { formatCurrency } from "@/lib/utils"
import { Button } from "@/components/ui/button"

interface Account {
  id: string
  name: string
  type: string
  balance: number
  icon: string
}

interface AccountsListProps {
  accounts: Account[]
}

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Landmark: Landmark,
  TrendingUp: TrendingUp,
  Wallet: Wallet,
}

export function AccountsList({ accounts }: AccountsListProps) {
  const t = useTranslations("dashboard")

  return (
    <div className="card-lift p-6">
      <div className="flex items-center justify-between mb-5">
        <h3 className="font-heading font-semibold text-base text-[var(--on-surface)]">
          {t("accounts")}
        </h3>
        <Button variant="ghost" size="sm" className="text-xs text-[var(--primary)] h-7 hover:bg-[var(--primary)]/10">
          {t("manage")}
        </Button>
      </div>

      <div className="space-y-3">
        {accounts.map((account) => {
          const Icon = ICON_MAP[account.icon] || Wallet
          return (
            <div
              key={account.id}
              className="flex items-center gap-3 p-3 rounded-xl bg-[var(--surface-low)] hover:bg-[var(--surface-high)] transition-colors cursor-pointer group"
            >
              <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-[var(--primary)]/10 shrink-0">
                <Icon className="w-4.5 h-4.5 text-[var(--primary)]" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-[var(--on-surface)] truncate">{account.name}</p>
                <p className="text-xs text-[var(--on-surface-variant)]">{account.type}</p>
              </div>
              <div className="text-right shrink-0">
                <p className="text-sm font-bold font-heading text-[var(--on-surface)]">
                  {formatCurrency(account.balance)}
                </p>
              </div>
              <ChevronRight className="w-4 h-4 text-[var(--on-surface-variant)] opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          )
        })}
      </div>

      {/* Premium promo */}
      <div className="mt-4 p-4 rounded-xl bg-gradient-to-br from-[var(--primary)]/10 to-[#8b5cf6]/10 border border-[var(--primary)]/15">
        <div className="flex items-center gap-2 mb-2">
          <Star className="w-3.5 h-3.5 text-[var(--primary)]" />
          <span className="label-md text-[var(--primary)]">{t("exclusiveAccess")}</span>
        </div>
        <h4 className="font-heading font-bold text-sm text-[var(--on-surface)] mb-2">{t("eliteCreditLine")}</h4>
        <Button size="sm" className="h-7 text-xs btn-primary-gradient border-0 text-white hover:opacity-90">
          {t("applyNow")}
        </Button>
      </div>
    </div>
  )
}
