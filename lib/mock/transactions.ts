export interface Transaction {
  id: string
  date: string
  time: string
  merchant: string
  description: string
  category: string
  source: string
  amount: number
  type: "income" | "expense"
  icon: string
}

export const mockTransactions: Transaction[] = [
  { id: "t1",  date: "2023-10-24", time: "14:32", merchant: "Amazon.com",          description: "Electronics & Office",   category: "shopping",      source: "email",     amount: -142.99,  type: "expense", icon: "ShoppingBag" },
  { id: "t2",  date: "2023-10-22", time: "09:00", merchant: "TechCorp Global Ltd.", description: "Monthly Payroll",        category: "income",        source: "bank_sync", amount: 8450.00,  type: "income",  icon: "TrendingUp" },
  { id: "t3",  date: "2023-10-20", time: "10:15", merchant: "Lumina Apartments",    description: "Monthly Rent Payment",   category: "housing",       source: "manual",    amount: -2100.00, type: "expense", icon: "Home" },
  { id: "t4",  date: "2023-10-18", time: "23:59", merchant: "Netflix.com",          description: "Subscription Service",  category: "subscription",  source: "telegram",  amount: -15.99,   type: "expense", icon: "Tv2" },
  { id: "t5",  date: "2023-10-15", time: "08:45", merchant: "Starbucks Coffee",     description: "Morning Beverage",      category: "food",          source: "bank_sync", amount: -6.45,    type: "expense", icon: "Coffee" },
  { id: "t6",  date: "2023-10-14", time: "12:30", merchant: "Uber",                 description: "Ride Share",            category: "transport",     source: "email",     amount: -18.20,   type: "expense", icon: "Car" },
  { id: "t7",  date: "2023-10-13", time: "19:00", merchant: "Blue Marina",          description: "Dinner",                category: "food",          source: "telegram",  amount: -57.50,   type: "expense", icon: "UtensilsCrossed" },
  { id: "t8",  date: "2023-10-12", time: "10:00", merchant: "Freelance Project",    description: "Web Design - Acme Co.", category: "income",        source: "bank_sync", amount: 1800.00,  type: "income",  icon: "TrendingUp" },
  { id: "t9",  date: "2023-10-11", time: "16:45", merchant: "Whole Foods Market",   description: "Weekly Groceries",      category: "food",          source: "bank_sync", amount: -124.30,  type: "expense", icon: "ShoppingCart" },
  { id: "t10", date: "2023-10-10", time: "09:15", merchant: "Shell Gas Station",    description: "Fuel",                  category: "transport",     source: "bank_sync", amount: -68.00,   type: "expense", icon: "Fuel" },
  { id: "t11", date: "2023-10-09", time: "20:00", merchant: "Spotify",              description: "Premium Subscription",  category: "subscription",  source: "email",     amount: -9.99,    type: "expense", icon: "Music" },
  { id: "t12", date: "2023-10-08", time: "11:30", merchant: "CVS Pharmacy",         description: "Medications",           category: "health",        source: "bank_sync", amount: -32.50,   type: "expense", icon: "HeartPulse" },
  { id: "t13", date: "2023-10-07", time: "14:00", merchant: "Planet Fitness",       description: "Monthly Membership",    category: "health",        source: "bank_sync", amount: -24.99,   type: "expense", icon: "Dumbbell" },
  { id: "t14", date: "2023-10-06", time: "18:30", merchant: "Olive Garden",         description: "Team Dinner",           category: "food",          source: "telegram",  amount: -87.40,   type: "expense", icon: "UtensilsCrossed" },
  { id: "t15", date: "2023-10-05", time: "09:00", merchant: "Interest Income",      description: "Savings Account",       category: "income",        source: "bank_sync", amount: 42.18,    type: "income",  icon: "TrendingUp" },
  { id: "t16", date: "2023-10-04", time: "15:20", merchant: "Apple Store",          description: "iPhone Case",           category: "shopping",      source: "email",     amount: -49.99,   type: "expense", icon: "ShoppingBag" },
  { id: "t17", date: "2023-10-03", time: "07:30", merchant: "Delta Airlines",       description: "Flight NYC-LAX",        category: "travel",        source: "email",     amount: -380.00,  type: "expense", icon: "Plane" },
  { id: "t18", date: "2023-10-03", time: "12:00", merchant: "Airbnb",               description: "Los Angeles Stay",      category: "travel",        source: "email",     amount: -245.00,  type: "expense", icon: "BedDouble" },
  { id: "t19", date: "2023-10-02", time: "10:00", merchant: "ConEd Electric",       description: "Monthly Bill",          category: "utilities",     source: "bank_sync", amount: -128.50,  type: "expense", icon: "Lightbulb" },
  { id: "t20", date: "2023-10-02", time: "10:30", merchant: "Comcast Internet",     description: "Monthly Bill",          category: "utilities",     source: "bank_sync", amount: -79.99,   type: "expense", icon: "Wifi" },
  { id: "t21", date: "2023-10-01", time: "09:00", merchant: "Dividend Income",      description: "Vanguard ETF",          category: "income",        source: "bank_sync", amount: 156.30,   type: "income",  icon: "TrendingUp" },
  { id: "t22", date: "2023-09-30", time: "20:00", merchant: "AMC Theaters",         description: "Movie Night",           category: "entertainment", source: "manual",    amount: -28.50,   type: "expense", icon: "Film" },
  { id: "t23", date: "2023-09-29", time: "14:00", merchant: "Walmart",              description: "Household Supplies",    category: "shopping",      source: "bank_sync", amount: -93.20,   type: "expense", icon: "ShoppingBag" },
  { id: "t24", date: "2023-09-28", time: "08:00", merchant: "McDonald's",           description: "Breakfast",             category: "food",          source: "bank_sync", amount: -8.50,    type: "expense", icon: "UtensilsCrossed" },
  { id: "t25", date: "2023-09-27", time: "11:00", merchant: "TechCorp Global Ltd.", description: "Monthly Payroll",       category: "income",        source: "bank_sync", amount: 8450.00,  type: "income",  icon: "TrendingUp" },
  { id: "t26", date: "2023-09-26", time: "18:30", merchant: "IKEA",                 description: "Home Furnishings",      category: "shopping",      source: "bank_sync", amount: -312.70,  type: "expense", icon: "ShoppingBag" },
  { id: "t27", date: "2023-09-25", time: "09:30", merchant: "Chase ATM",            description: "Cash Withdrawal",       category: "other",         source: "bank_sync", amount: -200.00,  type: "expense", icon: "Banknote" },
  { id: "t28", date: "2023-09-24", time: "12:00", merchant: "Chipotle",             description: "Lunch",                 category: "food",          source: "bank_sync", amount: -12.50,   type: "expense", icon: "UtensilsCrossed" },
  { id: "t29", date: "2023-09-23", time: "16:00", merchant: "Target",               description: "Clothing & Accessories",category: "shopping",      source: "email",     amount: -76.80,   type: "expense", icon: "ShoppingBag" },
  { id: "t30", date: "2023-09-22", time: "08:00", merchant: "MetroPCS",             description: "Phone Bill",            category: "utilities",     source: "bank_sync", amount: -45.00,   type: "expense", icon: "Phone" },
  { id: "t31", date: "2023-09-21", time: "19:00", merchant: "Steam",                description: "Game Purchase",         category: "entertainment", source: "email",     amount: -59.99,   type: "expense", icon: "Gamepad2" },
  { id: "t32", date: "2023-09-20", time: "10:00", merchant: "Freelance Project",    description: "Logo Design Project",   category: "income",        source: "bank_sync", amount: 950.00,   type: "income",  icon: "TrendingUp" },
  { id: "t33", date: "2023-09-19", time: "15:00", merchant: "Best Buy",             description: "Headphones",            category: "shopping",      source: "email",     amount: -179.99,  type: "expense", icon: "Headphones" },
  { id: "t34", date: "2023-09-18", time: "09:00", merchant: "Google One",           description: "Storage Subscription",  category: "subscription",  source: "email",     amount: -2.99,    type: "expense", icon: "CloudUpload" },
  { id: "t35", date: "2023-09-17", time: "13:00", merchant: "Panera Bread",         description: "Lunch",                 category: "food",          source: "bank_sync", amount: -14.75,   type: "expense", icon: "UtensilsCrossed" },
  { id: "t36", date: "2023-09-16", time: "11:00", merchant: "Duane Reade",          description: "Personal Care",         category: "health",        source: "bank_sync", amount: -28.40,   type: "expense", icon: "HeartPulse" },
  { id: "t37", date: "2023-09-15", time: "18:00", merchant: "Lyft",                 description: "Airport Ride",          category: "transport",     source: "email",     amount: -34.50,   type: "expense", icon: "Car" },
  { id: "t38", date: "2023-09-14", time: "09:00", merchant: "Refund - Amazon",      description: "Return Credit",         category: "income",        source: "email",     amount: 67.99,    type: "income",  icon: "TrendingDown" },
  { id: "t39", date: "2023-09-13", time: "20:00", merchant: "Sushi Palace",         description: "Date Night",            category: "food",          source: "telegram",  amount: -112.00,  type: "expense", icon: "UtensilsCrossed" },
  { id: "t40", date: "2023-09-12", time: "10:00", merchant: "New York Times",       description: "Digital Subscription",  category: "subscription",  source: "email",     amount: -17.00,   type: "expense", icon: "BookOpen" },
]
