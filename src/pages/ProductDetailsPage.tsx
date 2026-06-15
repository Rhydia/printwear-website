import { Link, useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { CATEGORIES } from '../data/site'
import { getProductById } from '../data/products'
import ProductGallery from '../components/product/ProductGallery'
import Container from '../components/ui/Container'
import Button from '../components/ui/Button'
import { formatPrice } from '../utils/formatPrice'

export default function ProductDetailsPage() {
  const { categoryId, productId } = useParams<{ categoryId: string; productId: string }>()
  const product = productId ? getProductById(productId) : undefined
  const category = CATEGORIES.find((item) => item.id === categoryId)

  const [selectedColor, setSelectedColor] = useState('')
  const [selectedSize, setSelectedSize] = useState('')

  useEffect(() => {
    if (product) {
      setSelectedColor(product.colors[0]?.name ?? '')
      setSelectedSize(product.sizes[0] ?? '')
    }
  }, [product])

  if (!product || !category || product.categoryId !== categoryId) {
    return (
      <Container className="py-24 text-center">
        <h1 className="font-serif text-3xl text-ink-900">Продуктът не е намерен</h1>
        <p className="mt-4 text-ink-600">
          Избраният продукт не съществува или е премахнат.
        </p>
        <Button href="/" className="mt-8">
          Към началото
        </Button>
      </Container>
    )
  }

  const orderParams = new URLSearchParams({
    product: product.id,
    category: product.categoryId,
    color: selectedColor,
    size: selectedSize,
  })
  const orderHref = `/porachka?${orderParams.toString()}`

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
            <li>
              <Link to="/#categories" className="transition-colors hover:text-brand-600">
                Категории
              </Link>
            </li>
            <li aria-hidden="true" className="text-ink-300">
              /
            </li>
            <li>
              <Link
                to={`/kategorii/${category.id}`}
                className="transition-colors hover:text-brand-600"
              >
                {category.title}
              </Link>
            </li>
            <li aria-hidden="true" className="text-ink-300">
              /
            </li>
            <li className="font-medium text-ink-800">{product.title}</li>
          </ol>
        </nav>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <ProductGallery images={product.gallery} title={product.title} />

          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-600">
              {category.title}
            </p>
            <h1 className="mt-2 font-serif text-3xl text-ink-900 sm:text-4xl">
              {product.title}
            </h1>
            <p className="mt-4 text-2xl font-bold text-brand-600">
              {formatPrice(product.startingPrice)}
            </p>
            <p className="mt-6 text-base leading-relaxed text-ink-600">
              {product.longDescription}
            </p>

            <div className="mt-8 space-y-8 border-t border-ink-200 pt-8">
              <div>
                <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-900">
                  Налични цветове
                </h2>
                <div className="mt-4 flex flex-wrap gap-3">
                  {product.colors.map((color) => (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => setSelectedColor(color.name)}
                      className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all ${
                        selectedColor === color.name
                          ? 'border-brand-500 bg-brand-50 text-brand-700 ring-2 ring-brand-500/20'
                          : 'border-ink-200 bg-white text-ink-700 hover:border-ink-300'
                      }`}
                      aria-pressed={selectedColor === color.name}
                    >
                      <span
                        className="h-5 w-5 rounded-full border border-ink-200 shadow-inner"
                        style={{ backgroundColor: color.hex }}
                      />
                      {color.name}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-900">
                  Налични размери
                </h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[3rem] rounded-xl border px-4 py-2.5 text-sm font-semibold transition-all ${
                        selectedSize === size
                          ? 'border-ink-900 bg-ink-900 text-white'
                          : 'border-ink-200 bg-white text-ink-700 hover:border-ink-400'
                      }`}
                      aria-pressed={selectedSize === size}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Button href={orderHref} size="lg" className="flex-1 sm:flex-none">
                Поръчай
              </Button>
              <Button
                href={`/kategorii/${category.id}`}
                variant="outline"
                size="lg"
                className="flex-1 sm:flex-none"
              >
                Назад към категорията
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </div>
  )
}
