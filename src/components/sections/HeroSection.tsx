import { INQUIRY_CTA, SITE_NAME, SITE_TAGLINE, STATS } from '../../data/site'
import Button from '../ui/Button'
import Container from '../ui/Container'
import './hero-section.css'

interface HeroParticle {
  id: number
  left: string
  top: string
  size: number
  sizeClass: string
  driftIndex: number
  twinkle: boolean
  driftDuration: string
  twinkleDuration: string
  delay: string
}

function buildParticles(count: number): HeroParticle[] {
  return Array.from({ length: count }, (_, index) => {
    const sizeRoll = index % 13
    let sizeClass = 'hero-particle-tiny'
    let size = 1

    if (sizeRoll === 0 || sizeRoll === 7) {
      sizeClass = 'hero-particle-large'
      size = 4.5 + (index % 3)
    } else if (sizeRoll < 5) {
      sizeClass = 'hero-particle-medium'
      size = 2 + (index % 2) * 0.75
    } else {
      size = 1 + (index % 3) * 0.35
    }

    const driftIndex = (index % 5) + 1

    return {
      id: index,
      left: `${((index * 17 + (index * index * 3)) % 991) / 10}%`,
      top: `${((index * 23 + (index * 11 + 5)) % 987) / 10}%`,
      size,
      sizeClass,
      driftIndex,
      twinkle: index % 4 === 0 || index % 11 === 0,
      driftDuration: `${7 + (index % 8) * 1.4}s`,
      twinkleDuration: `${2.2 + (index % 5) * 0.6}s`,
      delay: `${(index % 24) * 0.18}s`,
    }
  })
}

const PARTICLES = buildParticles(156)

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100svh-4.5rem)] items-center overflow-hidden py-20 sm:py-24 lg:py-28"
    >
      <div className="hero-bg-base pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-transparent to-[#1E293B]/30" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_70%_at_50%_-10%,rgba(30,41,59,0.6)_0%,transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_80%_80%,rgba(249,115,22,0.06)_0%,transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_15%_70%,rgba(249,115,22,0.05)_0%,transparent_60%)]" />

        <div className="hero-edge-wave-left absolute inset-y-0 left-0 w-[min(55%,28rem)]" />
        <div className="hero-edge-wave-right absolute inset-y-0 right-0 w-[min(55%,28rem)]" />

        <div className="hero-animate-blob absolute -left-20 top-[12%] h-72 w-72 rounded-full bg-[#F97316]/18 blur-3xl" />
        <div className="hero-animate-blob-delayed absolute -right-16 top-[20%] h-80 w-80 rounded-full bg-[#F97316]/14 blur-3xl" />
        <div className="hero-animate-blob absolute bottom-[8%] left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-[#F97316]/9 blur-3xl" />

        <div className="hero-orb-circle hero-orb-circle-1 absolute" />
        <div className="hero-orb-circle hero-orb-circle-2 absolute hidden sm:block" />
        <div className="hero-orb-circle hero-orb-circle-3 absolute hidden md:block" />

        <div className="hero-curve hero-curve-1 absolute" />
        <div className="hero-curve hero-curve-2 absolute hidden sm:block" />
        <div className="hero-curve hero-curve-3 absolute hidden md:block" />
        <div className="hero-curve hero-curve-4 absolute hidden lg:block" />
        <div className="hero-curve hero-curve-5 absolute hidden lg:block" />

        <div className="hero-streak hero-streak-1" />
        <div className="hero-streak hero-streak-2 hidden sm:block" />
        <div className="hero-streak hero-streak-3 hidden md:block" />
        <div className="hero-streak hero-streak-4 hidden lg:block" />

        <div className="hero-title-glow hero-animate-glow absolute left-1/2 top-[36%] h-[26rem] w-[min(54rem,96vw)] -translate-x-1/2 -translate-y-1/2" />

        <div className="absolute inset-0">
          {PARTICLES.map((particle) => {
            const driftAnimation = `hero-particle-drift-${particle.driftIndex} ${particle.driftDuration} ease-in-out infinite ${particle.delay}`

            return (
              <span
                key={particle.id}
                className={`absolute rounded-full ${particle.sizeClass}`}
                style={{
                  left: particle.left,
                  top: particle.top,
                  width: particle.size,
                  height: particle.size,
                  animation: particle.twinkle
                    ? `${driftAnimation}, hero-particle-twinkle ${particle.twinkleDuration} ease-in-out infinite calc(${particle.delay} + 0.35s)`
                    : driftAnimation,
                }}
              />
            )
          })}
        </div>

        <div className="hero-grid-overlay absolute inset-0 opacity-75" />
        <div className="hero-vignette absolute inset-0" />
      </div>

      <Container className="relative z-10 flex w-full justify-center">
        <div className="mx-auto flex w-full max-w-[740px] flex-col items-center text-center">
          <h1 className="text-balance font-serif text-[2.25rem] leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-[4.5rem] xl:leading-[1.04]">
            Печат, който{' '}
            <span className="hero-accent-text">изгражда доверие</span>{' '}
            във вашия бранд
          </h1>

          <p className="mt-7 max-w-[640px] text-balance text-base leading-relaxed text-slate-300 sm:mt-8 sm:text-lg sm:leading-8">
            {SITE_NAME} е вашият партньор за {SITE_TAGLINE.toLowerCase()} — тениски,
            униформи, промо артикули и корпоративен текстил. Бързо, прецизно и
            с лично отношение.
          </p>

          <div className="mt-10 flex w-full flex-col items-stretch justify-center gap-3 sm:mt-12 sm:w-auto sm:flex-row sm:gap-4">
            <Button
              href={INQUIRY_CTA.href}
              size="lg"
              className="shadow-[0_12px_40px_rgba(249,115,22,0.35)] ring-1 ring-white/10 hover:shadow-[0_16px_48px_rgba(249,115,22,0.45)]"
            >
              {INQUIRY_CTA.label}
            </Button>
            <Button
              href="#categories"
              variant="outline"
              size="lg"
              className="border-white/20 bg-white/[0.04] text-white backdrop-blur-sm hover:border-[#F97316]/60 hover:bg-[#F97316]/10 hover:text-white"
            >
              Разгледай категориите
            </Button>
          </div>

          <div className="hero-glass-stats mt-14 w-full rounded-2xl px-5 py-7 sm:mt-16 sm:rounded-3xl sm:px-8 sm:py-8 lg:px-10">
            <dl className="grid grid-cols-2 gap-x-6 gap-y-7 sm:grid-cols-4 sm:gap-x-4 lg:gap-x-8">
              {STATS.map((stat) => (
                <div key={stat.label} className="text-center">
                  <dt className="font-serif text-2xl text-white sm:text-[1.75rem] lg:text-3xl">
                    {stat.value}
                  </dt>
                  <dd className="mt-2 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-slate-400 sm:text-xs">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Container>
    </section>
  )
}
