"use client"

import { useState } from "react"
import SearchOrderDialog from "@/components/search-order-dialog"
import ReturnDetailsView from "@/components/return-details-view"
import { useReturnInspection } from "@/hooks/use-return-inspection"

export default function WarehouseReturnsPage() {
  const [showSearch, setShowSearch] = useState(true)
  const { return: returnData, loading, error, fetchReturn, inspectItem } = useReturnInspection()

  const handleSearchSubmit = async (orderId: string) => {
    setShowSearch(false)
    await fetchReturn(orderId)
  }

  const handleBackToSearch = () => {
    setShowSearch(true)
  }

  return (
    <main className="flex h-dvh flex-col bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card p-4 sm:p-6">
        <h1 className="text-2xl font-bold text-foreground">8Returns</h1>
        <p className="text-sm text-muted-foreground">Warehouse Inspection</p>
      </header>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto">
        {showSearch || !returnData ? (
          <SearchOrderDialog open={showSearch} onSubmit={handleSearchSubmit} isLoading={loading} />
        ) : (
          <ReturnDetailsView
            returnData={returnData}
            loading={loading}
            error={error}
            onInspectItem={inspectItem}
            onBackToSearch={handleBackToSearch}
          />
        )}
      </div>
    </main>
  )
}
