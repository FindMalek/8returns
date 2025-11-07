"use client"

import type { ReturnItem } from "@/lib/types/returns"
import ItemInspectionCard from "@/components/item-inspection-card"
import { Card } from "@/components/ui/card"

interface ItemsInspectionListProps {
  items: ReturnItem[]
  loading: boolean
  onInspectItem: (itemId: string, sku: string, quantity: number) => Promise<void>
}

export default function ItemsInspectionList({ items, loading, onInspectItem }: ItemsInspectionListProps) {
  return (
    <div className="space-y-4 sm:space-y-3">
      <h3 className="text-xl sm:text-lg font-semibold text-foreground mb-2">Items to Inspect</h3>

      {items.length === 0 ? (
        <Card className="p-8 sm:p-6 text-center">
          <p className="text-muted-foreground text-base">No items found</p>
        </Card>
      ) : (
        <div className="space-y-4 sm:space-y-3">
          {items.map((item) => (
            <ItemInspectionCard
              key={item.id}
              item={item}
              loading={loading}
              onInspect={(itemId, sku, quantity) => onInspectItem(itemId, sku, quantity)}
            />
          ))}
        </div>
      )}
    </div>
  )
}
