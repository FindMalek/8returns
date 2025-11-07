"use client"

import { useState, useCallback } from "react"
import type { Return, ApiError } from "@/lib/types/returns"
import {ItemStatus} from "@/lib/types/returns"

interface UseReturnInspectionState {
  return: Return | null
  loading: boolean
  error: ApiError | null
}

export function useReturnInspection() {
  const [state, setState] = useState<UseReturnInspectionState>({
    return: null,
    loading: false,
    error: null,
  })

  const fetchReturn = useCallback(async (orderNumber: string) => {
    setState({ return: null, loading: true, error: null })
    try {
      const response = await fetch(`/api/returns/${encodeURIComponent(orderNumber)}`)
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.error || "Failed to fetch return")
      }
      const data = await response.json()
      setState({ return: data, loading: false, error: null })
    } catch (err) {
      setState({
        return: null,
        loading: false,
        error: {
          message: err instanceof Error ? err.message : "Unknown error",
          status: 500,
        },
      })
    }
  }, [])

  const inspectItem = useCallback(
    async (itemId: string, sku: string, quantity: number) => {
      if (!state.return) return

      // Optimistic update
      const updatedItems = state.return.items.map((item) =>
        item.id === itemId
          ? { ...item, is_inspected: true, status: ItemStatus.INSPECTED }
          : item,
      )
      setState((prev) => ({
        ...prev,
        return: prev.return ? { ...prev.return, items: updatedItems } : null,
      }))

      try {
        const response = await fetch(`/api/items/${state.return.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            items: [
              {
                sku,
                quantity,
                status: ItemStatus.INSPECTED,
              },
            ],
          }),
        })

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}))
          // Revert optimistic update on error
          setState((prev) => ({
            ...prev,
            return: state.return,
            error: {
              message: errorData.error || "Failed to mark item as inspected",
              status: response.status,
            },
          }))
        } else {
          // Refresh return data to get latest state
          await fetchReturn(state.return.order_number)
        }
      } catch (err) {
        setState((prev) => ({
          ...prev,
          return: state.return,
          error: {
            message: err instanceof Error ? err.message : "Unknown error",
            status: 500,
          },
        }))
      }
    },
    [state.return, fetchReturn],
  )

  return {
    ...state,
    fetchReturn,
    inspectItem,
  }
}
