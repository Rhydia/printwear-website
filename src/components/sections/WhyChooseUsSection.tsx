import { BENEFITS, SITE_NAME, STATS } from '../../data/site'
import BenefitCard from '../ui/BenefitCard'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'

export default function WhyChooseUsSection() {
  return (
    <section id="about" className="bg-ink-50 py-20 lg:py-28">
      <Container>
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Защо ние"
              title="Вашият надежден партньор в печата"
              description={`От малки стартиращи компании до установени брандове — ${SITE_NAME} предлага професионален печат с внимание към всеки детайл.`}
            />

            <div className="mt-10 grid grid-cols-2 gap-6">
              {STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-ink-200/80 bg-white px-5 py-4 shadow-sm"
                >
                  <p className="font-serif text-3xl text-ink-900">{stat.value}</p>
                  <p className="mt-1 text-xs font-medium uppercase tracking-wider text-ink-500">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {BENEFITS.map((benefit) => (
              <BenefitCard key={benefit.title} benefit={benefit} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
