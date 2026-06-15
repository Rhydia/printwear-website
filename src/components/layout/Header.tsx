import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { CATEGORIES, HEADER_NAV_LINKS } from '../../data/site'
import Container from '../ui/Container'
import Logo from '../ui/Logo'
import HomeNavLink from './HomeNavLink'
const desktopNavClass =
  'relative px-1 text-[0.8125rem] font-medium tracking-wide text-ink-600 transition-colors duration-200 hover:text-ink-900 after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-brand-500 after:transition-all hover:after:w-full'

const mobileNavClass =
  'block rounded-xl px-4 py-3 text-[0.9375rem] font-medium tracking-wide text-ink-800 hover:bg-ink-50/80'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [categoriesOpen, setCategoriesOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        setCategoriesOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const closeMenu = () => {
    setMenuOpen(false)
    setCategoriesOpen(false)
  }

  const renderCategoriesDropdown = () => (
    <div className="overflow-hidden rounded-2xl border border-ink-200/80 bg-white p-2 shadow-xl shadow-ink-900/10">
      {CATEGORIES.map((category) => (
        <Link
          key={category.id}
          to={category.href}
          className="block rounded-xl px-4 py-3 transition-colors hover:bg-brand-50"
          onClick={() => setCategoriesOpen(false)}
        >
          <span className="block text-sm font-semibold text-ink-900">{category.title}</span>
          <span className="mt-0.5 block text-xs text-ink-500">{category.description}</span>
        </Link>
      ))}
    </div>
  )

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-ink-200/70 bg-white/90 shadow-[0_8px_30px_rgba(15,23,42,0.06)] backdrop-blur-xl'
            : 'border-b border-transparent bg-white/75 backdrop-blur-lg'
        }`}
      >
        <Container as="nav" aria-label="Основна навигация" className="flex h-16 items-center gap-6 lg:h-[4.5rem]">
          <Logo />

          <ul className="hidden flex-1 items-center justify-center gap-9 lg:flex">
            {HEADER_NAV_LINKS.map((link) => {
              if (link.href === '#categories') {
                return (
                  <li
                    key={link.href}
                    className="relative"
                    onMouseEnter={() => setCategoriesOpen(true)}
                    onMouseLeave={() => setCategoriesOpen(false)}
                  >
                    <div className="inline-flex items-center gap-1">
                      <HomeNavLink
                        href={link.href}
                        className={desktopNavClass}
                        onClick={() => setCategoriesOpen(false)}
                      >
                        {link.label}
                      </HomeNavLink>
                      <button
                        type="button"
                        className="inline-flex items-center text-ink-600 transition-colors hover:text-ink-900"
                        aria-expanded={categoriesOpen}
                        aria-label="Покажи категориите"
                        onClick={() => setCategoriesOpen((open) => !open)}
                      >
                        <svg
                          viewBox="0 0 20 20"
                          fill="currentColor"
                          className={`h-4 w-4 transition-transform ${categoriesOpen ? 'rotate-180' : ''}`}
                          aria-hidden="true"
                        >
                          <path
                            fillRule="evenodd"
                            d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </button>
                    </div>

                    {categoriesOpen && (
                      <div className="absolute left-1/2 top-full z-50 w-80 -translate-x-1/2 pt-3">
                        {renderCategoriesDropdown()}
                      </div>
                    )}
                  </li>
                )
              }

              return (
                <li key={link.href}>
                  <HomeNavLink href={link.href} className={desktopNavClass}>
                    {link.label}
                  </HomeNavLink>
                </li>
              )
            })}
          </ul>

          <button
            type="button"
            className="ml-auto inline-flex h-10 w-10 items-center justify-center rounded-xl border border-ink-200 text-ink-700 transition-colors hover:border-ink-300 hover:bg-ink-50 lg:ml-0 lg:hidden"            aria-label={menuOpen ? 'Затвори менюто' : 'Отвори менюто'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
              {menuOpen ? (
                <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </Container>
      </header>

      <div
        className={`fixed inset-0 z-40 bg-ink-950/50 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          menuOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!menuOpen}
        onClick={closeMenu}
      />

      <div
        className={`fixed inset-y-0 right-0 z-50 flex w-full max-w-sm flex-col bg-white shadow-2xl transition-transform duration-300 ease-out lg:hidden ${
          menuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Мобилно меню"
      >
        <div className="flex h-16 items-center justify-between border-b border-ink-200 px-5">
          <Logo onClick={closeMenu} />
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-ink-200 text-ink-700 hover:bg-ink-50"
            aria-label="Затвори менюто"
            onClick={closeMenu}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-5 py-6">
          <ul className="space-y-1">
            {HEADER_NAV_LINKS.map((link) => {
              if (link.href === '#categories') {
                return (
                  <li key={link.href}>
                    <HomeNavLink href={link.href} onClick={closeMenu} className={mobileNavClass}>
                      {link.label}
                    </HomeNavLink>

                    <button
                      type="button"
                      className="mt-1 flex w-full items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium text-ink-600 hover:bg-ink-50"
                      aria-expanded={categoriesOpen}
                      onClick={() => setCategoriesOpen((open) => !open)}
                    >
                      Разгледай по категория
                      <svg
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        className={`h-4 w-4 text-ink-400 transition-transform ${categoriesOpen ? 'rotate-180' : ''}`}
                      >
                        <path
                          fillRule="evenodd"
                          d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </button>

                    {categoriesOpen && (
                      <ul className="mb-2 ml-2 space-y-1 border-l-2 border-brand-200 pl-4">
                        {CATEGORIES.map((category) => (
                          <li key={category.id}>
                            <Link
                              to={category.href}
                              onClick={closeMenu}
                              className="block rounded-lg px-3 py-2.5 text-sm text-ink-600 hover:bg-brand-50 hover:text-brand-700"
                            >
                              {category.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                )
              }

              return (
                <li key={link.href}>
                  <HomeNavLink href={link.href} onClick={closeMenu} className={mobileNavClass}>
                    {link.label}
                  </HomeNavLink>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>    </>
  )
}
