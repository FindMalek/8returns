"use client"

import type { ReturnItem } from "@/lib/types/returns"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, Circle, Loader2 } from "lucide-react"
import { useState } from "react"

interface ItemInspectionCardProps {
  item: ReturnItem
  loading: boolean
  onInspect: (itemId: string, sku: string, quantity: number) => Promise<void>
}

export default function ItemInspectionCard({ item, loading, onInspect }: ItemInspectionCardProps) {
  const [isInspecting, setIsInspecting] = useState(false)

  const handleInspect = async () => {
    setIsInspecting(true)
    await onInspect(item.id, item.sku, item.quantity)
    setIsInspecting(false)
  }

  const isInspected = item.is_inspected || item.status === "inspected"

  return (
    <Card className="overflow-hidden border-l-4 border-l-secondary p-5 sm:p-6 touch-manipulation">
      <div className="flex gap-4 sm:gap-6">
        {/* Image */}
        <div className="flex-shrink-0">
          {item.image ? (
            <img
              src={item.image || "/placeholder.svg"}
              alt={item.name}
              className="h-28 w-28 sm:h-32 sm:w-32 rounded-lg object-cover bg-secondary"
            />
          ) : (
            <div className="h-28 w-28 sm:h-32 sm:w-32 rounded-lg bg-secondary flex items-center justify-center">
              <span className="text-xs text-muted-foreground">No image</span>
            </div>
          )}
        </div>

        {/* Details */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <h4 className="font-semibold text-foreground text-base sm:text-lg line-clamp-2 mb-1">
                {item.name}
              </h4>
              <p className="text-sm sm:text-base text-muted-foreground mb-1">SKU: {item.sku}</p>
              <p className="text-lg sm:text-xl font-bold text-foreground mt-2">
                €{item.amount.toFixed(2)}
              </p>
            </div>
            <Badge
              variant={isInspected ? "default" : "secondary"}
              className="text-xs sm:text-sm px-2 py-1 min-h-[28px] flex items-center"
            >
              {isInspected ? "Inspected" : "Pending"}
            </Badge>
          </div>

          <div className="mt-3 sm:mt-4 flex items-center gap-2">
            <span className="text-sm sm:text-base text-muted-foreground">
              Qty: {item.quantity} • {item.condition}
            </span>
          </div>

          {/* Action Button */}
          {!isInspected && (
            <Button
              onClick={handleInspect}
              disabled={isInspecting || loading}
              size="lg"
              className="mt-5 sm:mt-6 h-14 sm:h-12 w-full text-base font-semibold touch-manipulation active:scale-95 transition-transform"
            >
              {isInspecting ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Marking...
                </>
              ) : (
                <>
                  <Circle className="mr-2 h-5 w-5" />
                  Mark as Inspected
                </>
              )}
            </Button>
          )}

          {isInspected && (
            <div className="mt-5 sm:mt-6 flex items-center gap-2 text-base sm:text-sm text-green-600 dark:text-green-400">
              <CheckCircle2 className="h-6 w-6 sm:h-5 sm:w-5" />
              <span className="font-medium">Inspected</span>
            </div>
          )}
        </div>
      </div>
    </Card>
  )
}
