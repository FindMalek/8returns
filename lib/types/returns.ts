export enum ItemStatus {
  ARRIVED = "arrived",
  INSPECTED = "inspected",
  MISSING = "missing",
  REGISTERED = "registered",
}

export interface ReturnItem {
  id: string
  name: string
  image: string | null
  amount: number
  quantity: number
  condition: string
  is_inspected: boolean
  sku: string
  status: ItemStatus
}

export interface Return {
  id: string
  order_number: string
  status: string
  customer: {
    name: string
    email: string
  }
  created_at: string
  items: ReturnItem[]
  payment_method: string
  rule_name: string
  carrier: string | null
  tracking: string | null
}

export interface ApiError {
  message: string
  status: number
}
