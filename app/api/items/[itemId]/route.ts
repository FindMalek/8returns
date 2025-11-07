import { returnsClient } from "@/lib/api/returns-client"
import { type NextRequest, NextResponse } from "next/server"

export async function PUT(request: NextRequest, { params }: { params: Promise<{ itemId: string }> }) {
  try {
    const { itemId } = await params

    if (!itemId) {
      return NextResponse.json({ error: "Item ID is required" }, { status: 400 })
    }

    const body = await request.json()
    const updatedItem = await returnsClient.updateItem(itemId, {
      is_inspected: body.is_inspected === true,
    })

    return NextResponse.json(updatedItem)
  } catch (error) {
    console.error("[v0] Error updating item:", error)
    return NextResponse.json({ error: "Failed to update item" }, { status: 500 })
  }
}
