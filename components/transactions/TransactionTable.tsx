"use client"

import { useState, useMemo } from "react"
import { useTranslations } from "next-intl"
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  ColumnDef,
  flexRender,
  SortingState,
  ColumnFiltersState,
} from "@tanstack/react-table"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Transaction } from "@/lib/mock/transactions"
import { formatCurrency, formatDate, cn } from "@/lib/utils"
import dayjs from "dayjs"
import {
  ShoppingBag, TrendingUp, Home, Tv2, Coffee, Car, UtensilsCrossed,
  ShoppingCart, Lightbulb, Film, Headphones, Music, HeartPulse, BookOpen,
  Plane, Wifi, Phone, Gamepad2, Banknote, CloudUpload, Dumbbell, BedDouble,
  Fuel, ArrowUpDown, ChevronLeft, ChevronRight, Download, SlidersHorizontal, TrendingDown,
} from "lucide-react"
import { CATEGORIES, TRANSACTION_SOURCES } from "@/lib/constants"

const ICON_MAP: Record<string, React.ComponentType<{ className?: string, style?: React.CSSProperties }>> = {
  ShoppingBag, TrendingUp, TrendingDown, Home, Tv2, Coffee, Car, UtensilsCrossed,
  ShoppingCart, Lightbulb, Film, Headphones, Music, HeartPulse, BookOpen,
  Plane, Wifi, Phone, Gamepad2, Banknote, CloudUpload, Dumbbell, BedDouble, Fuel,
}

interface TransactionTableProps {
  data: Transaction[]
}

