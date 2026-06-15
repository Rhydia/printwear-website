import type { Testimonial } from '../../types'
import StarRating from './StarRating'

interface ReviewCardProps {
  testimonial: Testimonial
}

export default function ReviewCard({ testimonial }: ReviewCardProps) {
  return (
    <blockquote className="flex h-full flex-col rounded-2xl border border-ink-200/80 bg-white p-8 shadow-sm">
      <StarRating rating={testimonial.rating} className="mb-4" />
      <p className="flex-1 text-base leading-relaxed text-ink-700">
        &ldquo;{testimonial.quote}&rdquo;
      </p>
      <footer className="mt-6 flex items-center gap-4 border-t border-ink-100 pt-5">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-100 text-sm font-bold text-brand-700">
          {testimonial.author
            .split(' ')
            .map((n) => n[0])
            .join('')
            .slice(0, 2)}
        </div>
        <cite className="not-italic">
          <span className="block font-semibold text-ink-900">{testimonial.author}</span>
          <span className="text-sm text-ink-500">{testimonial.role}</span>
        </cite>
      </footer>
    </blockquote>
  )
}
