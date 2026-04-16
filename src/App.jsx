import AboutSection from './components/sections/AboutSection'
import DoctorsSection from './components/sections/DoctorsSection'
import FaqSection from './components/sections/FaqSection'
import FooterSection from './components/sections/FooterSection'
import HeroSection from './components/sections/HeroSection'
import JourneySection from './components/sections/JourneySection'
import PlatformSection from './components/sections/PlatformSection'
import ServicesSection from './components/sections/ServicesSection'
import TestimonialsSection from './components/sections/TestimonialsSection'

function App() {
  return (
    <div className="overflow-x-hidden bg-white text-[#061b52]">
      <HeroSection />

      <main>
        <AboutSection />
        <ServicesSection />
        <JourneySection />
        <PlatformSection />
        <DoctorsSection />
        <TestimonialsSection />
        <FaqSection />
      </main>

      <FooterSection />
    </div>
  )
}

export default App
