import type { MouseEvent, ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { getSectionIdFromHref, scrollToSection } from '../../utils/scrollToSection'

interface HomeNavLinkProps {
  href: string
  children: ReactNode
  onClick?: () => void
  className?: string
}

export default function HomeNavLink({
  href,
  children,
  onClick,
  className = '',
}: HomeNavLinkProps) {
  const location = useLocation()
  const navigate = useNavigate()
  const sectionId = getSectionIdFromHref(href)

  if (!sectionId) {
    return (
      <a href={href} className={className} onClick={onClick}>
        {children}
      </a>
    )
  }

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    onClick?.()

    if (location.pathname === '/') {
      scrollToSection(sectionId)
      window.history.replaceState(null, '', `#${sectionId}`)
      return
    }

    navigate({ pathname: '/', hash: `#${sectionId}` })
  }

  return (
    <a href={`/#${sectionId}`} onClick={handleClick} className={className}>
      {children}
    </a>
  )
}
