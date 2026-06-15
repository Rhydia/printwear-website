export function scrollToSection(sectionId: string, behavior: ScrollBehavior = 'smooth'): void {
  const element = document.getElementById(sectionId)
  if (!element) return

  element.scrollIntoView({ behavior, block: 'start' })
}

export function getSectionIdFromHref(href: string): string | null {
  if (!href.startsWith('#')) return null
  return href.slice(1)
}

export function isHomeSectionHref(href: string): boolean {
  return href.startsWith('#') && href.length > 1
}
