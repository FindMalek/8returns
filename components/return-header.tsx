"use client"

import type { Return } from "@/lib/types/returns"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"

interface ReturnHeaderProps {
  return: Return
}

export default function ReturnHeader({ return: returnData }: ReturnHeaderProps) {
  const inspectedCount = returnData.items.filter(
    (item) => item.is_inspected || item.status === "inspected",
  ).length
  const totalItems = returnData.items.length
  const progress = totalItems > 0 ? Math.round((inspectedCount / totalItems) * 100) : 0

  return (
    <Card className="mb-6 sm:mb-8 p-5 sm:p-6">
      <div className="space-y-5 sm:space-y-4">
        {/* Order Number & Progress */}
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl sm:text-2xl font-bold text-foreground">{returnData.order_number}</h2>
            <p className="text-base sm:text-sm text-muted-foreground mt-1">
              {inspectedCount} of {totalItems} items inspected
            </p>
          </div>
          <div className="flex flex-col items-end gap-2">
            <div className="text-right">
              <p className="text-4xl sm:text-3xl font-bold text-foreground">{progress}%</p>
              <p className="text-sm sm:text-xs text-muted-foreground">Complete</p>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="h-3 sm:h-2 w-full overflow-hidden rounded-full bg-secondary">
          <div
            className="h-full bg-green-500 dark:bg-green-600 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Customer & Metadata */}
        <div className="grid grid-cols-2 gap-4 sm:gap-4 border-t border-border pt-5 sm:pt-4">
          <div>
            <p className="text-sm sm:text-xs text-muted-foreground mb-1">Customer</p>
            <p className="font-medium text-foreground text-base sm:text-sm">{returnData.customer.name}</p>
            <p className="text-sm sm:text-xs text-muted-foreground">{returnData.customer.email}</p>
          </div>
          <div className="text-right">
            <p className="text-sm sm:text-xs text-muted-foreground mb-1">Created</p>
            <p className="font-medium text-foreground text-base sm:text-sm">
              {new Date(returnData.created_at).toLocaleDateString()}
            </p>
            <Badge variant="secondary" className="mt-2 sm:mt-2 inline-flex text-xs sm:text-xs">
              {returnData.status}
            </Badge>
          </div>
        </div>
      </div>
    </Card>
  )
}
