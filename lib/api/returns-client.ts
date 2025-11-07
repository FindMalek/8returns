"use server"

import type { Return } from "@/lib/types/returns"

const API_BASE_URL = "https://api.8returns.com/api"

// Server-side API client that uses non-public environment variable
class ReturnsApiClient {
  private apiKey: string

  constructor() {
    const apiKey = process.env.RETURNS_API_KEY
    if (!apiKey) {
      throw new Error("RETURNS_API_KEY environment variable is required")
    }
    this.apiKey = apiKey
  }

  private getHeaders() {
    return {
      Authorization: `Bearer ${this.apiKey}`,
      "Content-Type": "application/json",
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

  async getReturn(orderId: string): Promise<Return> {
    const response = await fetch(`${API_BASE_URL}/customer_returns/${orderId}`, { headers: this.getHeaders() })
    return this.handleResponse(response)
  }

  async updateItem(itemId: string, data: { is_inspected: boolean }) {
    const response = await fetch(`${API_BASE_URL}/items/${itemId}`, {
      method: "PUT",
      headers: this.getHeaders(),
      body: JSON.stringify(data),
    })
    return this.handleResponse(response)
  }
}

export const returnsClient = new ReturnsApiClient()
