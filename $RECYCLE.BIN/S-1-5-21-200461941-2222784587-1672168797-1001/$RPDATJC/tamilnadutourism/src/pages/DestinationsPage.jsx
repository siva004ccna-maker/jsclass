import DestinationShowcase from '../components/DestinationShowcase.jsx'
import MapExplorer from '../components/MapExplorer.jsx'
import SectionTitle from '../components/SectionTitle.jsx'

function DestinationsPage() {
  return (
    <>
      <section className="page-hero compact">
        <SectionTitle
          eyebrow="Explore Tamil Nadu"
          title="Cities, hill stations, temple towns, and coastal escapes"
          description="This page focuses on destination browsing, filtering, and map-led exploration."
        />
      </section>
      <DestinationShowcase full />
      <MapExplorer />
    </>
  )
}

export default DestinationsPage
