import './App.css'

const navItems = [
  { label: 'About Us', icon: 'user' },
  { label: 'Hotels', icon: 'hotel' },
  { label: 'Tour Packages', icon: 'bag' },
  { label: 'Boat Houses', icon: 'boat' },
  { label: 'Event Spaces', icon: 'flag' },
  { label: 'Virtual Tour', icon: 'star' },
  { label: "What’s New", icon: 'bolt' },
  { label: 'Others', icon: 'dots' },
]

const hotelCards = [
  { title: 'Mamallapuram', position: '14% 38%' },
  { title: 'Rockfort', position: '40% 38%' },
  { title: 'Pandiyan', position: '16% 84%' },
  { title: 'Chidambaram', position: '41% 84%' },
]

const tourCards = [
  { title: 'Ooty Tour', tag: '3 Days', position: '15% 67%' },
  { title: 'Kanyakumari Tour', tag: '8 Days', position: '49% 68%' },
  { title: 'Pondicherry Tour', tag: '1 Day', position: '84% 67%' },
]

const metrics = [
  ['53+', 'Hotels'],
  ['100+', 'Locations'],
  ['Best Price', 'Assured'],
  ['74 MN', 'Travelers'],
]

const feedback = [
  {
    name: 'Mohan Raj',
    role: 'Guest',
    quote: 'Lay back, take it easy and enjoy the view of the beach and sunrise from your bed.',
    body:
      'Awesome place to spend a good time with family on a budget. Staff are friendly, and breakfast is included in the room rate.',
  },
  {
    name: 'Satish Kumar Agarwal',
    role: 'Guest',
    quote: 'Friendly hotel staff with authentic and sumptuous food.',
    body:
      'This is to record my heartfelt appreciation for the courteous service orientation and authentic breakfast during our stay.',
  },
  {
    name: 'Travel from My Eyes',
    role: 'Journalist',
    quote: 'Mesmerizing views, divine experience, best of South India.',
    body:
      'It was the best hotel of our entire south trip with a peaceful balcony view and a memorable overall experience.',
  },
]

function Icon({ name }) {
  const paths = {
    user: (
      <>
        <circle cx="12" cy="7.5" r="3.5" />
        <path d="M5 19c1.8-3.8 4.4-5.5 7-5.5s5.2 1.7 7 5.5" />
      </>
    ),
    hotel: (
      <>
        <path d="M4 19V5h8v14" />
        <path d="M12 10h8v9" />
        <path d="M7 8h2M7 11h2M15 13h2M15 16h2" />
      </>
    ),
    bag: (
      <>
        <path d="M6 9h12l-1 10H7L6 9Z" />
        <path d="M9 9V7a3 3 0 0 1 6 0v2" />
      </>
    ),
    boat: (
      <>
        <path d="M4 15h16l-2 4H6l-2-4Z" />
        <path d="M12 6v9" />
        <path d="M12 6 7 9h5" />
        <path d="M12 6 17 9h-5" />
      </>
    ),
    flag: (
      <>
        <path d="M6 20V5" />
        <path d="M7 6h10l-2.5 3L17 12H7" />
      </>
    ),
    star: (
      <>
        <path d="m12 4 2.1 4.5L19 10l-3.7 3.5.9 5-4.2-2.4-4.2 2.4.9-5L5 10l4.9-1.5L12 4Z" />
      </>
    ),
    bolt: (
      <>
        <path d="M13 3 6 13h5l-1 8 7-10h-5l1-8Z" />
      </>
    ),
    dots: (
      <>
        <circle cx="12" cy="6" r="1.5" />
        <circle cx="12" cy="12" r="1.5" />
        <circle cx="12" cy="18" r="1.5" />
      </>
    ),
    location: (
      <>
        <path d="M12 20s6-5.5 6-11a6 6 0 1 0-12 0c0 5.5 6 11 6 11Z" />
        <circle cx="12" cy="9" r="2.2" />
      </>
    ),
    calendar: (
      <>
        <rect x="4.5" y="6.5" width="15" height="13" rx="2.5" />
        <path d="M8 4.5v4M16 4.5v4M4.5 10.5h15" />
      </>
    ),
    search: (
      <>
        <circle cx="11" cy="11" r="5.5" />
        <path d="m15.5 15.5 4 4" />
      </>
    ),
    phone: (
      <>
        <path d="M7.5 5.5c.9-.9 2.2-.7 2.9.2l1.2 1.6c.5.7.5 1.7-.1 2.4l-1 1c1.2 2.2 3 4 5.2 5.2l1-1c.7-.6 1.7-.6 2.4-.1l1.6 1.2c.9.7 1.1 2 .2 2.9l-1 1c-.9.9-2.2 1.2-3.4.7-7-2.8-12.1-7.9-14.9-14.9-.5-1.2-.2-2.5.7-3.4l1-1Z" />
      </>
    ),
    mail: (
      <>
        <rect x="4" y="6" width="16" height="12" rx="2" />
        <path d="m5 8 7 5 7-5" />
      </>
    ),
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="app-icon">
      {paths[name]}
    </svg>
  )
}

