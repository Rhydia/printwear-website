import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { scrollToSection } from '../utils/scrollToSection'

export function useScrollToHash(): void {
  const location = useLocation()

  useEffect(() => {
    if (location.pathname !== '/' || !location.hash) return

    const sectionId = location.hash.replace('#', '')
    const timeout = window.setTimeout(() => {
      scrollToSection(sectionId)
    }, 50)

    return () => window.clearTimeout(timeout)
  }, [location.pathname, location.hash])
}
