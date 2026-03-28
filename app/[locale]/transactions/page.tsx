import type { Metadata } from "next"
import { TransactionTable } from "@/components/transactions/TransactionTable"
import { mockTransactions } from "@/lib/mock/transactions"

export const metadata: Metadata = {
  title: "Transactions — Digital Ledger",
  description: "Browse, filter, and analyze all your financial transactions.",
}

export default function TransactionsPage() {
  return (
    <div className="space-y-2 max-w-7xl">
      <div className="mb-6">
        <p className="text-sm text-[var(--on-surface-variant)]">
          Reviewing your financial ledger for <strong className="text-[var(--on-surface)]">October 2023</strong>
        </p>
      </div>
      <TransactionTable data={mockTransactions} />
    </div>
  )
}
