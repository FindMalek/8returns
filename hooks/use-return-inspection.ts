"use client"

import { useState, useCallback } from "react"
import type { Return, ApiError } from "@/lib/types/returns"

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

  const fetchReturn = useCallback(async (orderId: string) => {
    setState({ return: null, loading: true, error: null })
    try {
      const response = await fetch(`/api/returns/${orderId}`)
      if (!response.ok) {
        throw new Error("Failed to fetch return")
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
    async (itemId: string) => {
      if (!state.return) return

      // Optimistic update
      const updatedItems = state.return.items.map((item) =>
        item.id === itemId ? { ...item, is_inspected: true } : item,
      )
      setState((prev) => ({
        ...prev,
        return: prev.return ? { ...prev.return, items: updatedItems } : null,
      }))

      try {
        const response = await fetch(`/api/items/${itemId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ is_inspected: true }),
        })

        if (!response.ok) {
          // Revert optimistic update on error
          setState((prev) => ({
            ...prev,
            return: state.return,
            error: { message: "Failed to mark item as inspected", status: 500 },
          }))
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
    [state.return],
  )

  return {
    ...state,
    fetchReturn,
    inspectItem,
  }
}
