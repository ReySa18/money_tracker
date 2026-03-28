export interface BudgetCategory {
  id: string
  name: string
  icon: string
  status: "on-track" | "warning" | "exceeded" | "savings"
  spent: number
  limit: number
  color: string
}

export interface BudgetAdjustment {
  id: string
  category: string
  adjustment: number
  reason: string
  date: string
}

export interface BudgetData {
  period: string
  monthlyLimit: number
  totalSpent: number
  remaining: number
  overallStatus: "on-track" | "warning" | "exceeded"
  criticalAlerts: { category: string; amount: number; message: string }[]
  categories: BudgetCategory[]
  recentAdjustments: BudgetAdjustment[]
  aiProjection: string
  projectedSurplus: number
}

export const mockBudget: BudgetData = {
  period: "September Budget",
  monthlyLimit: 8500,
  totalSpent: 4220,
  remaining: 4280,
  overallStatus: "on-track",

  criticalAlerts: [
    { category: "Entertainment", amount: 42, message: "You've exceeded your limit by $42.00" },
  ],

  categories: [
    { id: "housing",       name: "Housing",          icon: "Home",         status: "on-track", spent: 2400, limit: 2500, color: "#0050cb" },
    { id: "transport",     name: "Transport",         icon: "Car",          status: "savings",  spent: 310,  limit: 600,  color: "#8b5cf6" },
    { id: "food",          name: "Food & Groceries",  icon: "UtensilsCrossed", status: "warning", spent: 742,  limit: 800,  color: "#f59e0b" },
    { id: "entertainment", name: "Entertainment",     icon: "Gamepad2",     status: "exceeded", spent: 442,  limit: 400,  color: "#ec4899" },
    { id: "health",        name: "Health",            icon: "HeartPulse",   status: "on-track", spent: 85,   limit: 300,  color: "#10b981" },
    { id: "shopping",      name: "Shopping",          icon: "ShoppingBag",  status: "on-track", spent: 241,  limit: 500,  color: "#06b6d4" },
  ],

  recentAdjustments: [
    { id: "adj1", category: "Transport",     adjustment: 150,   reason: "Unused fuel stipend",      date: "2023-09-14" },
    { id: "adj2", category: "Entertainment", adjustment: -50,   reason: "Concerto Ticket overage",  date: "2023-09-12" },
    { id: "adj3", category: "Housing",       adjustment: 0,     reason: "Automatic Allocation",     date: "2023-09-01" },
  ],

  aiProjection: "Based on your current spending velocity, you are projected to finish the month with $1,200 surplus.",
  projectedSurplus: 1200,
}
