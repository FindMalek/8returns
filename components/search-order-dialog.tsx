"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Loader2 } from "lucide-react"

interface SearchOrderDialogProps {
  open: boolean
  onSubmit: (orderId: string) => void
  isLoading: boolean
}

export default function SearchOrderDialog({ open, onSubmit, isLoading }: SearchOrderDialogProps) {
  const [orderId, setOrderId] = useState("")
  const [error, setError] = useState("")

  const handleSubmit = () => {
    if (!orderId.trim()) {
      setError("Please enter an order number")
      return
    }
    setError("")
    onSubmit(orderId.trim().toUpperCase())
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSubmit()
  }

  if (!open) return null

  return (
    <div className="flex h-full flex-col items-center justify-center gap-8 px-4 py-8">
      {/* Container */}
      <div className="w-full max-w-sm space-y-6">
        {/* Icon/Title */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground">Search Order</h2>
          <p className="mt-2 text-sm text-muted-foreground">Enter the order number to begin inspection</p>
        </div>

        {/* Input Section */}
        <div className="space-y-3">
          <Input
            placeholder="e.g., R5935"
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isLoading}
            autoFocus
            className="h-14 text-lg"
          />
          {error && <p className="text-sm text-destructive">{error}</p>}
        </div>

        {/* Submit Button */}
        <Button onClick={handleSubmit} disabled={isLoading} size="lg" className="h-14 w-full text-base font-semibold">
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Searching...
            </>
          ) : (
            "Search"
          )}
        </Button>

        {/* Info */}
        <div className="rounded-lg bg-secondary p-4 text-sm text-secondary-foreground">
          <p>Scan or enter the return order number from the barcode label.</p>
        </div>
      </div>
    </div>
  )
}
