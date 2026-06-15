import type { BenefitItem } from '../../types'
import BenefitIcon from './BenefitIcon'

interface BenefitCardProps {
  benefit: BenefitItem
}

export default function BenefitCard({ benefit }: BenefitCardProps) {
  return (
    <article className="rounded-2xl border border-ink-200/80 bg-white p-6 shadow-sm">
      <div className="mb-4 inline-flex rounded-xl bg-ink-900 p-3 text-brand-400">
        <BenefitIcon name={benefit.icon} />
      </div>
      <h3 className="text-lg font-semibold text-ink-900">{benefit.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-600">{benefit.description}</p>
    </article>
  )
}
