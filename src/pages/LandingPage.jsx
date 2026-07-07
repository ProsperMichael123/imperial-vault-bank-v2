import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import FeatureHighlights from '../components/FeatureHighlights'
import Advantages from '../components/Advantages'
import Partners from '../components/Partners'
import DarkBanner from '../components/DarkBanner'
import RealTimeTrading from '../components/RealTimeTrading'
import FinalCTA from '../components/FinalCTA'
import Footer from '../components/Footer'
import AnimatedSection from '../components/AnimatedSection'

function App() {
  return (
    <div className="min-h-screen bg-offwhite">
      <Navbar />

      <AnimatedSection>
        <Hero />
      </AnimatedSection>

      <AnimatedSection>
        <FeatureHighlights />
      </AnimatedSection>

      <AnimatedSection>
        <Advantages />
      </AnimatedSection>

      <AnimatedSection>
        <Partners />
      </AnimatedSection>

      <AnimatedSection>
        <DarkBanner />
      </AnimatedSection>

      <AnimatedSection>
        <RealTimeTrading />
      </AnimatedSection>

      <AnimatedSection>
        <FinalCTA />
      </AnimatedSection>

      <Footer />
    </div>
  )
}

export default App