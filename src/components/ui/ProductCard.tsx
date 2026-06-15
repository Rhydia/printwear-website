import { Link } from 'react-router-dom'
import type { Product } from '../../types'
import { getProductPath } from '../../data/products'
import { formatPrice } from '../../utils/formatPrice'
import Button from './Button'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const productPath = getProductPath(product)

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-ink-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-brand-500/10">
      <Link to={productPath} className="relative aspect-square overflow-hidden bg-ink-50">
        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <Link to={productPath}>
          <h3 className="text-base font-semibold leading-snug text-ink-900 transition-colors hover:text-brand-600">
            {product.title}
          </h3>
        </Link>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-600">
          {product.description}
        </p>
        <p className="mt-4 text-lg font-bold text-brand-600">
          {formatPrice(product.startingPrice)}
        </p>
        <div className="mt-4 grid gap-2">
          <Button href={productPath} size="sm" className="w-full">
            Виж детайли
          </Button>
        </div>
      </div>
    </article>
  )
}
