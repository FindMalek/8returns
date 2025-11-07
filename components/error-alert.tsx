"use client"

import type { ApiError } from "@/lib/types/returns"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertCircle } from "lucide-react"

interface ErrorAlertProps {
  error: ApiError
}

export default function ErrorAlert({ error }: ErrorAlertProps) {
  return (
    <Alert variant="destructive" className="mb-6 sm:mb-4 p-4 sm:p-3">
      <AlertCircle className="h-5 w-5 sm:h-4 sm:w-4" />
      <AlertDescription className="text-base sm:text-sm font-medium">{error.message}</AlertDescription>
    </Alert>
  )
}
