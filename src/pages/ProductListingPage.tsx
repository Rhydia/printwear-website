import { Link, useParams } from 'react-router-dom'
import { CATEGORIES } from '../data/site'
import { getProductsByCategory } from '../data/products'
import Container from '../components/ui/Container'
import ProductCard from '../components/ui/ProductCard'
import SectionHeading from '../components/ui/SectionHeading'
import Button from '../components/ui/Button'

export default function ProductListingPage() {
  const { categoryId } = useParams<{ categoryId: string }>()
  const category = CATEGORIES.find((item) => item.id === categoryId)
  const products = categoryId ? getProductsByCategory(categoryId) : []

  if (!category) {
    return (
      <Container className="py-24 text-center">
        <h1 className="font-serif text-3xl text-ink-900">Категорията не е намерена</h1>
        <p className="mt-4 text-ink-600">
          Избраната категория не съществува или е премахната.
        </p>
        <Button href="/" className="mt-8">
          Към началото
        </Button>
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
            <li>
              <Link to="/#categories" className="transition-colors hover:text-brand-600">
                Категории
              </Link>
            </li>
            <li aria-hidden="true" className="text-ink-300">
              /
            </li>
            <li className="font-medium text-ink-800">{category.title}</li>
          </ol>
        </nav>

        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Продукти"
            title={category.title}
            description={category.description}
          />
          <p className="shrink-0 text-sm font-medium text-ink-500">
            {products.length} {products.length === 1 ? 'продукт' : 'продукта'}
          </p>
        </div>

        {products.length > 0 ? (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="mt-12 rounded-2xl border border-dashed border-ink-200 bg-ink-50 px-8 py-16 text-center">
            <p className="text-lg font-medium text-ink-700">
              В момента няма продукти в тази категория.
            </p>
            <p className="mt-2 text-sm text-ink-500">
              Свържете се с нас за индивидуална оферта.
            </p>
            <Button href="/#contact" className="mt-6">
              Свържете се с нас
            </Button>
          </div>
        )}
      </Container>
    </div>
  )
}
