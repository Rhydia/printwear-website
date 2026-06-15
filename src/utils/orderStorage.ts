import type { OrderFormData, OrderStatus, StoredOrder } from '../types/order'
import { EMPTY_ORDER_FORM } from '../types/order'
import { normalizeOrderFormData, normalizeStoredOrder } from './orderForm'
const DRAFT_KEY = 'brandcraft-order-draft'
const ORDERS_KEY = 'brandcraft-orders'

function readJson<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return null
    return JSON.parse(raw) as T
  } catch {
    return null
  }
}

function writeJson<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value))
}

export function loadOrderDraft(): OrderFormData {
  const draft = readJson<Partial<OrderFormData & { printType?: string }>>(DRAFT_KEY)
  return normalizeOrderFormData(draft)
}

export function saveOrderDraft(data: OrderFormData): void {
  writeJson(DRAFT_KEY, data)
}

export function clearOrderDraft(): void {
  localStorage.removeItem(DRAFT_KEY)
}

export function getSubmittedOrders(): StoredOrder[] {
  const orders = readJson<StoredOrder[]>(ORDERS_KEY) ?? []
  return orders.map(normalizeStoredOrder)
}

export function submitOrder(data: OrderFormData): StoredOrder {
  const order: StoredOrder = {
    ...data,
    id: crypto.randomUUID(),
    submittedAt: new Date().toISOString(),
    status: 'Нова',
  }

  const existing = getSubmittedOrders()
  writeJson(ORDERS_KEY, [order, ...existing])
  clearOrderDraft()

  return order
}

export function updateOrderStatus(orderId: string, status: OrderStatus): void {
  const orders = getSubmittedOrders()
  const updated = orders.map((order) =>
    order.id === orderId ? { ...order, status } : order,
  )
  writeJson(ORDERS_KEY, updated)
}

export function formatOrderNumber(id: string): string {
  return `#PW-${id.slice(0, 8).toUpperCase()}`
}

export function formatOrderDate(isoDate: string): string {
  return new Intl.DateTimeFormat('bg-BG', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(isoDate))
}

export const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024

export async function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(file)
  })
}
