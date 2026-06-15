import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import OrderDetailsModal from '../components/admin/OrderDetailsModal'
import { OrderStatusSelect } from '../components/admin/OrderStatusBadge'
import Container from '../components/ui/Container'
import SectionHeading from '../components/ui/SectionHeading'
import { getProductById } from '../data/products'
import type { OrderStatus, StoredOrder } from '../types/order'
import {
  formatOrderDate,
  formatOrderNumber,
  getSubmittedOrders,
  updateOrderStatus,
} from '../utils/orderStorage'

function getCustomerName(order: StoredOrder): string {
  if (order.company.trim()) {
    return `${order.name} (${order.company})`
  }
  return order.name
}

function getProductTitle(productId: string): string {
  const product = getProductById(productId)
  return product?.title ?? productId
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<StoredOrder[]>([])
  const [selectedOrder, setSelectedOrder] = useState<StoredOrder | null>(null)

  const loadOrders = useCallback(() => {
    setOrders(getSubmittedOrders())
  }, [])

  useEffect(() => {
    loadOrders()
    window.addEventListener('storage', loadOrders)
    window.addEventListener('focus', loadOrders)
    return () => {
      window.removeEventListener('storage', loadOrders)
      window.removeEventListener('focus', loadOrders)
    }
  }, [loadOrders])

  const handleStatusChange = (orderId: string, status: OrderStatus) => {
    updateOrderStatus(orderId, status)
    loadOrders()
    setSelectedOrder((current) =>
      current?.id === orderId ? { ...current, status } : current,
    )
  }

  return (
    <div className="py-12 lg:py-16">
      <Container>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Администрация"
            title="Поръчки"
            description="Преглед на всички подадени поръчки от localStorage."
          />
          <p className="shrink-0 text-sm font-medium text-ink-500">
            {orders.length} {orders.length === 1 ? 'поръчка' : 'поръчки'}
          </p>
        </div>

        {orders.length > 0 ? (
          <div className="mt-10 overflow-hidden rounded-2xl border border-ink-200/80 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[880px] text-left text-sm">
                <thead>
                  <tr className="border-b border-ink-200 bg-ink-50">
                    <th className="px-6 py-4 font-semibold text-ink-900">№ Поръчка</th>
                    <th className="px-6 py-4 font-semibold text-ink-900">Клиент</th>
                    <th className="px-6 py-4 font-semibold text-ink-900">Продукт</th>
                    <th className="px-6 py-4 font-semibold text-ink-900">Количество</th>
                    <th className="px-6 py-4 font-semibold text-ink-900">Статус</th>
                    <th className="px-6 py-4 font-semibold text-ink-900">Дата</th>
                    <th className="px-6 py-4 font-semibold text-ink-900">Детайли</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink-100">
                  {orders.map((order) => (
                    <tr key={order.id} className="transition-colors hover:bg-ink-50/50">
                      <td className="px-6 py-4 font-mono text-xs font-semibold text-ink-800">
                        {formatOrderNumber(order.id)}
                      </td>
                      <td className="px-6 py-4">
                        <div className="font-medium text-ink-900">{getCustomerName(order)}</div>
                        <div className="mt-0.5 text-xs text-ink-500">{order.email}</div>
                      </td>
                      <td className="px-6 py-4 text-ink-700">
                        {getProductTitle(order.product)}
                      </td>
                      <td className="px-6 py-4 font-medium text-ink-800">{order.quantity}</td>
                      <td className="px-6 py-4">
                        <OrderStatusSelect
                          status={order.status}
                          onChange={(status) => handleStatusChange(order.id, status)}
                        />
                      </td>
                      <td className="whitespace-nowrap px-6 py-4 text-ink-600">
                        {formatOrderDate(order.submittedAt)}
                      </td>
                      <td className="px-6 py-4">
                        <button
                          type="button"
                          onClick={() => setSelectedOrder(order)}
                          className="rounded-lg border border-ink-200 px-3 py-1.5 text-sm font-semibold text-ink-700 transition-colors hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
                        >
                          Детайли
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="mt-10 rounded-2xl border border-dashed border-ink-200 bg-ink-50 px-8 py-16 text-center">
            <p className="text-lg font-medium text-ink-700">Няма подадени поръчки</p>
            <p className="mt-2 text-sm text-ink-500">
              Поръчките от формата за поръчка ще се появят тук автоматично.
            </p>
            <Link
              to="/porachka"
              className="mt-6 inline-flex items-center text-sm font-semibold text-brand-600 hover:text-brand-700"
            >
              Към формата за поръчка →
            </Link>
          </div>
        )}
      </Container>

      {selectedOrder && (
        <OrderDetailsModal order={selectedOrder} onClose={() => setSelectedOrder(null)} />
      )}
    </div>
  )
}
