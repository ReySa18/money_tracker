import type { Metadata } from "next"
import { StatCard } from "@/components/dashboard/StatCard"
import { CashflowChart } from "@/components/dashboard/CashflowChart"
import { ExpenseDistribution } from "@/components/dashboard/ExpenseDistribution"
import { SpendingInsight } from "@/components/dashboard/SpendingInsight"
import { AccountsList } from "@/components/dashboard/AccountsList"
import { mockDashboard } from "@/lib/mock/dashboard"

export const metadata: Metadata = {
  title: "Dashboard — Digital Ledger",
  description: "Overview of your financial health, cashflow, and account balances.",
}

export default function DashboardPage() {
  const d = mockDashboard
  const expenseTotal = d.expenseDistribution.reduce((s, i) => s + i.amount, 0)

  return (
    <div className="space-y-6 max-w-7xl">
      {/* KPI Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          type="income"
          amount={d.totalIncome}
          change={d.incomeChange}
          previousAmount={12723}
        />
        <StatCard
          type="expense"
          amount={d.totalExpense}
          change={d.expenseChange}
          previousAmount={5350}
        />
        <StatCard type="cashflow" amount={d.netCashflow} />
      </div>

      {/* Main content grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Cashflow chart — spans 2 cols */}
        <div className="lg:col-span-2">
          <CashflowChart data={d.cashflowChart} />
        </div>

        {/* Expense distribution */}
        <div className="lg:col-span-1">
          <ExpenseDistribution data={d.expenseDistribution} total={expenseTotal} />
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Spending insight */}
        <div className="lg:col-span-2">
          <SpendingInsight insight={d.spendingInsight} />
        </div>

        {/* Accounts */}
        <div className="lg:col-span-1 row-span-2">
          <AccountsList accounts={d.accounts} />
        </div>
      </div>
    </div>
  )
}
