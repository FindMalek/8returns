import { returnsClient } from "@/lib/api/returns-client"
import { type NextRequest, NextResponse } from "next/server"

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ itemId: string }> }) {
  try {
    const { itemId } = await params

    if (!itemId) {
      return NextResponse.json({ error: "Customer return ID is required" }, { status: 400 })
    }

    const body = await request.json()
    
    // Expect body to contain: { items: [{ sku, quantity, status }] }
    if (!body.items || !Array.isArray(body.items)) {
      return NextResponse.json({ error: "Items array is required" }, { status: 400 })
    }

    const result = await returnsClient.updateItems(itemId, body.items)

    return NextResponse.json(result)
  } catch (error: any) {
    console.error("[API] Error updating items:", error)
    return NextResponse.json(
      { error: error.message || "Failed to update items", status: error.status || 500 },
      { status: error.status || 500 }
    )
  }
}
