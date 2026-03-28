"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"
import { mockQueueItems, ReviewQueueItem, QueueStatus } from "@/lib/mock/review-queue"

interface QueueStore {
  items: ReviewQueueItem[]
  activeItemId: string | null
  setActiveItem: (id: string) => void
  approveItem: (id: string) => void
  rejectItem: (id: string) => void
  saveDraft: (id: string, data: Partial<ReviewQueueItem>) => void
  bulkApproveHighConfidence: () => void
  updateItem: (id: string, data: Partial<ReviewQueueItem>) => void
  pendingCount: () => number
}

export const useQueueStore = create<QueueStore>()(
  persist(
    (set, get) => ({
      items: mockQueueItems,
      activeItemId: mockQueueItems[0]?.id ?? null,

      setActiveItem: (id) => set({ activeItemId: id }),

      approveItem: (id) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.id === id ? { ...item, status: "approved" as QueueStatus } : item
          ),
          activeItemId:
            state.activeItemId === id
              ? state.items.find((i) => i.id !== id && i.status === "pending")?.id ?? null
              : state.activeItemId,
        })),

      rejectItem: (id) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.id === id ? { ...item, status: "rejected" as QueueStatus } : item
          ),
          activeItemId:
            state.activeItemId === id
              ? state.items.find((i) => i.id !== id && i.status === "pending")?.id ?? null
              : state.activeItemId,
        })),

      saveDraft: (id, data) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.id === id ? { ...item, ...data, status: "draft" as QueueStatus } : item
          ),
        })),

      updateItem: (id, data) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.id === id ? { ...item, ...data } : item
          ),
        })),

      bulkApproveHighConfidence: () =>
        set((state) => ({
          items: state.items.map((item) =>
            item.status === "pending" && item.confidenceLevel === "high"
              ? { ...item, status: "approved" as QueueStatus }
              : item
          ),
        })),

      pendingCount: () => get().items.filter((i) => i.status === "pending").length,
    }),
    { name: "money-tracker-queue" }
  )
)
