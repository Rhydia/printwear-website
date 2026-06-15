import type { OrderFormData, StoredOrder } from '../types/order'
import { EMPTY_ORDER_FORM } from '../types/order'

function stripLegacyFields(data: Record<string, unknown>): Partial<OrderFormData> {
  const { printType: _printType, method: _method, ...rest } = data
  return rest as Partial<OrderFormData>
}

export function normalizeOrderFormData(
  data: Partial<OrderFormData & { printType?: string; method?: string }> | null | undefined,
): OrderFormData {
  if (!data) return { ...EMPTY_ORDER_FORM }

  const merged = { ...EMPTY_ORDER_FORM, ...stripLegacyFields(data as Record<string, unknown>) }
  if (!merged.quantity) merged.quantity = '1'

  return merged
}

export function normalizeStoredOrder(order: StoredOrder): StoredOrder {
  return {
    ...normalizeOrderFormData(order),
    id: order.id,
    submittedAt: order.submittedAt,
    status: order.status ?? 'Нова',
  }
}
