import type { OrderStep } from '../../types'

interface OrderStepCardProps {
  step: OrderStep
  isLast?: boolean
}

export default function OrderStepCard({ step, isLast = false }: OrderStepCardProps) {
  return (
    <div className="relative flex flex-col items-center text-center lg:items-start lg:text-left">
      <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-brand-500 text-lg font-bold text-white shadow-lg shadow-brand-500/30">
        {step.step}
      </div>

      {!isLast && (
        <div
          className="absolute left-6 top-12 hidden h-px w-[calc(100%+1.5rem)] bg-gradient-to-r from-brand-300 to-brand-100 lg:block"
          aria-hidden="true"
        />
      )}

      <h3 className="mt-5 text-lg font-semibold text-ink-900">{step.title}</h3>
      <p className="mt-2 max-w-xs text-sm leading-relaxed text-ink-600">{step.description}</p>
    </div>
  )
}
