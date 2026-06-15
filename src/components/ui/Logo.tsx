import { SITE_NAME } from '../../data/site'
import HomeNavLink from '../layout/HomeNavLink'

interface LogoProps {
  className?: string
  variant?: 'light' | 'dark'
  onClick?: () => void
}

export default function Logo({
  className = '',
  variant = 'dark',
  onClick,
}: LogoProps) {
  const printColor = variant === 'light' ? 'text-white' : 'text-ink-900'
  const wearColor = variant === 'light' ? 'text-brand-400' : 'text-brand-600'

  const [printPart, wearPart] =
    SITE_NAME.length > 5
      ? [SITE_NAME.slice(0, 5), SITE_NAME.slice(5)]
      : [SITE_NAME, '']

  return (
    <HomeNavLink
      href="#home"
      onClick={onClick}
      className={`inline-flex shrink-0 items-center ${className}`}
    >
      <span className="inline-flex items-baseline text-[1.625rem] font-extrabold leading-none tracking-[0.05em] sm:text-[2rem] lg:text-[2.375rem]">
        <span className={printColor}>{printPart}</span>
        {wearPart && <span className={wearColor}>{wearPart}</span>}
      </span>
    </HomeNavLink>
  )
}
