import CategoriesSection from '../components/sections/CategoriesSection'
import ContactSection from '../components/sections/ContactSection'
import HeroSection from '../components/sections/HeroSection'
import HowOrderingWorksSection from '../components/sections/HowOrderingWorksSection'
import ReviewsSection from '../components/sections/ReviewsSection'
import WhyChooseUsSection from '../components/sections/WhyChooseUsSection'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategoriesSection />
      <WhyChooseUsSection />
      <HowOrderingWorksSection />
      <ReviewsSection />
      <ContactSection />
    </>
  )
}
