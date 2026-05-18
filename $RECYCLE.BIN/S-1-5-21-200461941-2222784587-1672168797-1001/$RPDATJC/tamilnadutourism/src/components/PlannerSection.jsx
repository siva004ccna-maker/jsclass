import SectionTitle from './SectionTitle.jsx'

const planOptions = {
  'culture-temples': {
    label: 'Culture + temples',
    route: ['Chennai', 'Mahabalipuram', 'Thanjavur', 'Madurai', 'Rameswaram'],
    routeLabel: 'Heritage spine',
    pace: 'Balanced temple circuit',
    assistantPrompt: 'Ideal for architecture, food streets, and evening rituals.',
  },
  'hills-adventure': {
    label: 'Hills + adventure',
    route: ['Coimbatore', 'Ooty', 'Coonoor', 'Kodaikanal', 'Valparai'],
    routeLabel: 'Cool-weather trail',
    pace: 'Long drives with view stops',
    assistantPrompt: 'Best for misty mornings, trekking slots, and premium hill stays.',
  },
  'coast-leisure': {
    label: 'Coast + family leisure',
    route: ['Chennai', 'Mahabalipuram', 'Puducherry edge', 'Nagapattinam', 'Kanyakumari'],
    routeLabel: 'Sea-facing escape',
    pace: 'Relaxed coastal pacing',
    assistantPrompt: 'Works well for beach time, local seafood, and scenic road stretches.',
  },
}

const durationOptions = [
  { value: '3', label: '3 days' },
  { value: '5', label: '5 days' },
  { value: '7', label: '7 days' },
]

const cityOptions = ['Chennai', 'Madurai', 'Coimbatore']

function PlannerSection({
  enhanced = false,
  plan = {
    tripStyle: 'culture-temples',
    duration: '5',
    startCity: 'Chennai',
  },
  onPlanChange,
}) {
  const selectedPlan = planOptions[plan.tripStyle] ?? planOptions['culture-temples']
  const tripDays = Number(plan.duration)
  const visibleRoute = selectedPlan.route.slice(0, Math.min(selectedPlan.route.length, tripDays))
  const tripNights = Math.max(tripDays - 1, 1)

  const handleFieldChange = (field) => (event) => {
    onPlanChange?.((current) => ({
      ...current,
      [field]: event.target.value,
    }))
  }

  return (
    <section className={enhanced ? 'section-block split-layout booking-planner' : 'section-block split-layout'}>
      <div className={enhanced ? 'surface-panel booking-panel booking-panel--planner' : 'surface-panel'}>
        <SectionTitle
          eyebrow="Travel planner"
          title="Draft a Tamil Nadu itinerary"
          description={
            enhanced
              ? 'Tune the trip style, trip length, and starting city to generate a sharper route and booking context.'
              : 'A planner UI makes the concept feel closer to a real product than a static tourism showcase.'
          }
        />
        <div className="planner-grid">
          <label>
            Trip style
            <select className={enhanced ? 'surface-input booking-input' : 'surface-input'} value={plan.tripStyle} onChange={handleFieldChange('tripStyle')}>
              {Object.entries(planOptions).map(([value, option]) => (
                <option key={value} value={value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
          <label>
            Duration
            <select className={enhanced ? 'surface-input booking-input' : 'surface-input'} value={plan.duration} onChange={handleFieldChange('duration')}>
              {durationOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
          <label>
            Starting city
            <select className={enhanced ? 'surface-input booking-input' : 'surface-input'} value={plan.startCity} onChange={handleFieldChange('startCity')}>
              {cityOptions.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className={enhanced ? 'itinerary-card booking-itinerary-card' : 'itinerary-card'}>
          <strong>{enhanced ? selectedPlan.routeLabel : 'Suggested route'}</strong>
          <p>{visibleRoute.join(' | ')}</p>
          {enhanced ? (
            <div className="booking-itinerary-meta">
              <span>{tripDays} days / {tripNights} nights</span>
              <span>{selectedPlan.pace}</span>
              <span>Starts from {plan.startCity}</span>
            </div>
          ) : null}
        </div>
      </div>

      <div className={enhanced ? 'surface-panel booking-panel booking-panel--assistant' : 'surface-panel'}>
        <SectionTitle
          eyebrow="AI chatbot"
          title="Trip assistant preview"
          description={
            enhanced
              ? 'The assistant now reflects the current route logic, so the booking page reads like a guided planning flow.'
              : 'A lightweight conversational block signals where personalization and support would live.'
          }
        />
        <div className="chat-card">
          <div className="chat-bubble assistant">
            Build a {tripDays}-day {selectedPlan.label.toLowerCase()} plan starting from {plan.startCity}.
          </div>
          <div className="chat-bubble user">
            Prioritize {visibleRoute[1] ?? visibleRoute[0]} and keep the pacing comfortable for the group.
          </div>
          <div className="chat-bubble assistant">
            Suggested route ready: {visibleRoute.join(' | ')}. {selectedPlan.assistantPrompt} Add stay options and estimated pricing?
          </div>
        </div>
        {enhanced ? (
          <div className="booking-route-pills">
            {visibleRoute.map((stop) => (
              <span key={stop} className="booking-route-pill">
                {stop}
              </span>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  )
}

export default PlannerSection
