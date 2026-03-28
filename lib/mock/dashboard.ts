export interface DashboardData {
  totalIncome: number
  totalExpense: number
  netCashflow: number
  incomeChange: number
  expenseChange: number
  cashflowStatus: string
  period: string
  cashflowChart: {
    weekly: { week: string; income: number; expense: number }[]
    monthly: { month: string; income: number; expense: number }[]
    yearly: { year: string; income: number; expense: number }[]
  }
  expenseDistribution: { category: string; amount: number; percentage: number; color: string }[]
  spendingInsight: string
  accounts: {
    id: string
    name: string
    type: string
    balance: number
    icon: string
  }[]
}

export const mockDashboard: DashboardData = {
  totalIncome: 14250,
  totalExpense: 6420,
  netCashflow: 7830,
  incomeChange: 12,
  expenseChange: 20,
  cashflowStatus: "Healthy",
  period: "October 2023",

  cashflowChart: {
    weekly: [
      { week: "Wk 1", income: 8500, expense: 2800 },
      { week: "Wk 2", income: 2200, expense: 1800 },
      { week: "Wk 3", income: 12400, expense: 4200 },
      { week: "Wk 4", income: 1150, expense: 1620 },
    ],
    monthly: [
      { month: "Jun", income: 11200, expense: 5100 },
      { month: "Jul", income: 12800, expense: 5600 },
      { month: "Aug", income: 11500, expense: 4900 },
      { month: "Sep", income: 13400, expense: 6800 },
      { month: "Oct", income: 14250, expense: 6420 },
    ],
    yearly: [
      { year: "2020", income: 98000, expense: 62000 },
      { year: "2021", income: 115000, expense: 70000 },
      { year: "2022", income: 132000, expense: 78000 },
      { year: "2023", income: 148000, expense: 82000 },
    ],
  },

  expenseDistribution: [
    { category: "Housing", amount: 2800, percentage: 50.9, color: "#0050cb" },
    { category: "Food & Dining", amount: 1240, percentage: 22.5, color: "#f59e0b" },
    { category: "Travel", amount: 920, percentage: 16.7, color: "#f97316" },
    { category: "Utilities", amount: 540, percentage: 9.8, color: "#10b981" },
  ],

  spendingInsight:
    "Spending increased 20% this month, primarily due to \"Travel\" and \"Dining Out\". Consider adjusting your leisure budget.",

  accounts: [
    { id: "acc1", name: "Chase Primary", type: "Checking Account", balance: 42910.45, icon: "Landmark" },
    { id: "acc2", name: "Vanguard Index", type: "Investments", balance: 124200.0, icon: "TrendingUp" },
    { id: "acc3", name: "Physical Assets", type: "Cash on Hand", balance: 1200.0, icon: "Wallet" },
  ],
}
