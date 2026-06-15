import { CATEGORIES } from '../../data/site'
import { getProductById } from '../../data/products'
import type { StoredOrder } from '../../types/order'
import { formatOrderDate, formatOrderNumber } from '../../utils/orderStorage'

interface OrderDetailsModalProps {
  order: StoredOrder
  onClose: () => void
}

function DetailItem({ label, value }: { label: string; value: string }) {
  if (!value.trim()) return null

  return (
    <div>
      <dt className="text-xs font-semibold uppercase tracking-wider text-ink-500">{label}</dt>
      <dd className="mt-1 text-sm text-ink-900">{value}</dd>
    </div>
  )
}

function getCategoryTitle(categoryId: string, productId: string): string {
  const resolvedCategoryId =
    categoryId || getProductById(productId)?.categoryId || ''
  return CATEGORIES.find((category) => category.id === resolvedCategoryId)?.title ?? resolvedCategoryId
}

function getProductTitle(productId: string): string {
  return getProductById(productId)?.title ?? productId
}

function isImageFile(fileName: string, fileData: string): boolean {
  if (fileData.startsWith('data:image/')) return true
  return /\.(png|jpe?g|gif|webp|svg)$/i.test(fileName)
}

export default function OrderDetailsModal({ order, onClose }: OrderDetailsModalProps) {
  const showImagePreview = order.fileData && isImageFile(order.fileName, order.fileData)

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink-950/50 p-4 backdrop-blur-sm sm:items-center"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-details-title"
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-ink-200 bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between border-b border-ink-200 px-6 py-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">
              Детайли на поръчка
            </p>
            <h2 id="order-details-title" className="mt-1 font-serif text-2xl text-ink-900">
              {formatOrderNumber(order.id)}
            </h2>
            <p className="mt-1 text-sm text-ink-500">{formatOrderDate(order.submittedAt)}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-ink-200 text-ink-600 transition-colors hover:bg-ink-50"
            aria-label="Затвори"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="space-y-8 px-6 py-6">
          <section>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-ink-900">
              Клиент
            </h3>
            <dl className="mt-4 grid gap-4 sm:grid-cols-2">
              <DetailItem label="Име" value={order.name} />
              <DetailItem label="Телефон" value={order.phone} />
              <DetailItem label="Имейл" value={order.email} />
              <DetailItem label="Фирма" value={order.company} />
              <DetailItem label="Град" value={order.city} />
              <DetailItem label="Адрес" value={order.address} />
            </dl>
          </section>

          <section>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-ink-900">
              Поръчка
            </h3>
            <dl className="mt-4 grid gap-4 sm:grid-cols-2">
              <DetailItem label="Продукт" value={getProductTitle(order.product)} />
              <DetailItem label="Категория" value={getCategoryTitle(order.category, order.product)} />
              <DetailItem label="Количество" value={order.quantity} />
              <DetailItem label="Размер" value={order.size} />
              <DetailItem label="Цвят" value={order.color} />
            </dl>
          </section>

          {order.notes.trim() && (
            <section>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-ink-900">
                Бележки
              </h3>
              <p className="mt-3 whitespace-pre-wrap rounded-2xl bg-ink-50 px-4 py-3 text-sm leading-relaxed text-ink-700">
                {order.notes}
              </p>
            </section>
          )}

          {order.fileName && (
            <section>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-ink-900">
                Качен файл
              </h3>
              <p className="mt-3 text-sm font-medium text-ink-800">{order.fileName}</p>
              {showImagePreview ? (
                <img
                  src={order.fileData}
                  alt={order.fileName}
                  className="mt-4 max-h-64 w-full rounded-2xl border border-ink-200 object-contain bg-ink-50"
                />
              ) : (
                <p className="mt-2 text-sm text-ink-500">
                  Преглед не е наличен за този тип файл.
                </p>
              )}
            </section>
          )}
        </div>
      </div>
    </div>
  )
}
