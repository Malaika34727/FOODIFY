import { Star } from 'lucide-react'

function ReviewCard({ review }) {
  const { name, detail, review: quote, rating } = review

  return (
    <article className="review-card">
      <span className="review-card__quote" aria-hidden="true">“</span>
      <div
        className="review-card__stars"
        role="img"
        aria-label={`${rating} out of 5 stars`}
      >
        {Array.from({ length: rating }, (_, index) => (
          <Star key={index} size={12} aria-hidden="true" />
        ))}
      </div>
      <p className="review-card__text">“{quote}”</p>
      <div className="review-card__person">
        <span className="review-card__avatar" aria-hidden="true">{name.charAt(0)}</span>
        <div>
          <p className="review-card__name">{name}</p>
          <p className="review-card__detail">{detail}</p>
        </div>
      </div>
    </article>
  )
}

function Testimonials({ reviews }) {
  return (
    <section className="section" id="reviews">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Kind words from our table</span>
          <h2 className="section-heading">Good food. <em>Good company.</em></h2>
          <p className="section-intro">
            The best part of what we do is sharing it with you.
          </p>
        </div>
        <div className="reviews__grid">
          {reviews.map((review) => (
            <ReviewCard key={review.name} review={review} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
