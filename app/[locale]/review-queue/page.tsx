import type { Metadata } from "next"
import { ReviewQueueClient } from "@/components/review-queue/ReviewQueueClient"

export const metadata: Metadata = {
  title: "Review Queue — Digital Ledger",
  description: "AI-assisted transaction review and categorization queue.",
}

export default function ReviewQueuePage() {
  return <ReviewQueueClient />
}
