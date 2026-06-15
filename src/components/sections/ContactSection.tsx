import { CATEGORIES, CONTACT, ORDER_CTA, SITE_NAME, SITE_TAGLINE } from '../../data/site'
import Button from '../ui/Button'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="Контакти"
          title="Свържете се с нас"
          description="Имате проект или нужда от оферта? Попълнете формата и нашият екип ще се свърже с вас в рамките на един работен ден."
          align="center"
        />

        <div className="mt-14 overflow-hidden rounded-3xl border border-ink-200/80 bg-white shadow-xl shadow-ink-900/5">
          <div className="grid lg:grid-cols-5">
            <div className="bg-ink-950 p-8 sm:p-10 lg:col-span-2 lg:p-12">
              <h3 className="font-serif text-2xl text-white">{SITE_NAME}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-400">
                {SITE_TAGLINE}. Свържете се с нас онлайн — ще намерим най-доброто решение за
                вашия проект.
              </p>

              <ul className="mt-8 space-y-5">
                <li>
                  <p className="text-xs font-semibold uppercase tracking-wider text-ink-500">
                    Телефон
                  </p>
                  <a
                    href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}
                    className="mt-1 block text-lg font-medium text-white hover:text-brand-400"
                  >
                    {CONTACT.phone}
                  </a>
                </li>
                <li>
                  <p className="text-xs font-semibold uppercase tracking-wider text-ink-500">
                    Имейл
                  </p>
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="mt-1 block text-lg font-medium text-white hover:text-brand-400"
                  >
                    {CONTACT.email}
                  </a>
                </li>
                <li>
                  <p className="text-xs font-semibold uppercase tracking-wider text-ink-500">
                    Работно време
                  </p>
                  <p className="mt-1 text-ink-300">{CONTACT.hours}</p>
                </li>
              </ul>
            </div>

            <div className="p-8 sm:p-10 lg:col-span-3 lg:p-12">
              <form
                className="space-y-5"
                onSubmit={(e) => {
                  e.preventDefault()
                }}
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-ink-700">
                      Име и фамилия
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      placeholder="Вашето име"
                      className="w-full rounded-xl border border-ink-200 bg-ink-50 px-4 py-3 text-ink-900 placeholder:text-ink-400 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-ink-700">
                      Телефон
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      placeholder="+359 ..."
                      className="w-full rounded-xl border border-ink-200 bg-ink-50 px-4 py-3 text-ink-900 placeholder:text-ink-400 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-ink-700">
                    Имейл
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    placeholder="you@company.bg"
                    className="w-full rounded-xl border border-ink-200 bg-ink-50 px-4 py-3 text-ink-900 placeholder:text-ink-400 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                  />
                </div>

                <div>
                  <label htmlFor="category" className="mb-1.5 block text-sm font-medium text-ink-700">
                    Категория
                  </label>
                  <select
                    id="category"
                    className="w-full rounded-xl border border-ink-200 bg-ink-50 px-4 py-3 text-ink-900 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Изберете категория
                    </option>
                    {CATEGORIES.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-ink-700">
                    Съобщение
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    required
                    placeholder="Опишете вашия проект, тираж и срок..."
                    className="w-full resize-none rounded-xl border border-ink-200 bg-ink-50 px-4 py-3 text-ink-900 placeholder:text-ink-400 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                  />
                </div>

                <Button type="submit" size="lg" className="w-full sm:w-auto">
                  {ORDER_CTA.label}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
