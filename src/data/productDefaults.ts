import type { PrintingMethod, ProductColor } from '../types'

export const STANDARD_COLORS: ProductColor[] = [
  { name: 'Бяло', hex: '#ffffff' },
  { name: 'Черно', hex: '#1e293b' },
  { name: 'Тъмно син', hex: '#1e3a5f' },
  { name: 'Сив', hex: '#94a3b8' },
  { name: 'Оранжев', hex: '#f97316' },
  { name: 'Червен', hex: '#dc2626' },
  { name: 'Тъмно зелен', hex: '#166534' },
]

export const MUG_COLORS: ProductColor[] = [
  { name: 'Бяло', hex: '#ffffff' },
  { name: 'Черно', hex: '#1e293b' },
  { name: 'Червен', hex: '#dc2626' },
  { name: 'Син', hex: '#2563eb' },
]

export const PEN_COLORS: ProductColor[] = [
  { name: 'Бял', hex: '#ffffff' },
  { name: 'Черен', hex: '#1e293b' },
  { name: 'Син', hex: '#2563eb' },
  { name: 'Червен', hex: '#dc2626' },
  { name: 'Сребърен', hex: '#cbd5e1' },
]

export const TEXTILE_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '2XL']
export const ONE_SIZE = ['Един размер']

export const TEXTILE_PRINTING: PrintingMethod[] = [
  {
    name: 'Ситопечат',
    description: 'Идеален за големи тиражи с наситени и устойчиви цветове.',
  },
  {
    name: 'DTG печат',
    description: 'Пълноцветен директен печат — отличен за малки серии и сложни дизайни.',
  },
  {
    name: 'Бродерия',
    description: 'Премиум завършек с релефна текстура — перфектен за лога.',
  },
  {
    name: 'Трансферен печат',
    description: 'Гъвкав метод за персонализации и имена върху текстил.',
  },
]

export const MUG_PRINTING: PrintingMethod[] = [
  {
    name: 'Сублимация',
    description: 'Пълноцветен печат, устойчив на миене в съдомиялна машина.',
  },
  {
    name: 'UV печат',
    description: 'Ярки цветове върху тъмни и нестандартни повърхности.',
  },
]

export const PEN_PRINTING: PrintingMethod[] = [
  {
    name: 'Тампон печат',
    description: 'Прецизен печат на малки повърхности с фирмено лого.',
  },
  {
    name: 'Лазерна гравировка',
    description: 'Елегантна и траен маркировка върху метални повърхности.',
  },
]

export const BAG_PRINTING: PrintingMethod[] = [
  {
    name: 'Ситопечат',
    description: 'Класически метод за текстилни и ламинирани чанти.',
  },
  {
    name: 'Flex печат',
    description: 'Гъвкав печат с отлична устойчивост при ежедневна употреба.',
  },
]

export const GIFT_PRINTING: PrintingMethod[] = [
  {
    name: 'Комбинирано брандиране',
    description: 'Комбинация от печат, гравировка и опаковка по ваш дизайн.',
  },
  {
    name: 'Лазерна гравировка',
    description: 'Премиум персонализация върху метал, дърво и кожа.',
  },
  {
    name: 'UV печат',
    description: 'Пълноцветен печат върху различни материали и повърхности.',
  },
]

interface CategoryDefaults {
  colors: ProductColor[]
  sizes: string[]
  printingMethods: PrintingMethod[]
}

const CATEGORY_DEFAULTS: Record<string, CategoryDefaults> = {
  'rabotno-obleklo': {
    colors: STANDARD_COLORS,
    sizes: TEXTILE_SIZES,
    printingMethods: TEXTILE_PRINTING.filter((m) => m.name !== 'DTG печат'),
  },
  teniski: {
    colors: STANDARD_COLORS,
    sizes: TEXTILE_SIZES,
    printingMethods: TEXTILE_PRINTING,
  },
  suitsurti: {
    colors: STANDARD_COLORS,
    sizes: TEXTILE_SIZES,
    printingMethods: TEXTILE_PRINTING,
  },
  yaketa: {
    colors: STANDARD_COLORS.slice(0, 5),
    sizes: TEXTILE_SIZES,
    printingMethods: TEXTILE_PRINTING.filter((m) => m.name !== 'DTG печат'),
  },
  chashi: {
    colors: MUG_COLORS,
    sizes: ONE_SIZE,
    printingMethods: MUG_PRINTING,
  },
  himikali: {
    colors: PEN_COLORS,
    sizes: ONE_SIZE,
    printingMethods: PEN_PRINTING,
  },
  'reklamni-chanti': {
    colors: STANDARD_COLORS.slice(0, 4),
    sizes: ONE_SIZE,
    printingMethods: BAG_PRINTING,
  },
  'firmeni-podaraci': {
    colors: STANDARD_COLORS.slice(0, 4),
    sizes: ONE_SIZE,
    printingMethods: GIFT_PRINTING,
  },
}

export function getCategoryDefaults(categoryId: string): CategoryDefaults {
  return (
    CATEGORY_DEFAULTS[categoryId] ?? {
      colors: STANDARD_COLORS,
      sizes: ONE_SIZE,
      printingMethods: GIFT_PRINTING,
    }
  )
}

export function buildLongDescription(title: string, description: string): string {
  return `${description} Продуктът се предлага с професионална консултация, подготовка на макет и контрол на качеството преди доставка. ${title} е подходящ за корпоративни екипи, събития, кампании и фирмени подаръци. Свържете се с нас за индивидуална оферта според тиража и избрания метод на брандиране.`
}

export function buildGallery(image: string): string[] {
  return [image, image, image]
}
