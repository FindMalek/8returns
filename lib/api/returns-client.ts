"use server"

import type { Return } from "@/lib/types/returns"
import { env } from "@/env"

const API_BASE_URL = "https://api.returnsportal.online/v1"

// Server-side API client that uses validated environment variables
class ReturnsApiClient {
  private apiKey: string
  private password: string

  constructor() {
    this.apiKey = env.RETURNS_API_KEY
    this.password = env.RETURNS_API_PASSWORD
  }

  private getHeaders() {
    return {
      Authorization: `Bearer token="${this.password}", api_key="${this.apiKey}"`,
      "Content-Type": "application/json",
      Accept: "application/json",
    }
  }

  private async handleResponse(response: Response) {
    if (!response.ok) {
      const error = await response.json().catch(() => ({}))
      throw {
        message: error.message || `API Error: ${response.statusText}`,
        status: response.status,
      }
    }
    return response.json()
  }

  async searchReturnByOrderNumber(orderNumber: string): Promise<Return | null> {
    const response = await fetch(`${API_BASE_URL}/customer_returns?s=${encodeURIComponent(orderNumber)}`, {
      headers: this.getHeaders(),
    })
    const data = await this.handleResponse(response)
    
    // API returns { customer_returns: [...] }
    if (data.customer_returns && data.customer_returns.length > 0) {
      // Return the first match
      return this.transformReturn(data.customer_returns[0])
    }
    return null
  }

  async getReturnById(returnId: string): Promise<Return> {
    const response = await fetch(`${API_BASE_URL}/customer_returns/${returnId}`, {
      headers: this.getHeaders(),
    })
    const data = await this.handleResponse(response)
    return this.transformReturn(data.customer_return)
  }

  async updateItems(customerReturnId: string, items: Array<{ sku: string; quantity: number; status: string }>) {
    const response = await fetch(`${API_BASE_URL}/customer_returns/${customerReturnId}/items`, {
      method: "PATCH",
      headers: this.getHeaders(),
      body: JSON.stringify({
        customer_return: {
          items: items,
        },
      }),
    })
    return this.handleResponse(response)
  }

  private transformReturn(apiReturn: any): Return {
    return {
      id: String(apiReturn.id),
      order_number: apiReturn.order_number || apiReturn.order_id || "",
      status: apiReturn.status || "unknown",
      customer: {
        name: apiReturn.customer?.full_name || "",
        email: apiReturn.customer?.email || "",
      },
      created_at: apiReturn.created_at || apiReturn.registered_date || new Date().toISOString(),
      items: (apiReturn.items || []).map((item: any) => ({
        id: String(item.id),
        name: item.name || "",
        image: item.return_reason_pictures?.[0]?.image_url || null,
        amount: parseFloat(item.amount || item.total_amount || "0"),
        quantity: item.quantity || 0,
        condition: item.item_condition || item.condition || "Unknown",
        is_inspected: item.status === "inspected" || item.inspected_date !== null,
        sku: item.sku || "",
        status: item.status || "registered",
      })),
      payment_method: "",
      rule_name: apiReturn.merchant_return_method?.name || "",
      carrier: apiReturn.shipments?.[0]?.shipping_company || null,
      tracking: apiReturn.shipments?.[0]?.tracking_number || null,
    }
  }
}

export const returnsClient = new ReturnsApiClient()
