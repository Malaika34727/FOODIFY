
import {
  ArrowDown,
  ArrowRight,
  Camera,
  Sparkles,
  UsersRound,
} from 'lucide-react'

function Hero({ title, subtitle, image, imageAlt, featuredDish }) {
  const [firstLine, ...rest] = title.split(', ')

  const particles = Array.from({ length: 26 }, (_, index) => index)

  return (
    <section className="hero" id="home">

      {/* Cinematic background */}
      <div className="hero__background">
        <img
          className="hero__image"
          src={image}
          alt={imageAlt}
        />
        <div className="hero__shade" />
        <div className="hero__light-beam" />
        <div className="hero__gold-glow" />
      </div>

      {/* Animated golden particles */}
      <div className="hero__particles" aria-hidden="true">
        {particles.map((particle) => (
          <span
            className="hero__particle"
            key={particle}
            style={{ '--particle-index': particle }}
          />
        ))}
      </div>

      {/* Decorative rings */}
      <div className="hero__rings" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>

      <div className="hero__layout">
        <div className="hero__content">
          <div className="hero__eyebrow">
            <span className="hero__eyebrow-line" />
            <Sparkles size={13} aria-hidden="true" />
            <span>THE ART OF DINING WELL</span>
          </div>

          <h1 className="hero__title">
            <span className="hero__title-first">{firstLine},</span>
            <span className="hero__title-gold">{rest.join(', ')}</span>
          </h1>

          <div className="hero__title-underline" />

          <p className="hero__subtitle">{subtitle}</p>

          <div className="hero__actions">
            <a className="button hero__button" href="#menu">
              Explore Menu
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a
              className="button button--outline hero__button-outline"
              href="#reservation"
            >
              Reserve a Table
            </a>
          </div>

          <nav className="hero__socials" aria-label="Social media">
            <a href="https://www.instagram.com/" aria-label="Instagram">
              <Camera size={16} aria-hidden="true" />
            </a>
            <a href="https://www.facebook.com/" aria-label="Facebook">
              <UsersRound size={16} aria-hidden="true" />
            </a>
          </nav>
        </div>

        <div className="hero__visual">
          <div className="hero__dish-frame">
            <span className="hero__dish-orbit" aria-hidden="true" />
            <img
              className="hero__dish-image"
              src={featuredDish.image}
              alt={featuredDish.imageAlt}
              fetchPriority="high"
            />
            <span className="hero__dish-glint" aria-hidden="true" />
          </div>
          <div className="hero__dish-caption">
            <span>FROM OUR KITCHEN</span>
            <strong>{featuredDish.name}</strong>
          </div>
        </div>
      </div>

      {/* Discover indicator */}
      <a
        className="hero__note"
        href="#about"
        aria-label="Scroll to discover FOODIFY"
      >
        <span className="hero__scroll-line" />
        <span>DISCOVER</span>
        <ArrowDown size={15} aria-hidden="true" />
        <span className="hero__scroll-line" />
      </a>

      {/* Bottom decorative line */}
      <div className="hero__bottom-line" />

    </section>
  )
}

export default Hero
