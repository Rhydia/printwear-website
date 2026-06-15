import ServiceIcon from './ServiceIcon'

interface BenefitIconProps {
  name: string
  className?: string
}

const paths: Record<string, string> = {
  quality:
    'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z',
  speed: 'M13 2L3 14h9l-1 8 10-12h-9l1-8z',
  support:
    'M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z',
  price:
    'M12 1v22M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6',
  eco:
    'M12 22c-4-3-8-7-8-12a8 8 0 0116 0c0 5-4 9-8 12z',
  delivery:
    'M1 3h15v13H1zM16 8h4l3 3v5h-7V8zM5.5 21a2 2 0 100-4 2 2 0 000 4zm11 0a2 2 0 100-4 2 2 0 000 4z',
}

export default function BenefitIcon({ name, className = 'h-6 w-6' }: BenefitIconProps) {
  const d = paths[name] ?? paths.quality
  const isFill = name === 'quality'

  return (
    <svg
      viewBox="0 0 24 24"
      fill={isFill ? 'currentColor' : 'none'}
      stroke={isFill ? 'none' : 'currentColor'}
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  )
}
