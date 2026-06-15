import type { CategoryItem } from '../../types'
import Button from './Button'

interface CategoryCardProps {
  category: CategoryItem
}

export default function CategoryCard({ category }: CategoryCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-ink-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-brand-500/10">
      <div className="relative aspect-[4/3] overflow-hidden bg-ink-100">
        <img
          src={category.image}
          alt={category.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-900/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-semibold text-ink-900">{category.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-600">
          {category.description}
        </p>
        <Button
          href={category.href}
          variant="outline"
          size="sm"
          className="mt-5 w-full sm:w-auto"
        >
          {category.buttonLabel}
        </Button>
      </div>
    </article>
  )
}