function NavBar() {
  return (
    <nav className="main-nav">
      {navItems.map((item) => (
        <a key={item.label} href={`#${item.label.toLowerCase().replace(/[^a-z]+/g, '-')}`}>
          <Icon name={item.icon} />
          <span>{item.label}</span>
        </a>
      ))}
    </nav>
  )
}

function App() {
  return (
    <div className="page-shell">
      <header className="top-strip">
        <div className="brand-lockup">
          <div className="brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div>
            <strong>TAMILNADU TOURISM</strong>
            <span>Development Corporation</span>
          </div>
        </div>
        <p>
          The site <strong>www.ttdconline.com</strong> is only official Website of TTDC for booking rooms in Hotel Tamilnadu.
        </p>
        <div className="header-actions">
          <button className="lang-btn" type="button">
            ENG
          </button>
          <button className="pill-btn" type="button">
            Login
          </button>
          <button className="pill-btn" type="button">
            Agent Login
          </button>
        </div>
      </header>

      <NavBar />

      <main>
        <section className="hero" id="about-us">
          <div className="hero-backdrop" />
          <div className="hero-copy">
            <p>Enticing Tamil Nadu</p>
            <h1>Discover the Magic &amp; Timeless Tradition</h1>
          </div>

          <div className="booking-panel">
            <div className="booking-tabs">
              <button className="active" type="button">
                Hotels
              </button>
              <button type="button">Tour Packages</button>
            </div>

            <div className="booking-types">
              <label>
                <input defaultChecked name="stay" type="radio" />
                <span>TTDC</span>
              </label>
              <label>
                <input name="stay" type="radio" />
                <span>Aalayams</span>
              </label>
            </div>

            <div className="booking-grid">
              <div className="booking-cell">
                <Icon name="location" />
                <div>
                  <strong>Hotels</strong>
                  <span>Where do you want to stay ?</span>
                </div>
              </div>
              <div className="booking-cell">
                <Icon name="calendar" />
                <div>
                  <strong>Check in</strong>
                  <span>16-May-2026</span>
                </div>
              </div>
              <div className="booking-cell">
                <Icon name="calendar" />
                <div>
                  <strong>Check out</strong>
                  <span>17-May-2026</span>
                </div>
              </div>
              <button className="search-btn" type="button">
                <Icon name="search" />
                Search
              </button>
            </div>
          </div>

          <div className="metric-row">
            {metrics.map(([value, label]) => (
              <div key={label} className="metric-card">
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="content-block hotels-block" id="hotels">
          <div className="mosaic-grid">
            {hotelCards.map((card) => (
              <article key={card.title} className="photo-card tall-card">
                <div
                  className="photo-fill"
                  style={{
                    backgroundImage: 'url("/references/hotels-section.png")',
                    backgroundPosition: card.position,
                  }}
                />
                <span className="card-tag">{card.title}</span>
              </article>
            ))}
          </div>
          <div className="text-panel">
            <h2>Premium Hotels</h2>
            <p>
              Hotel Tamil Nadu is recognised for its outstanding service, lovely ambience and delightful
              cuisine that delivers a sophisticated guest experience.
            </p>
            <p>
              Enjoy comfy rooms, essential amenities, round-the-clock services, in-house dining, parking
              space and friendly staff throughout your stay.
            </p>
            <button className="pill-btn wide" type="button">
              View All Hotels
            </button>
          </div>
        </section>

        <section className="tour-block" id="tour-packages">
          <div className="section-heading">
            <h2>Tour Packages</h2>
            <p>
              Take advantage of every moment as you travel and explore your location with curated journeys,
              authentic culture, cuisine and memorable stays.
            </p>
          </div>
          <div className="tour-grid">
            {tourCards.map((card) => (
              <article key={card.title} className="tour-card">
                <div
                  className="photo-fill"
                  style={{
                    backgroundImage: 'url("/references/tours-section.png")',
                    backgroundPosition: card.position,
                  }}
                />
                <span className="duration-tag">{card.tag}</span>
                <h3>{card.title}</h3>
              </article>
            ))}
          </div>
          <button className="pill-btn wide centered" type="button">
            View All Tours
          </button>
        </section>

        <section className="content-block dark-feature" id="boat-houses">
          <div className="dark-copy">
            <h2>Boat Houses</h2>
            <p>
              The ride of a lifetime is provided by TTDC, where you enjoy scenic beauty and glide along
              wonderful waters framed by lush green and pristine blues.
            </p>
            <p>
              Choose from motor boats, speed boats, water scooters, row boats, pedal boats and more to make
              your journey more interesting.
            </p>
          </div>
          <div className="feature-grid">
            <article className="photo-card">
              <div
                className="photo-fill"
                style={{
                  backgroundImage: 'url("/references/boathouses-section.png")',
                  backgroundPosition: '64% 66%',
                }}
              />
              <span className="card-tag">Muttukadu</span>
            </article>
            <article className="photo-card">
              <div
                className="photo-fill"
                style={{
                  backgroundImage: 'url("/references/boathouses-section.png")',
                  backgroundPosition: '87% 66%',
                }}
              />
              <span className="card-tag">Pykara</span>
            </article>
          </div>
        </section>

        <section className="content-block telescope-block">
          <article className="wide-visual">
            <div
              className="photo-fill"
              style={{
                backgroundImage: 'url("/references/telescope-section.png")',
                backgroundPosition: '28% 60%',
              }}
            />
          </article>
          <div className="text-panel">
            <h2>Telescope House</h2>
            <p>
              Get a panoramic view of the hill stations and valleys of Tamil Nadu from every angle and
              appreciate how splendidly beautiful the surroundings are.
            </p>
            <p>
              From our telescope houses, you can see the fascinating life on the hills and take in the
              spellbinding beauty of nature.
            </p>
            <button className="pill-btn wide" type="button">
              Explore All
            </button>
          </div>
        </section>

        <section className="content-block event-block" id="event-spaces">
          <div className="feature-grid">
            <article className="photo-card">
              <div
                className="photo-fill"
                style={{
                  backgroundImage: 'url("/references/event-spaces-section.png")',
                  backgroundPosition: '20% 62%',
                }}
              />
              <span className="card-tag">Island Grounds</span>
            </article>
            <article className="photo-card">
              <div
                className="photo-fill"
                style={{
                  backgroundImage: 'url("/references/event-spaces-section.png")',
                  backgroundPosition: '52% 62%',
                }}
              />
              <span className="card-tag">ECR Ocean View</span>
            </article>
          </div>
          <div className="event-copy">
            <h2>Event Spaces</h2>
            <p>
              Make your celebration truly memorable by renting a space on the Island Grounds or booking one
              of our banquet facilities available in our prestigious hotels and boat houses.
            </p>
            <p>
              Celebrate weddings, birthdays, reunions and corporate gatherings in halls designed to make the
              experience feel extra special.
            </p>
          </div>
        </section>

        <section className="content-block fairs-block">
          <div className="text-panel">
            <h2>Fairs &amp; Festivals</h2>
            <p>
              Discover Tamil Nadu&apos;s rich heritage and take part in local celebrations, dance festivals,
              traditional sports and trade fairs held on Island Grounds and Mamallapuram.
            </p>
            <p>
              Experience the vibrant, unique and exhilarating authenticity of the state&apos;s customs and
              traditions.
            </p>
          </div>
          <article className="wide-visual">
            <div
              className="photo-fill"
              style={{
                backgroundImage: 'url("/references/fairs-section.png")',
                backgroundPosition: '70% 60%',
              }}
            />
          </article>
        </section>

        <section className="coaches-block">
          <div className="section-heading">
            <h2>Coaches</h2>
            <p>
              In our luxuriant travel coaches with sterile interiors, expert drivers, and a professional crew,
              we endeavour to give passengers a peaceful and enjoyable journey.
            </p>
          </div>
          <div className="coach-grid">
            {['16% 63%', '49% 63%', '83% 63%'].map((position, index) => (
              <article key={position} className="coach-card">
                <div
                  className="photo-fill"
                  style={{
                    backgroundImage: 'url("/references/coaches-section-capture.png")',
                    backgroundPosition: position,
                  }}
                />
                <span>{['TTDC Deluxe', 'Pilgrim Coach', 'Hop On Hop Off'][index]}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="testimonials-block">
          <div className="section-heading">
            <h2>Our Customer Feedback</h2>
          </div>
          <div className="feedback-grid">
            {feedback.map((item) => (
              <article key={item.name} className="feedback-card">
                <div className="feedback-head">
                  <div className="avatar">{item.name[0]}</div>
                  <div>
                    <h3>{item.name}</h3>
                    <span>{item.role}</span>
                  </div>
                </div>
                <div className="stars" aria-label="4 out of 5 stars">
                  ★★★★☆
                </div>
                <strong>&quot;{item.quote}&quot;</strong>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-brand">
          <div className="brand-lockup">
            <div className="brand-mark" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <div>
              <strong>TAMILNADU TOURISM</strong>
              <span>Development Corporation</span>
            </div>
          </div>
          <div className="payments">
            <span>We Accept</span>
            <div>
              <b>VISA</b>
              <b>RuPay</b>
              <b>paytm</b>
              <b>mastercard</b>
            </div>
          </div>
        </div>

        <div className="footer-links">
          <div>
            <h3>TTDC</h3>
            <a href="#about-us">About Us</a>
            <a href="#hotels">Book Our Hotels</a>
            <a href="#tour-packages">Book Tours</a>
          </div>
          <div>
            <h3>Partner With Us</h3>
            <a href="#!">Be Our Franchise</a>
            <a href="#!">Corporate Inquiries</a>
          </div>
          <div>
            <h3>Policies</h3>
            <a href="#!">Terms &amp; Conditions</a>
            <a href="#!">Privacy Policy</a>
            <a href="#!">Cancellation Policy</a>
          </div>
          <div>
            <h3>Get In Touch</h3>
            <p>
              <Icon name="phone" />
              <span>1800 4253 1111</span>
            </p>
            <p>
              <Icon name="phone" />
              <span>044 2533 3113</span>
            </p>
            <p>
              <Icon name="mail" />
              <span>support@ttdconline.com</span>
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>Copyright © 2025 All Rights Reserved TTDC</span>
          <div className="social-dots">
            <span>f</span>
            <span>in</span>
            <span>x</span>
            <span>◎</span>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
