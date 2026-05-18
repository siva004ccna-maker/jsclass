import { useState } from 'react'
import BookingSection from '../components/BookingSection.jsx'
import PlannerSection from '../components/PlannerSection.jsx'
import SectionTitle from '../components/SectionTitle.jsx'

function BookingPage() {
  const [plan, setPlan] = useState({
    tripStyle: 'culture-temples',
    duration: '5',
    startCity: 'Chennai',
  })

  return (
    <div className="booking-page">
      <section className="page-hero compact booking-page-hero">
        <SectionTitle
          eyebrow="Booking"
          title="Plan, compare, and reserve"
          description="Shape your itinerary, see route-aware stay suggestions, and turn a plan into a ready-to-book trip."
        />
      </section>
      <PlannerSection enhanced plan={plan} onPlanChange={setPlan} />
      <BookingSection enhanced plan={plan} />
    </div>
  )
}

export default BookingPage
