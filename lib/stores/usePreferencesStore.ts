import { create } from "zustand"
import { persist } from "zustand/middleware"

interface PreferencesState {
  currency: string
  timezone: string
  setCurrency: (currency: string) => void
  setTimezone: (timezone: string) => void
}

export const usePreferencesStore = create<PreferencesState>()(
  persist(
    (set) => ({
      currency: "USD",
      timezone: "America/New_York",
      setCurrency: (currency) => set({ currency }),
      setTimezone: (timezone) => set({ timezone }),
    }),
    {
      name: "money-tracker-preferences",
    }
  )
)
