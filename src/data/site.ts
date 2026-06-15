import type {
  BenefitItem,
  CategoryItem,
  ContactInfo,
  NavLink,
  OrderStep,
  StatItem,
  Testimonial,
} from '../types'

export const SITE_NAME = 'PrintWear'

export const SITE_TAGLINE =
  'Професионален печат върху работно облекло и рекламни материали'

export const SITE_DESCRIPTION = `${SITE_NAME} — ${SITE_TAGLINE}.`

export const HEADER_NAV_LINKS: NavLink[] = [
  { label: 'Начало', href: '#home' },
  { label: 'Категории', href: '#categories' },
  { label: 'За нас', href: '#about' },
  { label: 'Контакти', href: '#contact' },
]

export const INQUIRY_CTA = { label: 'Изпрати запитване', href: '#contact' }

export const ORDER_CTA = { label: 'Поръчай', href: '/porachka' }

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'rabotno-obleklo',
    title: 'Работно облекло',
    description: 'Униформи, комбинезони и защитно облекло с брандиране за вашия екип.',
    image: '/categories/rabotno-obleklo.svg',
    href: '/kategorii/rabotno-obleklo',
    buttonLabel: 'Разгледай',
  },
  {
    id: 'teniski',
    title: 'Тениски',
    description: 'Качествени тениски с DTG, ситопечат или бродерия за събития и екипи.',
    image: '/categories/teniski.svg',
    href: '/kategorii/teniski',
    buttonLabel: 'Разгледай',
  },
  {
    id: 'suitsurti',
    title: 'Суитшърти',
    description: 'Удобни суитшърти и качулки с персонализиран дизайн и лого.',
    image: '/categories/suitsurti.svg',
    href: '/kategorii/suitsurti',
    buttonLabel: 'Разгледай',
  },
  {
    id: 'yaketa',
    title: 'Якета',
    description: 'Фирмени якета и елеци с професионално брандиране и издръжливи материали.',
    image: '/categories/yaketa.svg',
    href: '/kategorii/yaketa',
    buttonLabel: 'Разгледай',
  },
  {
    id: 'chashi',
    title: 'Чаши',
    description: 'Керамични и термо чаши с пълноцветен печат — идеални корпоративен подарък.',
    image: '/categories/chashi.svg',
    href: '/kategorii/chashi',
    buttonLabel: 'Разгледай',
  },
  {
    id: 'himikali',
    title: 'Химикали',
    description: 'Брандирани химикали и писалки — практичен рекламен артикул за всеки бизнес.',
    image: '/categories/himikali.svg',
    href: '/kategorii/himikali',
    buttonLabel: 'Разгледай',
  },
  {
    id: 'reklamni-chanti',
    title: 'Рекламни чанти',
    description: 'Текстилни, хартиени и ламинирани чанти с вашето лого и дизайн.',
    image: '/categories/reklamni-chanti.svg',
    href: '/kategorii/reklamni-chanti',
    buttonLabel: 'Разгледай',
  },
  {
    id: 'firmeni-podaraci',
    title: 'Фирмени подаръци',
    description: 'Комплекти и подаръци с брандиране за клиенти, партньори и служители.',
    image: '/categories/firmeni-podaraci.svg',
    href: '/kategorii/firmeni-podaraci',
    buttonLabel: 'Разгледай',
  },
]

export const FOOTER_NAV_LINKS: NavLink[] = [
  { label: 'Начало', href: '#home' },
  { label: 'Категории', href: '#categories' },
  { label: 'Защо ние', href: '#about' },
  { label: 'Как да поръчате', href: '#how-it-works' },
  { label: 'Отзиви', href: '#reviews' },
  { label: 'Поръчка', href: '/porachka' },
  { label: 'Контакти', href: '#contact' },
]

export const CONTACT: ContactInfo = {
  phone: '+359 888 123 456',
  email: 'hello@printwear.bg',
  hours: 'Пон – Пет: 9:00 – 18:00',
}

export const STATS: StatItem[] = [
  { value: '12+', label: 'Години опит' },
  { value: '3 500+', label: 'Доволни клиенти' },
  { value: '48ч', label: 'Експресна поръчка' },
  { value: '100%', label: 'Контрол на качеството' },
]

export const BENEFITS: BenefitItem[] = [
  {
    title: 'Премиум качество',
    description:
      'Печатаме с професионално оборудване и стриктен контрол на всеки тираж — от проба до финален продукт.',
    icon: 'quality',
  },
  {
    title: 'Бързи срокове',
    description:
      'Експресни поръчки до 48 часа и гъвкави срокове за големи тиражи без компромис с качеството.',
    icon: 'speed',
  },
  {
    title: 'Персонална консултация',
    description:
      'Отделен специалист ви води през целия процес — от избора на материали до финалната доставка.',
    icon: 'support',
  },
  {
    title: 'Конкурентни цени',
    description:
      'Прозрачно ценообразуване и индивидуални оферти, съобразени с вашия бюджет и обем.',
    icon: 'price',
  },
  {
    title: 'Еко материали',
    description:
      'FSC сертифицирана хартия и щадящи околната среда технологии за отговорен печат.',
    icon: 'eco',
  },
  {
    title: 'Надежна доставка',
    description:
      'Доставяме поръчките ви навреме — директно до посочения адрес или удобен начин за получаване.',
    icon: 'delivery',
  },
]

export const ORDER_STEPS: OrderStep[] = [
  {
    step: 1,
    title: 'Изберете категория',
    description: 'Разгледайте нашите категории и изберете продукта, който отговаря на вашите нужди.',
  },
  {
    step: 2,
    title: 'Изпратете запитване',
    description: 'Попълнете формата или се обадете — ще подготвим персонализирана оферта за вас.',
  },
  {
    step: 3,
    title: 'Одобрете макета',
    description: 'Получавате дигитална проба за одобрение преди старт на производството.',
  },
  {
    step: 4,
    title: 'Получете поръчката',
    description: 'Печатаме, проверяваме качеството и доставяме навреме на посочения от вас адрес.',
  },
]

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'PrintWear ни помогна да обновим корпоративното облекло и промо материалите за две седмици. Качеството на печата и бродерията надмина очакванията ни.',
    author: 'Мария Петрова',
    role: 'Маркетинг директор, NovaTech BG',
    rating: 5,
  },
  {
    quote:
      'Работим с тях от години — винаги точни срокове, професионална консултация и перфектен печат на всеки тираж.',
    author: 'Иван Димитров',
    role: 'Собственик, Café Line',
    rating: 5,
  },
  {
    quote:
      'Поръчахме roll-up стенди и банери за изложение. Доставиха навреме, а цветовете бяха точно както в макета.',
    author: 'Елена Георгиева',
    role: 'Event мениджър, Expo Solutions',
    rating: 5,
  },
]