export function TransactionTable({ data }: TransactionTableProps) {
  const t = useTranslations("transactions")
  const [sorting, setSorting] = useState<SortingState>([{ id: "date", desc: true }])
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [sourceFilter, setSourceFilter] = useState("all")
  const [dateFilter, setDateFilter] = useState("all")
  const [customDate, setCustomDate] = useState({ start: "", end: "" })

  const filteredData = useMemo(() => {
    return data.filter((tx) => {
      if (categoryFilter !== "all" && tx.category !== categoryFilter) return false
      if (sourceFilter !== "all" && tx.source !== sourceFilter) return false
      
      if (dateFilter !== "all") {
        const txDate = dayjs(tx.date)
        const now = dayjs()
        if (dateFilter === "thisMonth" && !txDate.isSame(now, "month")) return false
        if (dateFilter === "lastMonth" && !txDate.isSame(now.subtract(1, "month"), "month")) return false
        if (dateFilter === "thisYear" && !txDate.isSame(now, "year")) return false
        if (dateFilter === "lastYear" && !txDate.isSame(now.subtract(1, "year"), "year")) return false
        
        if (dateFilter === "customRange") {
          if (customDate.start && txDate.isBefore(dayjs(customDate.start), "day")) return false
          if (customDate.end && txDate.isAfter(dayjs(customDate.end), "day")) return false
        }
      }

      return true
    })
  }, [data, categoryFilter, sourceFilter, dateFilter, customDate])

  const columns: ColumnDef<Transaction>[] = useMemo(
    () => [
      {
        accessorKey: "date",
        header: ({ column }) => (
          <button
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="flex items-center gap-1 text-xs font-semibold text-[var(--on-surface-variant)] hover:text-[var(--on-surface)] uppercase tracking-wide"
          >
            {t("date")} <ArrowUpDown className="w-3 h-3" />
          </button>
        ),
        cell: ({ row }) => (
          <div>
            <p className="text-xs font-medium text-[var(--on-surface)]">{formatDate(row.original.date, "MMM DD, YYYY")}</p>
            <p className="text-[10px] text-[var(--on-surface-variant)]">{row.original.time}</p>
          </div>
        ),
      },
      {
        accessorKey: "merchant",
        header: () => (
          <span className="text-xs font-semibold text-[var(--on-surface-variant)] uppercase tracking-wide">
            {t("merchant")}
          </span>
        ),
        cell: ({ row }) => {
          const Icon = ICON_MAP[row.original.icon] || ShoppingBag
          const src = TRANSACTION_SOURCES.find((s) => s.id === row.original.source)
          const cat = CATEGORIES.find((c) => c.id === row.original.category)
          return (
            <div className="flex items-center gap-3">
              <div
                className="flex items-center justify-center w-8 h-8 rounded-xl shrink-0"
                style={{ background: `${cat?.color}18` }}
              >
                <Icon className="w-4 h-4" style={{ color: cat?.color }} />
              </div>
              <div>
                <p className="text-xs font-semibold text-[var(--on-surface)]">{row.original.merchant}</p>
                <p className="text-[10px] text-[var(--on-surface-variant)]">{row.original.description}</p>
                {src && (
                  <span className="text-[9px] text-[var(--on-surface-variant)] font-medium">
                    {src.label}
                  </span>
                )}
              </div>
            </div>
          )
        },
      },
      {
        accessorKey: "category",
        header: () => (
          <span className="text-xs font-semibold text-[var(--on-surface-variant)] uppercase tracking-wide">
            {t("category")}
          </span>
        ),
        cell: ({ row }) => {
          const cat = CATEGORIES.find((c) => c.id === row.original.category)
          return (
            <Badge
              className="text-[10px] font-medium px-2 py-0.5 rounded-full border-0"
              style={{ background: `${cat?.color}18`, color: cat?.color }}
            >
              {cat?.label || row.original.category}
            </Badge>
          )
        },
      },
      {
        accessorKey: "amount",
        header: ({ column }) => (
          <button
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
            className="flex items-center gap-1 text-xs font-semibold text-[var(--on-surface-variant)] hover:text-[var(--on-surface)] uppercase tracking-wide ml-auto"
          >
            {t("amount")} <ArrowUpDown className="w-3 h-3" />
          </button>
        ),
        cell: ({ row }) => (
          <p
            className={cn(
              "text-sm font-bold text-right",
              row.original.type === "income" ? "amount-income" : "amount-expense"
            )}
          >
            {row.original.type === "income" ? "+" : ""}
            {formatCurrency(row.original.amount)}
          </p>
        ),
      },
    ],
    [t]
  )

  const table = useReactTable({
    data: filteredData,
    columns,
    state: { sorting, columnFilters },
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize: 12 } },
  })

  const totalOutflow = filteredData
    .filter((t) => t.type === "expense")
    .reduce((s, t) => s + Math.abs(t.amount), 0)

  const handleExportCsv = () => {
    const headers = ["Date", "Time", "Merchant", "Description", "Category", "Source", "Type", "Amount"]
    const rows = filteredData.map((tx) => [
      formatDate(tx.date, "YYYY-MM-DD"),
      tx.time,
      `"${tx.merchant.replace(/"/g, '""')}"`,
      `"${tx.description.replace(/"/g, '""')}"`,
      `"${tx.category}"`,
      `"${tx.source}"`,
      tx.type,
      tx.type === "expense" ? `-${tx.amount}` : `${tx.amount}`,
    ])

    const csvContent = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n")
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.setAttribute("download", `transactions_export_${formatDate(new Date(), "YYYY-MM-DD")}.csv`)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className="space-y-4">
      {/* Filter bar */}
      <div className="card-lift p-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 text-xs text-[var(--on-surface-variant)]">
            <SlidersHorizontal className="w-4 h-4" />
            <span className="font-medium">{t("filter")}</span>
          </div>

          {/* Date filter */}
          <Select value={dateFilter} onValueChange={(val) => setDateFilter(val || "all")}>
            <SelectTrigger className="h-8 text-xs w-36 border-0 bg-[var(--surface-high)] rounded-lg">
              <SelectValue placeholder={t("allTime")} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t("allTime")}</SelectItem>
              <SelectItem value="thisMonth">{t("thisMonth")}</SelectItem>
              <SelectItem value="lastMonth">{t("lastMonth")}</SelectItem>
              <SelectItem value="thisYear">{t("thisYear")}</SelectItem>
              <SelectItem value="lastYear">{t("lastYear")}</SelectItem>
              <SelectItem value="customRange">{t("customRange")}</SelectItem>
            </SelectContent>
          </Select>

          {dateFilter === "customRange" && (
            <div className="flex flex-wrap items-center gap-2 bg-[var(--surface-high)] px-3 py-1.5 rounded-lg border-0 h-8">
              <input
                type="date"
                value={customDate.start}
                onChange={(e) => setCustomDate((prev) => ({ ...prev, start: e.target.value }))}
                className="bg-transparent text-[11px] text-[var(--on-surface)] outline-none min-w-[90px]"
              />
              <span className="text-[var(--on-surface-variant)] text-xs">-</span>
              <input
                type="date"
                value={customDate.end}
                onChange={(e) => setCustomDate((prev) => ({ ...prev, end: e.target.value }))}
                className="bg-transparent text-[11px] text-[var(--on-surface)] outline-none min-w-[90px]"
              />
            </div>
          )}

          {/* Category filter */}
          <Select value={categoryFilter} onValueChange={(val) => setCategoryFilter(val || "all")}>
            <SelectTrigger className="h-8 text-xs w-40 border-0 bg-[var(--surface-high)] rounded-lg">
              <SelectValue placeholder={t("allCategories")} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t("allCategories")}</SelectItem>
              {CATEGORIES.map((cat) => (
                <SelectItem key={cat.id} value={cat.id}>{cat.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Source filter */}
          <Select value={sourceFilter} onValueChange={(val) => setSourceFilter(val || "all")}>
            <SelectTrigger className="h-8 text-xs w-40 border-0 bg-[var(--surface-high)] rounded-lg">
              <SelectValue placeholder={t("allSources")} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t("allSources")}</SelectItem>
              {TRANSACTION_SOURCES.map((src) => (
                <SelectItem key={src.id} value={src.id}>{src.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <div className="ml-auto flex items-center gap-2">
            {/* Total outflow */}
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--expense)]/8">
              <span className="text-xs text-[var(--on-surface-variant)]">{t("totalOutflow")}</span>
              <span className="text-sm font-bold amount-expense">
                -{formatCurrency(totalOutflow)}
              </span>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={handleExportCsv}
              className="h-8 text-xs gap-1.5 border-0 bg-[var(--surface-high)] text-[var(--on-surface-variant)]"
            >
              <Download className="w-3.5 h-3.5" />
              {t("export")}
            </Button>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="card-lift overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="border-b border-[var(--surface-high)] hover:bg-transparent">
              {table.getHeaderGroups().map((hg) =>
                hg.headers.map((header) => (
                  <TableHead key={header.id} className="py-3 px-4 bg-[var(--surface-low)]">
                    {flexRender(header.column.columnDef.header, header.getContext())}
                  </TableHead>
                ))
              )}
            </TableRow>
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.map((row, idx) => (
              <TableRow
                key={row.id}
                className={cn(
                  "border-0 hover:bg-[var(--surface-low)] transition-colors cursor-pointer",
                  idx % 2 === 1 ? "bg-[var(--surface-low)]/40" : ""
                )}
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id} className="py-3 px-4">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>

        {/* Pagination */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-[var(--surface-high)]">
          <p className="text-xs text-[var(--on-surface-variant)]">
            {t("showing")} {table.getState().pagination.pageIndex * 12 + 1}–
            {Math.min((table.getState().pagination.pageIndex + 1) * 12, filteredData.length)}{" "}
            {t("of")} {filteredData.length} {t("transactions")}
          </p>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            {Array.from({ length: Math.min(table.getPageCount(), 5) }, (_, i) => (
              <Button
                key={i}
                variant={table.getState().pagination.pageIndex === i ? "default" : "ghost"}
                size="icon"
                className={cn(
                  "h-7 w-7 text-xs",
                  table.getState().pagination.pageIndex === i
                    ? "btn-primary-gradient border-0 text-white"
                    : ""
                )}
                onClick={() => table.setPageIndex(i)}
              >
                {i + 1}
              </Button>
            ))}
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
