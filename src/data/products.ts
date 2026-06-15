import type { Product, ProductBase } from '../types'
import {
  buildGallery,
  buildLongDescription,
  getCategoryDefaults,
} from './productDefaults'

const PRODUCT_BASES: ProductBase[] = [
  {
    id: 'rabotna-blaza',
    categoryId: 'rabotno-obleklo',
    title: 'Работна блуза',
    description: 'Издръжлива полиестерна блуза с рефлективни елементи и брандиране.',
    image: '/categories/rabotno-obleklo.svg',
    startingPrice: 34.9,
  },
  {
    id: 'zastiten-kombinezon',
    categoryId: 'rabotno-obleklo',
    title: 'Защитен комбинезон',
    description: 'Комбинезон за производствена среда с възможност за лого и име.',
    image: '/categories/rabotno-obleklo.svg',
    startingPrice: 59.9,
  },
  {
    id: 'firmena-riza',
    categoryId: 'rabotno-obleklo',
    title: 'Фирмена риза',
    description: 'Елегантна работна риза с бродирано или печатно лого.',
    image: '/categories/rabotno-obleklo.svg',
    startingPrice: 42.0,
  },
  {
    id: 'teniska-klasicheska',
    categoryId: 'teniski',
    title: 'Класическа памучна тениска',
    description: '100% памук, кройка unisex — идеална за екипи и събития.',
    image: '/categories/teniski.svg',
    startingPrice: 14.9,
  },
  {
    id: 'teniska-premium',
    categoryId: 'teniski',
    title: 'Premium тениска 180gsm',
    description: 'Плътна памучна тениска с наситен печат и дълготрайни цветове.',
    image: '/categories/teniski.svg',
    startingPrice: 19.9,
  },
  {
    id: 'teniska-organic',
    categoryId: 'teniski',
    title: 'Organic cotton тениска',
    description: 'Еко сертифициран памук с мека текстура и устойчив печат.',
    image: '/categories/teniski.svg',
    startingPrice: 24.9,
  },
  {
    id: 'suitsurt-klasicheski',
    categoryId: 'suitsurti',
    title: 'Класически суитшърт',
    description: 'Уютен памучен суитшърт с брандиране на гърди или гръб.',
    image: '/categories/suitsurti.svg',
    startingPrice: 32.9,
  },
  {
    id: 'suitsurt-s-kachulka',
    categoryId: 'suitsurti',
    title: 'Суитшърт с качулка',
    description: 'Висококачествен hoodie с двустранен печат и кенгуру джоб.',
    image: '/categories/suitsurti.svg',
    startingPrice: 39.9,
  },
  {
    id: 'suitsurt-zip',
    categoryId: 'suitsurti',
    title: 'Суитшърт с цип',
    description: 'Практичен zip-up модел за екипи и корпоративни събития.',
    image: '/categories/suitsurti.svg',
    startingPrice: 44.9,
  },
  {
    id: 'yake-softshell',
    categoryId: 'yaketa',
    title: 'Softshell яке',
    description: 'Водоустойчиво яке с фирмено брандиране — перфектно за екипи на открито.',
    image: '/categories/yaketa.svg',
    startingPrice: 69.9,
  },
  {
    id: 'yake-puhovo',
    categoryId: 'yaketa',
    title: 'Пухено яке',
    description: 'Леко и топло яке с дискретен бродиран или печатен лого.',
    image: '/categories/yaketa.svg',
    startingPrice: 79.9,
  },
  {
    id: 'elek-zhilet',
    categoryId: 'yaketa',
    title: 'Елек / жилетка',
    description: 'Универсален елек за офис и производство с персонализация.',
    image: '/categories/yaketa.svg',
    startingPrice: 49.9,
  },
  {
    id: 'chasha-keramichna',
    categoryId: 'chashi',
    title: 'Керамична чаша 330ml',
    description: 'Класическа бяла чаша с пълноцветен сублимационен печат.',
    image: '/categories/chashi.svg',
    startingPrice: 8.9,
  },
  {
    id: 'chasha-termo',
    categoryId: 'chashi',
    title: 'Термо чаша 400ml',
    description: 'Неръждаема термо чаша с гравировка или UV печат.',
    image: '/categories/chashi.svg',
    startingPrice: 18.9,
  },
  {
    id: 'chasha-magic',
    categoryId: 'chashi',
    title: 'Magic чаша',
    description: 'Чаша с термо-ефект — дизайнът се появява при гореща напитка.',
    image: '/categories/chashi.svg',
    startingPrice: 12.9,
  },
  {
    id: 'himikal-plastmasov',
    categoryId: 'himikali',
    title: 'Пластмасов химикал',
    description: 'Класически рекламен химикал с печат на корпуса.',
    image: '/categories/himikali.svg',
    startingPrice: 1.2,
  },
  {
    id: 'himikal-metalen',
    categoryId: 'himikali',
    title: 'Метален химикал',
    description: 'Premium метален химикал с лазерна гравировка на лого.',
    image: '/categories/himikali.svg',
    startingPrice: 3.9,
  },
  {
    id: 'komplekt-himikali',
    categoryId: 'himikali',
    title: 'Комплект химикал + молив',
    description: 'Комплект в подаръчна опаковка с фирмено брандиране.',
    image: '/categories/himikali.svg',
    startingPrice: 5.5,
  },
  {
    id: 'chanta-textilna',
    categoryId: 'reklamni-chanti',
    title: 'Текстилна чанта',
    description: 'Памучна tote bag с двустранен ситопечат — еко и практична.',
    image: '/categories/reklamni-chanti.svg',
    startingPrice: 6.9,
  },
  {
    id: 'chanta-laminirana',
    categoryId: 'reklamni-chanti',
    title: 'Ламинирана чанта',
    description: 'Издръжлива ламинирана чанта за търговски обекти и събития.',
    image: '/categories/reklamni-chanti.svg',
    startingPrice: 2.5,
  },
  {
    id: 'chanta-hartiena',
    categoryId: 'reklamni-chanti',
    title: 'Хартиена чанта',
    description: 'Premium хартиена чанта с печат и опции за ламинация.',
    image: '/categories/reklamni-chanti.svg',
    startingPrice: 1.8,
  },
  {
    id: 'podaruk-komplekt',
    categoryId: 'firmeni-podaraci',
    title: 'Welcome комплект',
    description: 'Комплект чаша, химикал и бележник в брандирана кутия.',
    image: '/categories/firmeni-podaraci.svg',
    startingPrice: 24.9,
  },
  {
    id: 'podaruk-tech',
    categoryId: 'firmeni-podaraci',
    title: 'Tech подарък',
    description: 'USB flash drive или power bank с лазерно гравирано лого.',
    image: '/categories/firmeni-podaraci.svg',
    startingPrice: 19.9,
  },
  {
    id: 'podaruk-kutiya',
    categoryId: 'firmeni-podaraci',
    title: 'Подаръчна кутия',
    description: 'Луксозна опаковка с персонализиран дизайн и съдържание по избор.',
    image: '/categories/firmeni-podaraci.svg',
    startingPrice: 34.9,
  },
]

function enrichProduct(base: ProductBase): Product {
  const defaults = getCategoryDefaults(base.categoryId)

  return {
    id: base.id,
    categoryId: base.categoryId,
    title: base.title,
    description: base.description,
    longDescription:
      base.longDescription ?? buildLongDescription(base.title, base.description),
    image: base.image,
    gallery: base.gallery ?? buildGallery(base.image),
    startingPrice: base.startingPrice,
    colors: base.colors ?? defaults.colors,
    sizes: base.sizes ?? defaults.sizes,
    printingMethods: base.printingMethods ?? defaults.printingMethods,
  }
}

export const PRODUCTS: Product[] = PRODUCT_BASES.map(enrichProduct)

export function getProductsByCategory(categoryId: string): Product[] {
  return PRODUCTS.filter((product) => product.categoryId === categoryId)
}

export function getProductById(productId: string): Product | undefined {
  return PRODUCTS.find((product) => product.id === productId)
}

export function getProductPath(product: Product): string {
  return `/kategorii/${product.categoryId}/${product.id}`
}
