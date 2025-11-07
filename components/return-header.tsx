"use client"

import type { Return } from "@/lib/types/returns"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"

interface ReturnHeaderProps {
  return: Return
}

export default function ReturnHeader({ return: returnData }: ReturnHeaderProps) {
  const inspectedCount = returnData.items.filter((item) => item.is_inspected).length
  const totalItems = returnData.items.length
  const progress = Math.round((inspectedCount / totalItems) * 100)

  return (
    <Card className="mb-6 p-4 sm:p-6">
      <div className="space-y-4">
        {/* Order Number & Progress */}
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-foreground">{returnData.order_number}</h2>
            <p className="text-sm text-muted-foreground">
              {inspectedCount} of {totalItems} items inspected
            </p>
          </div>
          <div className="flex flex-col items-end gap-2">
            <div className="text-right">
              <p className="text-3xl font-bold text-foreground">{progress}%</p>
              <p className="text-xs text-muted-foreground">Complete</p>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
          <div className="h-full bg-green-500 transition-all duration-300" style={{ width: `${progress}%` }} />
        </div>

        {/* Customer & Metadata */}
        <div className="grid grid-cols-2 gap-4 border-t border-border pt-4">
          <div>
            <p className="text-xs text-muted-foreground">Customer</p>
            <p className="font-medium text-foreground">{returnData.customer.name}</p>
            <p className="text-sm text-muted-foreground">{returnData.customer.email}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-muted-foreground">Created</p>
            <p className="font-medium text-foreground">{new Date(returnData.created_at).toLocaleDateString()}</p>
            <Badge variant="secondary" className="mt-2 inline-flex">
              {returnData.status}
            </Badge>
          </div>
        </div>
      </div>
    </Card>
  )
}
