import surfingAtTamilNadu from '../assets/2242_Surfing At Tamil Nadu.webp'
import thaliImage from '../assets/thali.png'
import upperLakeView from '../assets/upper-lake-view-1-768.webp'

export const destinations = [
  {
    id: 'chennai',
    name: 'Chennai',
    region: 'Coromandel Coast',
    type: 'Urban Culture',
    tagline: 'Marina mornings, classical arts, and modern city energy.',
    stay: '2-3 days',
    weather: '31C | Breezy coast',
    highlight: 'Kapaleeshwarar Temple, Marina Beach, Kalakshetra',
    map: { lat: 13.0827, lon: 80.2707, span: 0.16 },
  },
  {
    id: 'madurai',
    name: 'Madurai',
    region: 'Temple Belt',
    type: 'Spiritual Heritage',
    tagline: 'A living temple city with markets, rituals, and night processions.',
    stay: '2 days',
    weather: '33C | Warm evenings',
    highlight: 'Meenakshi Amman Temple, palace trails, street food',
    map: { lat: 9.9252, lon: 78.1198, span: 0.11 },
  },
  {
    id: 'ooty',
    name: 'Ooty',
    region: 'Nilgiris',
    type: 'Hill Station',
    tagline: 'Tea slopes, toy train nostalgia, and cool misty valleys.',
    stay: '3 days',
    weather: '19C | Misty hills',
    highlight: 'Botanical Garden, tea estates, boating lake',
    map: { lat: 11.41, lon: 76.695, span: 0.12 },
  },
  {
    id: 'kanyakumari',
    name: 'Kanyakumari',
    region: 'Southern Tip',
    type: 'Coastal Escape',
    tagline: 'Sunrise, sunset, and sea views where three waters meet.',
    stay: '1-2 days',
    weather: '30C | Coastal humidity',
    highlight: 'Vivekananda Rock, Thiruvalluvar Statue, beaches',
    map: { lat: 8.0883, lon: 77.5385, span: 0.12 },
  },
  {
    id: 'rameswaram',
    name: 'Rameswaram',
    region: 'Pamban Island',
    type: 'Pilgrimage',
    tagline: 'Sacred corridors, island drives, and iconic bridge views.',
    stay: '2 days',
    weather: '32C | Sea breeze',
    highlight: 'Ramanathaswamy Temple, Dhanushkodi, Pamban Bridge',
    map: { lat: 9.2881, lon: 79.3128, span: 0.12 },
  },
  {
    id: 'kodaikanal',
    name: 'Kodaikanal',
    region: 'Palani Hills',
    type: 'Lake Retreat',
    tagline: 'Pine forests, viewpoints, and quiet luxury in the hills.',
    stay: '2-3 days',
    weather: '18C | Cool and crisp',
    highlight: 'Coaker Walk, Kodai Lake, pine forests',
    map: { lat: 10.2381, lon: 77.4892, span: 0.11 },
  },
  {
    id: 'mahabalipuram',
    name: 'Mahabalipuram',
    region: 'East Coast',
    type: 'UNESCO Heritage',
    tagline: 'Stone temples, surf culture, and shoreline architecture.',
    stay: '1-2 days',
    weather: '29C | Coastal sun',
    highlight: 'Shore Temple, Five Rathas, sculpture trails',
    map: { lat: 12.6208, lon: 80.1945, span: 0.1 },
  },
]

export const packages = [
  {
    title: 'Temple Circuit',
    days: '4D / 3N',
    price: 'From Rs. 14,500',
    includes: 'Madurai, Thanjavur, Rameswaram, heritage stay',
  },
  {
    title: 'Nilgiri Escape',
    days: '5D / 4N',
    price: 'From Rs. 18,900',
    includes: 'Ooty, Coonoor, forest camp, tea trail',
  },
  {
    title: 'Coast to Culture',
    days: '3D / 2N',
    price: 'From Rs. 11,200',
    includes: 'Chennai, Mahabalipuram, gallery walk, food trail',
  },
]

export const adventures = [
  'Trekking in the Nilgiris and Kolli Hills',
  'Forest camps with guided eco-stays',
  'Boating across lakes and backwaters',
  'Hill station tours with sunrise viewpoints',
]

export const temples = [
  'Meenakshi Temple',
  'Brihadeeswarar Temple',
  'Rameswaram Temple',
]

