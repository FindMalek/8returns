import { returnsClient } from "@/lib/api/returns-client"
import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest, { params }: { params: Promise<{ orderId: string }> }) {
  try {
    const { orderId } = await params

    if (!orderId) {
      return NextResponse.json({ error: "Order ID is required" }, { status: 400 })
    }

    const returnData = await returnsClient.getReturn(orderId)
    return NextResponse.json(returnData)
  } catch (error) {
    console.error("[v0] Error fetching return:", error)
    return NextResponse.json({ error: "Failed to fetch return details" }, { status: 500 })
  }
}
