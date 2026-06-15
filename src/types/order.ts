export type OrderStatus = 'Нова' | 'В обработка' | 'Завършена' | 'Отказана'

export interface OrderFormData {
  name: string
  phone: string
  email: string
  company: string
  city: string
  address: string
  product: string
  category: string
  quantity: string
  size: string
  color: string
  notes: string
  fileName: string
  fileData: string
}

export interface StoredOrder extends OrderFormData {
  id: string
  submittedAt: string
  status: OrderStatus
  /** Legacy field from older orders — ignored in UI */
  printType?: string
}

export const ORDER_STATUSES: OrderStatus[] = ['Нова', 'В обработка', 'Завършена', 'Отказана']

export const EMPTY_ORDER_FORM: OrderFormData = {
  name: '',
  phone: '',
  email: '',
  company: '',
  city: '',
  address: '',
  product: '',
  category: '',
  quantity: '1',
  size: '',
  color: '',
  notes: '',
  fileName: '',
  fileData: '',
}
