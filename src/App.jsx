import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Hero from './components/Hero'
import DiscoverSection from './components/DiscoverSection'
import TraitCards from './components/TraitCards'
import CategoryCarousel from './components/CategoryCarousel'
import CertMarquee from './components/CertMarquee'
import PageLinks from './components/PageLinks'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import CustomCursor from './components/CustomCursor'
import OurStoryPage from './pages/OurStoryPage'
import InnovationPage from './pages/InnovationPage'
import ManufacturingPage from './pages/ManufacturingPage'
import PartnerPage from './pages/PartnerPage'
import ContactPage from './pages/ContactPage'
import ProductsPage from './pages/ProductsPage'

function HomePage() {
  return (
    <main>
      <Hero />
      <DiscoverSection />
      <TraitCards />
      <CategoryCarousel />
      <CertMarquee />
      <PageLinks />
    </main>
  )
}

export default function App() {
  return (
    <>
      <CustomCursor />
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/our-story" element={<main><OurStoryPage /></main>} />
        <Route path="/innovation" element={<main><InnovationPage /></main>} />
        <Route path="/manufacturing" element={<main><ManufacturingPage /></main>} />
        <Route path="/partner" element={<main><PartnerPage /></main>} />
        <Route path="/contact" element={<main><ContactPage /></main>} />
        <Route path="/products" element={<main><ProductsPage /></main>} />
      </Routes>
      <Footer />
    </>
  )
}
