import GallerySection from '../components/GallerySection.jsx'
import ReviewsSection from '../components/ReviewsSection.jsx'
import SectionTitle from '../components/SectionTitle.jsx'

function GalleryPage() {
  return (
    <>
      <section className="page-hero compact">
        <SectionTitle
          eyebrow="Gallery"
          title="A portfolio-friendly visual storytelling page"
          description="This page packages visuals with traveler sentiment so the design feels editorial instead of empty."
        />
      </section>
      <GallerySection />
      <ReviewsSection />
    </>
  )
}

export default GalleryPage
