import { Link } from 'react-router-dom'
import { CATEGORIES, CONTACT, FOOTER_NAV_LINKS, ORDER_CTA, SITE_NAME, SITE_TAGLINE } from '../../data/site'
import { isHomeSectionHref } from '../../utils/scrollToSection'
import Button from '../ui/Button'
import Container from '../ui/Container'
import Logo from '../ui/Logo'
import HomeNavLink from './HomeNavLink'
export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-ink-800 bg-ink-950 text-ink-300">
      <Container className="py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Logo variant="light" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink-400">
              {SITE_TAGLINE}. Създаваме висококачествени печатни материали с фокус върху
              прецизност, срокове и персонално обслужване.
            </p>
            <Button
              href={ORDER_CTA.href}
              size="sm"
              className="mt-6"
            >
              {ORDER_CTA.label}
            </Button>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-2">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
                Навигация
              </h3>
              <ul className="mt-4 space-y-3">
                {FOOTER_NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    {isHomeSectionHref(link.href) ? (
                      <HomeNavLink
                        href={link.href}
                        className="text-sm text-ink-400 transition-colors hover:text-brand-400"
                      >
                        {link.label}
                      </HomeNavLink>
                    ) : (
                      <Link
                        to={link.href}
                        className="text-sm text-ink-400 transition-colors hover:text-brand-400"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
                Категории
              </h3>
              <ul className="mt-4 space-y-3">
                {CATEGORIES.map((category) => (
                  <li key={category.id}>
                    <a
                      href={category.href}
                      className="text-sm text-ink-400 transition-colors hover:text-brand-400"
                    >
                      {category.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Контакти
            </h3>
            <ul className="mt-4 space-y-4 text-sm">
              <li>
                <span className="mb-1 block text-xs font-medium uppercase tracking-wider text-ink-500">
                  Телефон
                </span>
                <a
                  href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}
                  className="text-ink-300 transition-colors hover:text-brand-400"
                >
                  {CONTACT.phone}
                </a>
              </li>
              <li>
                <span className="mb-1 block text-xs font-medium uppercase tracking-wider text-ink-500">
                  Имейл
                </span>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="text-ink-300 transition-colors hover:text-brand-400"
                >
                  {CONTACT.email}
                </a>
              </li>
              <li>
                <span className="mb-1 block text-xs font-medium uppercase tracking-wider text-ink-500">
                  Работно време
                </span>
                <span className="text-ink-400">{CONTACT.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-ink-800 pt-8 sm:flex-row">
          <p className="text-sm text-ink-500">
            &copy; {currentYear} {SITE_NAME}. Всички права запазени.
          </p>
          <div className="flex gap-6 text-sm text-ink-500">
            <a href="#" className="transition-colors hover:text-brand-400">
              Поверителност
            </a>
            <a href="#" className="transition-colors hover:text-brand-400">
              Условия
            </a>
          </div>
        </div>
      </Container>
    </footer>
  )
}
