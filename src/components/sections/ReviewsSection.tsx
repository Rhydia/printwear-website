import { TESTIMONIALS } from '../../data/site'
import Container from '../ui/Container'
import ReviewCard from '../ui/ReviewCard'
import SectionHeading from '../ui/SectionHeading'
import StarRating from '../ui/StarRating'

export default function ReviewsSection() {
  const averageRating = 5

  return (
    <section id="reviews" className="bg-ink-50 py-20 lg:py-28">
      <Container>
        <div className="flex flex-col items-center gap-4 text-center">
          <SectionHeading
            eyebrow="Отзиви"
            title="Какво казват нашите клиенти"
            description="Доверието на стотици доволни клиенти е най-добрата ни препоръка."
            align="center"
          />
          <div className="flex items-center gap-3 rounded-full border border-ink-200 bg-white px-5 py-2 shadow-sm">
            <StarRating rating={averageRating} />
            <span className="text-sm font-semibold text-ink-700">
              {averageRating}.0 · 200+ отзива
            </span>
          </div>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((testimonial) => (
            <ReviewCard key={testimonial.author} testimonial={testimonial} />
          ))}
        </div>
      </Container>
    </section>
  )
}
