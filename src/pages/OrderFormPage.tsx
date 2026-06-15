import { useEffect, useMemo, useState, type ChangeEvent, type FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { CATEGORIES } from '../data/site'
import { PRODUCTS, getProductById } from '../data/products'
import type { OrderFormData } from '../types/order'
import { EMPTY_ORDER_FORM } from '../types/order'
import { normalizeOrderFormData } from '../utils/orderForm'
import {
  MAX_FILE_SIZE_BYTES,
  clearOrderDraft,
  loadOrderDraft,
  readFileAsDataUrl,
  saveOrderDraft,
  submitOrder,
} from '../utils/orderStorage'
import Container from '../components/ui/Container'
import Button from '../components/ui/Button'
import SectionHeading from '../components/ui/SectionHeading'
import { FormField, FormInput, FormSelect, FormTextarea } from '../components/ui/FormField'

function mergeInitialForm(searchParams: URLSearchParams): OrderFormData {
  const draft = loadOrderDraft()
  const fromUrl: Partial<OrderFormData> = {}

  for (const key of ['product', 'category', 'color', 'size', 'quantity'] as const) {
    const value = searchParams.get(key)
    if (value) fromUrl[key] = value
  }

  return normalizeOrderFormData({ ...draft, ...fromUrl })
}

export default function OrderFormPage() {
  const [searchParams] = useSearchParams()
  const [form, setForm] = useState<OrderFormData>(() => mergeInitialForm(searchParams))
  const [fileError, setFileError] = useState('')
  const [submitError, setSubmitError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [submittedOrderId, setSubmittedOrderId] = useState('')

  const selectedProduct = useMemo(
    () => (form.product ? getProductById(form.product) : undefined),
    [form.product],
  )

  useEffect(() => {
    saveOrderDraft(form)
  }, [form])

  useEffect(() => {
    if (!selectedProduct) return

    setForm((current) => {
      const next = { ...current }
      let changed = false

      if (selectedProduct.sizes.length && !selectedProduct.sizes.includes(current.size)) {
        next.size = selectedProduct.sizes[0] ?? ''
        changed = true
      }

      const colorNames = selectedProduct.colors.map((c) => c.name)
      if (colorNames.length && !colorNames.includes(current.color)) {
        next.color = colorNames[0] ?? ''
        changed = true
      }

      if (current.category !== selectedProduct.categoryId) {
        next.category = selectedProduct.categoryId
        changed = true
      }

      return changed ? next : current
    })
  }, [selectedProduct])

  const updateField = <K extends keyof OrderFormData>(key: K, value: OrderFormData[K]) => {
    setForm((current) => ({ ...current, [key]: value }))
  }

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    setFileError('')

    if (!file) {
      updateField('fileName', '')
      updateField('fileData', '')
      return
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      setFileError('Файлът е твърде голям. Максималният размер е 5 MB.')
      event.target.value = ''
      return
    }

    try {
      const dataUrl = await readFileAsDataUrl(file)
      setForm((current) => ({
        ...current,
        fileName: file.name,
        fileData: dataUrl,
      }))
    } catch {
      setFileError('Неуспешно зареждане на файла. Опитайте отново.')
    }
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    setSubmitError('')
    setIsSubmitting(true)

    try {
      if (!form.name.trim() || !form.phone.trim() || !form.email.trim()) {
        setSubmitError('Моля, попълнете задължителните полета: име, телефон и имейл.')
        return
      }

      if (!form.product) {
        setSubmitError('Моля, изберете продукт.')
        return
      }

      const order = submitOrder(form)
      setSubmittedOrderId(order.id)
      setIsSubmitted(true)
      setForm({ ...EMPTY_ORDER_FORM })
    } catch {
      setSubmitError('Възникна грешка при запазване на поръчката. Опитайте отново.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleClearDraft = () => {
    clearOrderDraft()
    setForm({ ...EMPTY_ORDER_FORM })
    setFileError('')
  }

  if (isSubmitted) {
    return (
      <Container className="py-20 lg:py-28">
        <div className="mx-auto max-w-lg rounded-3xl border border-brand-200 bg-brand-50 px-8 py-12 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-500 text-white">
            <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="mt-6 font-serif text-3xl text-ink-900">Поръчката е изпратена!</h1>
          <p className="mt-4 text-ink-600">
            Благодарим ви! Вашата поръчка е запазена успешно. Ще се свържем с вас скоро.
          </p>
          <p className="mt-2 text-sm text-ink-500">Номер на поръчка: {submittedOrderId.slice(0, 8)}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Button href="/">Към началото</Button>
            <Button
              variant="outline"
              onClick={() => {
                setIsSubmitted(false)
                setSubmittedOrderId('')
              }}
            >
              Нова поръчка
            </Button>
          </div>
        </div>
      </Container>
    )
  }

  return (
    <div className="py-12 lg:py-16">
      <Container>
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-ink-500">
            <li>
              <Link to="/" className="transition-colors hover:text-brand-600">
                Начало
              </Link>
            </li>
            <li aria-hidden="true" className="text-ink-300">
              /
            </li>
            <li className="font-medium text-ink-800">Поръчка</li>
          </ol>
        </nav>

        <SectionHeading
          eyebrow="Поръчка"
          title="Форма за поръчка"
          description="Попълнете формата по-долу и нашият екип ще подготви персонализирана оферта. Данните се запазват автоматично в браузъра ви."
        />

        <form
          onSubmit={handleSubmit}
          className="mt-12 overflow-hidden rounded-3xl border border-ink-200/80 bg-white shadow-xl shadow-ink-900/5"
        >
          <div className="grid lg:grid-cols-2">
            <div className="space-y-6 border-b border-ink-200 p-6 sm:p-8 lg:border-b-0 lg:border-r">
              <h2 className="text-lg font-semibold text-ink-900">Данни за контакт</h2>

              <FormField label="Име" htmlFor="name" required>
                <FormInput
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  placeholder="Вашето име"
                />
              </FormField>

              <FormField label="Телефон" htmlFor="phone" required>
                <FormInput
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  placeholder="+359 ..."
                />
              </FormField>

              <FormField label="Имейл" htmlFor="email" required>
                <FormInput
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  placeholder="you@company.bg"
                />
              </FormField>

              <FormField label="Фирма" htmlFor="company">
                <FormInput
                  id="company"
                  name="company"
                  type="text"
                  value={form.company}
                  onChange={(e) => updateField('company', e.target.value)}
                  placeholder="Име на фирмата"
                />
              </FormField>

              <FormField label="Град" htmlFor="city">
                <FormInput
                  id="city"
                  name="city"
                  type="text"
                  value={form.city}
                  onChange={(e) => updateField('city', e.target.value)}
                  placeholder="Вашият град"
                />
              </FormField>

              <FormField label="Адрес" htmlFor="address">
                <FormInput
                  id="address"
                  name="address"
                  type="text"
                  value={form.address}
                  onChange={(e) => updateField('address', e.target.value)}
                  placeholder="Улица, номер, пощенски код"
                />
              </FormField>
            </div>

            <div className="space-y-6 p-6 sm:p-8">
              <h2 className="text-lg font-semibold text-ink-900">Детайли за поръчката</h2>

              <FormField label="Продукт" htmlFor="product" required>
                <FormSelect
                  id="product"
                  name="product"
                  required
                  value={form.product}
                  onChange={(e) => updateField('product', e.target.value)}
                >
                  <option value="">Изберете продукт</option>
                  {PRODUCTS.map((product) => (
                    <option key={product.id} value={product.id}>
                      {product.title}
                    </option>
                  ))}
                </FormSelect>
              </FormField>

              <FormField label="Категория" htmlFor="category">
                <FormSelect
                  id="category"
                  name="category"
                  value={form.category}
                  onChange={(e) => updateField('category', e.target.value)}
                >
                  <option value="">Изберете категория</option>
                  {CATEGORIES.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.title}
                    </option>
                  ))}
                </FormSelect>
              </FormField>

              <FormField label="Количество" htmlFor="quantity" required>
                <FormInput
                  id="quantity"
                  name="quantity"
                  type="number"
                  min={1}
                  required
                  value={form.quantity}
                  onChange={(e) => updateField('quantity', e.target.value)}
                />
              </FormField>

              <FormField label="Размер" htmlFor="size">
                <FormSelect
                  id="size"
                  name="size"
                  value={form.size}
                  onChange={(e) => updateField('size', e.target.value)}
                  disabled={!selectedProduct}
                >
                  <option value="">Изберете размер</option>
                  {selectedProduct?.sizes.map((size) => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
                </FormSelect>
              </FormField>

              <FormField label="Цвят" htmlFor="color">
                <FormSelect
                  id="color"
                  name="color"
                  value={form.color}
                  onChange={(e) => updateField('color', e.target.value)}
                  disabled={!selectedProduct}
                >
                  <option value="">Изберете цвят</option>
                  {selectedProduct?.colors.map((color) => (
                    <option key={color.name} value={color.name}>
                      {color.name}
                    </option>
                  ))}
                </FormSelect>
              </FormField>

              <FormField
                label="Бележки / съобщение"
                htmlFor="notes"
                hint="Опишете какво ви трябва — дизайн, разположение, срокове или други изисквания."
              >
                <FormTextarea
                  id="notes"
                  name="notes"
                  rows={4}
                  value={form.notes}
                  onChange={(e) => updateField('notes', e.target.value)}
                  placeholder="Опишете вашите изисквания за печат, бродерия, материали..."
                />
              </FormField>

              <FormField
                label="Качване на файл"
                htmlFor="file"
                hint="Лого, макет или дизайн — PDF, PNG, JPG, SVG, AI, EPS (макс. 5 MB)"
              >
                <FormInput
                  id="file"
                  name="file"
                  type="file"
                  accept=".pdf,.png,.jpg,.jpeg,.svg,.ai,.eps"
                  onChange={handleFileChange}
                />
                {form.fileName && (
                  <p className="mt-2 text-sm text-ink-600">
                    Избран файл: <span className="font-medium">{form.fileName}</span>
                  </p>
                )}
                {fileError && <p className="mt-2 text-sm text-red-600">{fileError}</p>}
              </FormField>
            </div>
          </div>

          <div className="flex flex-col gap-4 border-t border-ink-200 bg-ink-50 px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <p className="text-sm text-ink-500">
              Данните се запазват автоматично в localStorage на вашия браузър.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button type="button" variant="ghost" onClick={handleClearDraft}>
                Изчисти формата
              </Button>
              <Button type="submit" size="lg" disabled={isSubmitting}>
                {isSubmitting ? 'Изпращане...' : 'Изпрати поръчка'}
              </Button>
            </div>
          </div>

          {submitError && (
            <p className="border-t border-ink-200 bg-red-50 px-8 py-4 text-sm text-red-700">
              {submitError}
            </p>
          )}
        </form>
      </Container>
    </div>
  )
}
