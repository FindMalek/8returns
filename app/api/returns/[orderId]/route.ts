import { returnsClient } from "@/lib/api/returns-client"
import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest, { params }: { params: Promise<{ orderId: string }> }) {
  try {
    const { orderId } = await params

    if (!orderId) {
      return NextResponse.json({ error: "Order number is required" }, { status: 400 })
    }

    // Search by order number using the query parameter
    const returnData = await returnsClient.searchReturnByOrderNumber(orderId)
    
    if (!returnData) {
      return NextResponse.json({ error: "Return not found" }, { status: 404 })
    }

    return NextResponse.json(returnData)
  } catch (error: any) {
    console.error("[API] Error fetching return:", error)
    return NextResponse.json(
      { error: error.message || "Failed to fetch return details", status: error.status || 500 },
      { status: error.status || 500 }
    )
  }
}
