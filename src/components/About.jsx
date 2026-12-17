import { ArrowRight, Check } from 'lucide-react'

function About({ heading, description, image, imageAlt }) {
  const highlights = ['Locally sourced produce', 'Crafted by our chefs', 'Seasonal menu', 'Made with intention']

  return (
    <section className="section" id="about">
      <div className="container about__grid">
        <div className="about__visual">
          <img className="about__image" src={image} alt={imageAlt} loading="lazy" />
          <div className="about__stamp" aria-label="Serving guests since 2012">
            <strong>12</strong>
            <span>years of<br />gathering</span>
          </div>
        </div>
        <div className="about__copy">
          <span className="eyebrow">A little about us</span>
          <h2 className="section-heading">{heading}</h2>
          <p className="about__description">{description}</p>
          <ul className="about__highlights">
            {highlights.map((highlight) => (
              <li key={highlight}>
                <Check size={14} strokeWidth={1.8} />
                {highlight}
              </li>
            ))}
          </ul>
          <a className="button button--outline" href="#categories">
            Our kitchen <ArrowRight size={14} />
          </a>
        </div>
      </div>
    </section>
  )
}

export default About
