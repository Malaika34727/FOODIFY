import { ArrowRight } from 'lucide-react'

function SpecialOffer({ title, description, discount, image, imageAlt }) {
  return (
    <section className="section section--soft" aria-label="Special offer">
      <div className="container">
        <div className="offer">
          <div className="offer__copy">
            <span className="eyebrow">A little something extra</span>
            <span className="offer__discount">
              <strong>{discount.split(' ')[0]}</strong>
              {discount.split(' ').slice(1).join(' ')}
            </span>
            <h2 className="section-heading">{title}</h2>
            <p className="offer__description">{description}</p>
            <a className="button" href="#reservation">
              Reserve your table <ArrowRight size={14} />
            </a>
          </div>
          <div className="offer__visual">
            <img className="offer__image" src={image} alt={imageAlt} loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default SpecialOffer
