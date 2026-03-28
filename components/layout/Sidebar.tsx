"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useTranslations } from "next-intl"
import {
  LayoutDashboard,
  CreditCard,
  ClipboardCheck,
  PieChart,
  Settings,
  X,
  Wallet,
  Sparkles,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { useQueueStore } from "@/lib/stores/useQueueStore"

interface SidebarProps {
  locale: string
  isOpen: boolean
  onClose: () => void
}

const navItems = [
  { id: "dashboard",    href: "dashboard",    icon: LayoutDashboard, labelKey: "nav.dashboard" },
  { id: "transactions", href: "transactions", icon: CreditCard,      labelKey: "nav.transactions" },
  { id: "review-queue",href: "review-queue", icon: ClipboardCheck,  labelKey: "nav.reviewQueue", badge: true },
  { id: "budget",       href: "budget",       icon: PieChart,        labelKey: "nav.budget" },
  { id: "settings",     href: "settings",     icon: Settings,        labelKey: "nav.settings" },
]

export function Sidebar({ locale, isOpen, onClose }: SidebarProps) {
  const t = useTranslations()
  const pathname = usePathname()
  const items = useQueueStore((s) => s.items)
  const pendingCount = items.filter((i) => i.status === "pending").length

  const isActive = (href: string) => {
    return pathname.includes(`/${href}`)
  }

  return (
    <>
      {/* Desktop sidebar */}
      <aside
        className={cn(
          "hidden lg:flex flex-col w-64 shrink-0 h-full border-r border-[var(--sidebar-border)]",
          "glass sticky top-0"
        )}
        style={{ background: "var(--sidebar)" }}
      >
        <SidebarContent
          locale={locale}
          t={t}
          isActive={isActive}
          pendingCount={pendingCount}
          onClose={onClose}
          isDesktop
        />
      </aside>

      {/* Mobile sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-30 flex flex-col w-72 lg:hidden",
          "glass border-r border-[var(--sidebar-border)] transition-transform duration-300",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
        style={{ background: "var(--sidebar)" }}
      >
        <SidebarContent
          locale={locale}
          t={t}
          isActive={isActive}
          pendingCount={pendingCount}
          onClose={onClose}
          isDesktop={false}
        />
      </aside>
    </>
  )
}

interface SidebarContentProps {
  locale: string
  t: ReturnType<typeof useTranslations>
  isActive: (href: string) => boolean
  pendingCount: number
  onClose: () => void
  isDesktop: boolean
}

function SidebarContent({ locale, t, isActive, pendingCount, onClose, isDesktop }: SidebarContentProps) {
  return (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="flex items-center justify-between px-6 py-5 border-b border-[var(--sidebar-border)]">
        <Link href={`/${locale}/dashboard`} className="flex items-center gap-3">
          <div className="flex items-center justify-center w-8 h-8 rounded-xl btn-primary-gradient">
            <Wallet className="w-4 h-4 text-white" />
          </div>
          <div>
            <p className="font-heading font-bold text-sm text-[var(--on-surface)] leading-tight">
              Digital Ledger
            </p>
            <p className="text-[10px] font-medium text-[var(--on-surface-variant)] uppercase tracking-wider">
              Money Tracker
            </p>
          </div>
        </Link>
        {!isDesktop && (
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-[var(--surface-high)] text-[var(--on-surface-variant)] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon
          const active = isActive(item.href)
          return (
            <Link
              key={item.id}
              href={`/${locale}/${item.href}`}
              onClick={() => !isDesktop && onClose()}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150",
                active
                  ? "bg-[var(--primary)] text-white shadow-sm"
                  : "text-[var(--on-surface-variant)] hover:bg-[var(--surface-high)] hover:text-[var(--on-surface)]"
              )}
            >
              <Icon className={cn("w-4.5 h-4.5 shrink-0", active ? "text-white" : "")} />
              <span className="flex-1">{t(item.labelKey)}</span>
              {item.badge && pendingCount > 0 && (
                <Badge
                  className={cn(
                    "text-[10px] h-5 min-w-5 px-1.5 font-semibold",
                    active
                      ? "bg-white text-[var(--primary)]"
                      : "bg-[var(--expense)] text-white"
                  )}
                >
                  {pendingCount}
                </Badge>
              )}
            </Link>
          )
        })}
      </nav>

      {/* AI Pro badge */}
      <div className="px-4 py-4 border-t border-[var(--sidebar-border)]">
        <div className="flex items-center gap-2.5 px-3 py-3 rounded-xl bg-gradient-to-br from-[#0050cb]/10 to-[#8b5cf6]/10">
          <div className="flex items-center justify-center w-7 h-7 rounded-lg btn-primary-gradient shrink-0">
            <Sparkles className="w-3.5 h-3.5 text-white" />
          </div>
          <div>
            <p className="text-[11px] font-semibold text-[var(--on-surface)]">LedgerAI Active</p>
            <p className="text-[10px] text-[var(--on-surface-variant)]">v2.4 • All systems go</p>
          </div>
        </div>
      </div>
    </div>
  )
}
