import { defineRouting } from "next-intl/routing"

export const routing = defineRouting({
  locales: ["en", "id"],
  defaultLocale: "en",
  pathnames: {
    "/": "/",
    "/dashboard": "/dashboard",
    "/transactions": "/transactions",
    "/review-queue": "/review-queue",
    "/budget": "/budget",
    "/settings": "/settings",
  },
})