export const culturalImageCards = [
  {
    id: 'gopuram',
    tag: 'Temples',
    title: 'Dravidian gopurams',
    caption: 'Tower gateways and carved tiers that define Tamil Nadu’s sacred skylines.',
    src: '/images/culture/temple-gopuram.png',
    alt: 'Illustration of a Tamil temple courtyard at sunset with twin gopurams, mandapam, sacred tank, and oil lamps',
  },
  {
    id: 'mandapam',
    tag: 'Heritage',
    title: 'Stone corridors & mandapams',
    caption: 'Pillared halls and sculpted passages you walk through on major temple circuits.',
    src: '/images/culture/temple-corridor.png',
    alt: 'Dravidian gopuram and carved stone gateway with devotees gathered at the entrance',
  },
  {
    id: 'bharatanatyam',
    tag: 'Dance',
    title: 'Bharatanatyam',
    caption: 'Classical abhinaya and adavu sequences performed in sabhas and festive seasons.',
    src: '/images/culture/bharatanatyam.png',
    alt: 'Four Bharatanatyam dancers in silk costumes and temple jewellery performing on a dark stage',
  },
  {
    id: 'kolam',
    tag: 'Traditions',
    title: 'Kolam & festival colour',
    caption: 'Floor patterns, bright silks, and seasonal décor tied to Tamil homes and Pongal.',
    src: '/images/culture/kolam-festival.png',
    alt: 'Hand with glass bangles placing a lit clay diya on a colourful kolam floor pattern, with festival lights in soft focus',
  },
]

export const foods = [
  { name: 'Dosa', note: 'Crisp breakfast staple served with chutneys and sambar.' },
  { name: 'Chettinad Cuisine', note: 'Peppery gravies and layered spice blends.' },
  { name: 'Jigarthanda', note: 'Madurai\'s chilled dessert drink with milk and badam pisin.' },
  { name: 'Filter Coffee', note: 'Strong decoction with frothy milk in steel tumblers.' },
]

export const festivals = [
  { name: 'Pongal', month: 'January', note: 'Harvest celebrations, kolams, and village rituals.' },
  { name: 'Jallikattu', month: 'January', note: 'Traditional arena sport linked to the Pongal season.' },
  { name: 'Dance Festivals', month: 'December-February', note: 'Bharatanatyam showcases in temple towns and city sabhas.' },
  { name: 'Music Concerts', month: 'December', note: 'Carnatic season performances across Chennai.' },
]

export const galleryMoments = [
  {
    id: 'temple-dusk',
    title: 'Temple towers at dusk',
    src: '/images/gallery/temple-towers-dusk.png',
    alt: 'Colourful Dravidian gopuram towers against a pale evening sky, sculpted tiers in blues and teals',
  },
  {
    id: 'tea-fog',
    title: 'Tea estates in morning fog',
    src: '/images/gallery/tea-estates-fog.png',
    alt: 'Terraced tea bushes on a misty hillside with workers among the rows',
  },
  {
    id: 'festival-night',
    title: 'Festival streets lit at night',
    src: '/images/gallery/festival-streets-night.png',
    alt: 'Night street scene with crowds silhouetted against bright fireworks and spark trails',
  },
  {
    id: 'clifftop',
    title: 'Clifftop lake views',
    src: upperLakeView,
    alt: 'Clifftop view of a misty lake with tree-covered slopes and lakeside buildings',
  },
  {
    id: 'surf-coast',
    title: 'Surf and sculpture coastlines',
    src: surfingAtTamilNadu,
    alt: 'Surfers riding powerful blue waves along Tamil Nadu’s coastline',
  },
  {
    id: 'banana-feast',
    title: 'Banana leaf feasts',
    src: thaliImage,
    alt: 'Traditional Tamil meal served on a banana leaf with rice, curries, and sides',
  },
]

export const reviews = [
  {
    name: 'Ananya',
    trip: 'Mahabalipuram weekend',
    rating: 5,
    text: 'The booking flow felt premium and the itinerary cards made planning simple.',
  },
  {
    name: 'Sanjay',
    trip: 'Nilgiri circuit',
    rating: 4,
    text: 'Useful weather snapshot, trek suggestions, and strong mobile layout.',
  },
  {
    name: 'Leela',
    trip: 'Temple trail',
    rating: 5,
    text: 'The culture and festival sections give the site more identity than a generic travel portal.',
  },
]

export const quickStats = [
  { label: 'Destinations', value: '75+' },
  { label: 'Curated Circuits', value: '18' },
  { label: 'Eco Activities', value: '24' },
  { label: 'Traveler Rating', value: '4.8/5' },
]
