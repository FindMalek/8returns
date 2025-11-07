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
  onInspect: () => Promise<void>
}

export default function ItemInspectionCard({ item, loading, onInspect }: ItemInspectionCardProps) {
  const [isInspecting, setIsInspecting] = useState(false)

  const handleInspect = async () => {
    setIsInspecting(true)
    await onInspect()
    setIsInspecting(false)
  }

  return (
    <Card className="overflow-hidden border-l-4 border-l-secondary p-4">
      <div className="flex gap-4">
        {/* Image */}
        <div className="flex-shrink-0">
          {item.image ? (
            <img
              src={item.image || "/placeholder.svg"}
              alt={item.name}
              className="h-24 w-24 rounded-lg object-cover bg-secondary"
            />
          ) : (
            <div className="h-24 w-24 rounded-lg bg-secondary flex items-center justify-center">
              <span className="text-xs text-muted-foreground">No image</span>
            </div>
          )}
        </div>

        {/* Details */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0 flex-1">
              <h4 className="font-semibold text-foreground line-clamp-2">{item.name}</h4>
              <p className="text-sm text-muted-foreground">SKU: {item.sku}</p>
              <p className="text-lg font-bold text-foreground mt-1">€{item.amount.toFixed(2)}</p>
            </div>
            <Badge variant={item.is_inspected ? "default" : "secondary"}>
              {item.is_inspected ? "Inspected" : "Pending"}
            </Badge>
          </div>

          <div className="mt-3 flex items-center gap-2">
            <span className="text-xs text-muted-foreground">
              Qty: {item.quantity} • {item.condition}
            </span>
          </div>

          {/* Action Button */}
          {!item.is_inspected && (
            <Button
              onClick={handleInspect}
              disabled={isInspecting || loading}
              size="sm"
              className="mt-4 h-10 w-full sm:w-auto"
            >
              {isInspecting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Marking...
                </>
              ) : (
                <>
                  <Circle className="mr-2 h-4 w-4" />
                  Mark as Inspected
                </>
              )}
            </Button>
          )}

          {item.is_inspected && (
            <div className="mt-4 flex items-center gap-2 text-sm text-green-600">
              <CheckCircle2 className="h-5 w-5" />
              <span>Inspected</span>
            </div>
          )}
        </div>
      </div>
    </Card>
  )
}
