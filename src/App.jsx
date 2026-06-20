import "./App.css";

export default function App() {
  return (
    <div className="page">
      {/* ---------- HERO ---------- */}
      <header className="hero">
        <div className="wash-sweep" aria-hidden="true" />
        <div className="hero-inner">
          <p className="eyebrow">Doorstep Car Washing · Porur, Chennai</p>
          <h1 className="brand">
            Spinny <span>Wheels</span>
          </h1>
          <p className="tagline">
            Premium car care, Delivered to your parking spot — No drive-in,
            No queue, No wasted Sunday morning.
          </p>
          <div className="buttons">
            <a className="btn btn-ghost" href="tel:8489647461">
              Call 84896&nbsp;47461
            </a>
            <a
              className="btn btn-fill"
              href="https://wa.me/918489647461"
              target="_blank"
              rel="noreferrer"
            >
              Book on WhatsApp
            </a>
          </div>
        </div>
      </header>

      {/* ---------- SERVICES ---------- */}
      <section className="services">
        <h2 className="section-title">What we do at your doorstep</h2>
        <div className="service-grid">
          <div className="service-tile">
            <span className="glyph" aria-hidden="true">
              <svg viewBox="0 0 48 48" fill="none">
                <path
                  d="M24 6c7 9 12 16.5 12 22.5A12 12 0 1 1 12 28.5C12 22.5 17 15 24 6Z"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <h3>Exterior Wash</h3>
            <p>Snow-foam ,Wax Polishing,Bonnet Cleaning,Windshield oil flim,Rain repellent.</p>
          </div>
          <div className="service-tile">
            <span className="glyph" aria-hidden="true">
              <svg viewBox="0 0 48 48" fill="none">
                <rect
                  x="9"
                  y="13"
                  width="30"
                  height="22"
                  rx="3"
                  stroke="currentColor"
                  strokeWidth="2.4"
                />
                <path
                  d="M9 21h30M19 35v6M29 35v6"
                  stroke="currentColor"
                  strokeWidth="2.4"
                />
              </svg>
            </span>
            <h3>Interior Cleaning</h3>
            <p> Carpet cleaning, Dashboard detailing,Seat cleaning And Door pannels</p>
          </div>
          <div className="service-tile">
            <span className="glyph" aria-hidden="true">
              <svg viewBox="0 0 48 48" fill="none">
                <circle
                  cx="24"
                  cy="24"
                  r="14"
                  stroke="currentColor"
                  strokeWidth="2.4"
                />
                <path
                  d="M24 14v4M24 30v4M14 24h4M30 24h4"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <h3>Polishing &amp; Waxing</h3>
            <p>Swirl removal and a deep-gloss finish that beads water.</p>
          </div>
          <div className="service-tile">
            <span className="glyph" aria-hidden="true">
              <svg viewBox="0 0 48 48" fill="none">
                <path
                  d="M24 5 39 11v12c0 11-8.5 17.5-15 20-6.5-2.5-15-9-15-20V11L24 5Z"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <h3>Ceramic Coating</h3>
            <p>A long-lasting shield against UV, grime, and water spots.</p>
          </div>
        </div>
      </section>

      {/* ---------- PACKAGES ---------- */}
      <section className="packages">
        <h2 className="section-title">Subscription plans</h2>
        <p className="section-sub">
          Pick a tier, then choose how long you want us looking after the car.
        </p>
        <div className="plan-grid">
          <div className="plan-card plan-premium">
            <div className="plan-head">
              <h3>Premium Wash</h3>
              <span className="plan-note">premium (Polishing,foam,wax,Interior cleaning)</span>
            </div>
            <div className="plan-row">
              <span>1 month</span>
              <span>(5+1 Wash)</span>
              <span className="price">₹2,999</span>
              
            </div>
            <h5>validity:up to 45 days</h5>
            <div className="plan-row">
              <span>2 months</span> 
              
              (1 Ceramic Coating <br /> 12+1 wash)
              <span className="price">₹5,999</span>
            </div>
            <h5>validity:up to 80 days</h5>
          </div>
          
          
          <div className="plan-card plan-normal">
            <div className="plan-head">
              <h3>Normal Wash</h3>
              <span className="plan-note">(Polishing,foam,wax)</span>
            </div>
            <div className="plan-row">
              <span>1 month</span>
              <span>(5+1 wash <br /> premium foam,wax) <br />(basic Interior wash)</span>
              <span className="price">₹2,299</span>
            </div>
            <h5>validity:up to 45 days</h5>
            <div className="plan-row">
              <span>2 months</span>
              <span>(1 Ceramic Coating <br />12+1 wash<br />premium foam wash)</span>
              <span className="price">₹4,999</span>
            </div>
            <h5>validity:up to 80 days</h5>
          </div>
        </div>
      </section>

      {/* ---------- FOOTER ---------- */}
      <footer className="footer">
        <h2 className="section-title">Get in touch</h2>
        <div className="contact-grid">
          <a className="contact-line" href="tel:8489647461">
            8489647461
          </a>
          <a className="contact-line" href="tel:9363912607">
            9363912607
          </a>
          <a className="contact-line" href="mailto:spinnywheels05@gmail.com">
            spinnywheels05@gmail.com
          </a>
          <span className="contact-line">Porur, Chennai</span>
        </div>
        <p className="footnote">Spinny Wheels — washed where you parked it.</p>
      </footer>
    </div>
  );
}
