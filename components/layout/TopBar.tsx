"use client"

import { useTheme } from "next-themes"
import { useTranslations } from "next-intl"
import { usePathname, useRouter } from "next/navigation"
import { Moon, Sun, Menu, Globe, Monitor } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

interface TopBarProps {
  locale: string
  onMenuClick: () => void
}

const PAGE_TITLES: Record<string, string> = {
  dashboard: "dashboard.title",
  transactions: "transactions.title",
  "review-queue": "reviewQueue.title",
  budget: "budget.title",
  settings: "settings.title",
}

export function TopBar({ locale, onMenuClick }: TopBarProps) {
  const { theme, setTheme } = useTheme()
  const t = useTranslations()
  const pathname = usePathname()
  const router = useRouter()

  // Determine current page title
  const segments = pathname.split("/").filter(Boolean)
  const currentPage = segments[segments.length - 1] || "dashboard"
  const titleKey = PAGE_TITLES[currentPage] || "dashboard.title"

  const handleLocaleChange = (newLocale: string) => {
    const newPath = pathname.replace(`/${locale}`, `/${newLocale}`)
    router.push(newPath)
  }

  return (
    <header
      className={cn(
        "flex items-center justify-between px-6 h-16 shrink-0",
        "glass border-b border-[var(--sidebar-border)] sticky top-0 z-10"
      )}
      style={{ background: "var(--sidebar)" }}
    >
      {/* Left: hamburger + page title */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-lg hover:bg-[var(--surface-high)] text-[var(--on-surface-variant)] transition-colors"
        >
          <Menu className="w-4.5 h-4.5" />
        </button>
        <h1 className="font-heading font-bold text-lg text-[var(--on-surface)]">
          {t(titleKey)}
        </h1>
      </div>

      {/* Right: controls */}
      <div className="flex items-center gap-2">
        {/* Language switcher */}
        <DropdownMenu>
          <DropdownMenuTrigger className="h-9 w-9 flex items-center justify-center rounded-xl text-[var(--on-surface-variant)] hover:bg-[var(--surface-high)] outline-none border-0 bg-transparent">
            <Globe className="w-4 h-4" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-44">
            <DropdownMenuItem
              onClick={() => handleLocaleChange("en")}
              className={cn("cursor-pointer gap-2", locale === "en" && "bg-[var(--surface-low)]")}
            >
              🇺🇸 <span>English</span>
              {locale === "en" && <span className="ml-auto text-[var(--primary)] text-xs">✓</span>}
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => handleLocaleChange("id")}
              className={cn("cursor-pointer gap-2", locale === "id" && "bg-[var(--surface-low)]")}
            >
              🇮🇩 <span>Bahasa Indonesia</span>
              {locale === "id" && <span className="ml-auto text-[var(--primary)] text-xs">✓</span>}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Theme toggle */}
        <DropdownMenu>
          <DropdownMenuTrigger className="h-9 w-9 flex items-center justify-center rounded-xl text-[var(--on-surface-variant)] hover:bg-[var(--surface-high)] outline-none border-0 bg-transparent relative">
            <Sun className="w-4 h-4 rotate-0 scale-100 dark:-rotate-90 dark:scale-0 transition-all" />
            <Moon className="w-4 h-4 absolute rotate-90 scale-0 dark:rotate-0 dark:scale-100 transition-all" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-40">
            <DropdownMenuItem
              onClick={() => setTheme("light")}
              className={cn("cursor-pointer gap-2", theme === "light" && "bg-[var(--surface-low)]")}
            >
              <Sun className="w-3.5 h-3.5" /> Light
              {theme === "light" && <span className="ml-auto text-[var(--primary)] text-xs">✓</span>}
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => setTheme("dark")}
              className={cn("cursor-pointer gap-2", theme === "dark" && "bg-[var(--surface-low)]")}
            >
              <Moon className="w-3.5 h-3.5" /> Dark
              {theme === "dark" && <span className="ml-auto text-[var(--primary)] text-xs">✓</span>}
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => setTheme("system")}
              className={cn("cursor-pointer gap-2", theme === "system" && "bg-[var(--surface-low)]")}
            >
              <Monitor className="w-3.5 h-3.5" /> System
              {theme === "system" && <span className="ml-auto text-[var(--primary)] text-xs">✓</span>}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
