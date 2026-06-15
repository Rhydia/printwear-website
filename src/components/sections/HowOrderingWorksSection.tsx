import { ORDER_CTA, ORDER_STEPS } from '../../data/site'
import Button from '../ui/Button'
import Container from '../ui/Container'
import OrderStepCard from '../ui/OrderStepCard'
import SectionHeading from '../ui/SectionHeading'

export default function HowOrderingWorksSection() {
  return (
    <section id="how-it-works" className="py-20 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="Как да поръчате"
          title="Поръчката е лесна и прозрачна"
          description="Четири прости стъпки от първото запитване до готовия продукт в ръцете ви."
          align="center"
        />

        <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {ORDER_STEPS.map((step, index) => (
            <OrderStepCard
              key={step.step}
              step={step}
              isLast={index === ORDER_STEPS.length - 1}
            />
          ))}
        </div>

        <div className="mt-16 rounded-2xl border border-brand-200 bg-brand-50 px-8 py-10 text-center">
          <p className="text-lg font-medium text-ink-800">
            Готови сте да започнете? Изпратете запитване и получете оферта до 24 часа.
          </p>
          <Button href={ORDER_CTA.href} className="mt-5">
            {ORDER_CTA.label} сега
          </Button>
        </div>
      </Container>
    </section>
  )
}
