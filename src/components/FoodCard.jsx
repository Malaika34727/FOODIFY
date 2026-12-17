import { ArrowRight, Check, ShoppingBag, Star } from 'lucide-react'

function FoodCard({ item, onAdd, added }) {
  const { name, category, description, price, rating, image, imageAlt } = item

  return (
    <article className="food-card">
      <div className="food-card__image-wrap">
        <img className="food-card__image" src={image} alt={imageAlt} loading="lazy" />
        <span className="food-card__rating">
          <Star size={11} /> {rating.toFixed(1)}
        </span>
      </div>
      <div className="food-card__body">
        <span className="food-card__category">{category}</span>
        <div className="food-card__title-row">
          <h3 className="food-card__title">{name}</h3>
          <span className="food-card__price">Rs. {price.toLocaleString('en-PK')}</span>
        </div>
        <p className="food-card__description">{description}</p>
        <div className="food-card__footer">
          <span
            className="food-card__added"
            role={added ? 'status' : undefined}
            aria-live={added ? 'polite' : undefined}
          >
            {added ? <><Check size={12} /> In your bag</> : null}
          </span>
          <button
            className={`button button--small food-card__add-button${added ? ' food-card__add-button--added' : ''}`}
            type="button"
            onClick={onAdd}
            aria-label={`Add ${name} to cart`}
          >
            {added ? <Check size={14} aria-hidden="true" /> : <ShoppingBag size={14} aria-hidden="true" />}
            <span>{added ? 'Added' : 'Add to cart'}</span>
            <ArrowRight className="food-card__add-arrow" size={13} aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  )
}

export default FoodCard
