import { CATEGORIES } from '../../data/site'
import CategoryCard from '../ui/CategoryCard'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'

export default function CategoriesSection() {
  return (
    <section id="categories" className="py-20 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="Категории"
          title="Брандирани продукти за вашия бизнес"
          description="Изберете категория и открийте професионални решения за брандиране — от облекло и текстил до рекламни артикули и фирмени подаръци."
          align="center"
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </Container>
    </section>
  )
}
