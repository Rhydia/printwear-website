import type { OrderStatus } from '../../types/order'
import { ORDER_STATUSES } from '../../types/order'

const statusStyles: Record<OrderStatus, string> = {
  Нова: 'bg-blue-50 text-blue-700 ring-blue-600/20',
  'В обработка': 'bg-amber-50 text-amber-700 ring-amber-600/20',
  Завършена: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  Отказана: 'bg-red-50 text-red-700 ring-red-600/20',
}

interface OrderStatusBadgeProps {
  status: OrderStatus
}

export function OrderStatusBadge({ status }: OrderStatusBadgeProps) {
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${statusStyles[status]}`}
    >
      {status}
    </span>
  )
}

interface OrderStatusSelectProps {
  status: OrderStatus
  onChange: (status: OrderStatus) => void
}

export function OrderStatusSelect({ status, onChange }: OrderStatusSelectProps) {
  return (
    <select
      value={status}
      onChange={(e) => onChange(e.target.value as OrderStatus)}
      className={`rounded-lg border-0 px-2.5 py-1.5 text-xs font-semibold ring-1 ring-inset focus:outline-none focus:ring-2 focus:ring-brand-500/30 ${statusStyles[status]}`}
      aria-label="Статус на поръчката"
    >
      {ORDER_STATUSES.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  )
}
