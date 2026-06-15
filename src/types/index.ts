export interface NavLink {
  label: string
  href: string
}

export interface CategoryItem {
  id: string
  title: string
  description: string
  image: string
  href: string
  buttonLabel: string
}

export interface ProductColor {
  name: string
  hex: string
}

export interface PrintingMethod {
  name: string
  description: string
}

export interface Product {
  id: string
  categoryId: string
  title: string
  description: string
  longDescription: string
  image: string
  gallery: string[]
  startingPrice: number
  colors: ProductColor[]
  sizes: string[]
  printingMethods: PrintingMethod[]
}

export interface BenefitItem {
  title: string
  description: string
  icon: string
}

export interface OrderStep {
  step: number
  title: string
  description: string
}

export interface Testimonial {
  quote: string
  author: string
  role: string
  rating: number
}

export interface ContactInfo {
  phone: string
  email: string
  hours: string
}

export interface StatItem {
  value: string
  label: string
}

export interface ProductBase {
  id: string
  categoryId: string
  title: string
  description: string
  image: string
  startingPrice: number
  longDescription?: string
  gallery?: string[]
  colors?: ProductColor[]
  sizes?: string[]
  printingMethods?: PrintingMethod[]
}
