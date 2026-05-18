import BookingSection from '../components/BookingSection.jsx'
import CulturalImageCards from '../components/CulturalImageCards.jsx'
import CultureSection from '../components/CultureSection.jsx'
import DestinationShowcase from '../components/DestinationShowcase.jsx'
import ExperienceSection from '../components/ExperienceSection.jsx'
import GallerySection from '../components/GallerySection.jsx'
import HeroSection from '../components/HeroSection.jsx'
import MapExplorer from '../components/MapExplorer.jsx'
import PlannerSection from '../components/PlannerSection.jsx'
import ReviewsSection from '../components/ReviewsSection.jsx'

function HomePage() {
  return (
    <>
      <HeroSection />
      <CulturalImageCards />
      <DestinationShowcase />
      <ExperienceSection />
      <CultureSection />
      <MapExplorer />
      <PlannerSection />
      <BookingSection />
      <GallerySection />
      <ReviewsSection />
    </>
  )
}

export default HomePage
