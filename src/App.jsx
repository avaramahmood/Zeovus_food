import Header from './components/Header'
import Hero from './components/Hero'
import DiscoverSection from './components/DiscoverSection'
import TraitCards from './components/TraitCards'
import CategoryCarousel from './components/CategoryCarousel'
import CertMarquee from './components/CertMarquee'
import PageLinks from './components/PageLinks'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <DiscoverSection />
        <TraitCards />
        <CategoryCarousel />
        <CertMarquee />
        <PageLinks />
      </main>
      <Footer />
    </>
  )
}
