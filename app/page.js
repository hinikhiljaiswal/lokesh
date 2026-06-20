import Image from "next/image";
import LeadForm from "@/app/components/LeadForm";

const services = [
  "Sale",
  "Renting",
  "Purchase",
  "Collaboration",
  "Flat",
  "Plot",
  "Farm House",
  "Kothi"
];

const stats = [
  ["8+", "Property services"],
  ["2", "Direct contact numbers"],
  ["500", "Visiting charge"]
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top">
          Urban Hommes
        </a>
        <nav aria-label="Main navigation">
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">Building homes for future</p>
          <h1>Urban Hommes Builder & Property Dealer</h1>
          <p>
            Trusted guidance for property sale, renting, purchase,
            collaboration, flats, plots, farm houses and kothi requirements.
          </p>
          <div className="hero-actions">
            <a className="primary-btn" href="tel:8766325600">
              Call 8766325600
            </a>
            <a className="secondary-btn" href="#contact">
              Send Inquiry
            </a>
          </div>
        </div>
        <div className="hero-media">
          <Image
            src="/images/builder-profile.jpg"
            alt="Urban Hommes builder profile"
            width={900}
            height={1200}
            priority
          />
        </div>
      </section>

      <section className="stats-band" aria-label="Business highlights">
        {stats.map(([value, label]) => (
          <div key={label}>
            <strong>{value}</strong>
            <span>{label}</span>
          </div>
        ))}
      </section>

      <section className="content-section" id="services">
        <div className="section-heading">
          <p className="eyebrow">What we do</p>
          <h2>Property solutions from visit to final deal</h2>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <article key={service} className="service-card">
              <span>{service}</span>
              <p>
                Personal support for clear documentation, site visits,
                negotiation and deal closure.
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="about-image">
          <Image
            src="/images/urban-hommes-sign.jpg"
            alt="Urban Hommes office signboard"
            width={900}
            height={1350}
          />
        </div>
        <div className="about-copy">
          <p className="eyebrow">About Urban Hommes</p>
          <h2>Local property dealing with builder experience</h2>
          <p>
            Urban Hommes works with buyers, sellers, tenants, landlords and
            property owners who want dependable help in real estate decisions.
            The team handles sale, rent, purchase and collaboration
            requirements for homes, plots and farm houses.
          </p>
          <div className="contact-card">
            <span>Direct contact</span>
            <a href="tel:8766325600">8766325600</a>
            <a href="tel:9315908500">9315908500</a>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div>
          <p className="eyebrow">Start here</p>
          <h2>Share your property requirement</h2>
          <p>
            Send your details and the office can follow up for a visit,
            brokerage discussion or available property options.
          </p>
        </div>
        <LeadForm />
      </section>

      <footer>
        <strong>Urban Hommes</strong>
        <span>Sale | Renting | Purchase | Collaboration | Flat | Plot</span>
      </footer>
    </main>
  );
}
