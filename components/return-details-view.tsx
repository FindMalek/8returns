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
  onInspectItem: (itemId: string) => Promise<void>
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
    <div className="mx-auto max-w-2xl px-4 py-6">
      {/* Back Button */}
      <Button variant="ghost" onClick={onBackToSearch} className="mb-4 h-10 pl-0">
        <ArrowLeft className="mr-2 h-5 w-5" />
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
