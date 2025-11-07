"use client"

import type { Return, ApiError } from "@/lib/types/returns"
import ReturnHeader from "@/components/return-header"
import ItemsInspectionList from "@/components/items-inspection-list"
import ErrorAlert from "@/components/error-alert"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

interface ReturnDetailsViewProps {
  returnData: Return
  loading: boolean
  error: ApiError | null
  onInspectItem: (itemId: string, sku: string, quantity: number) => Promise<void>
  onBackToSearch: () => void
}

export default function ReturnDetailsView({
  returnData,
  loading,
  error,
  onInspectItem,
  onBackToSearch,
}: ReturnDetailsViewProps) {
  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 py-6 sm:py-8">
      {/* Back Button */}
      <Button
        variant="ghost"
        onClick={onBackToSearch}
        className="mb-4 sm:mb-6 h-12 sm:h-10 pl-0 text-base sm:text-sm touch-manipulation"
      >
        <ArrowLeft className="mr-2 h-6 w-6 sm:h-5 sm:w-5" />
        Back to Search
      </Button>

      {/* Return Header */}
      <ReturnHeader return={returnData} />

      {/* Error Alert */}
      {error && <ErrorAlert error={error} />}

      {/* Items List */}
      <ItemsInspectionList items={returnData.items} loading={loading} onInspectItem={onInspectItem} />
    </div>
  )
}
