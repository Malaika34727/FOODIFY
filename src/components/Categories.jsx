import { Cake, ChefHat, Coffee, GlassWater, Utensils } from 'lucide-react'

const categoryIcons = {
  Breakfast: Coffee,
  Lunch: Utensils,
  Dinner: ChefHat,
  Desserts: Cake,
  Drinks: GlassWater,
}

function Categories({ categories }) {
  return (
    <section className="section section--soft" id="categories">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Something for every moment</span>
          <h2 className="section-heading">Made for <em>your appetite.</em></h2>
          <p className="section-intro">
            From an easy morning to a long, candlelit evening, there is always something good on the table.
          </p>
        </div>
        <div className="categories__grid">
          {categories.map((category) => {
            const CategoryIcon = categoryIcons[category.name]

            return (
              <a className="category-card" href="#menu" key={category.name}>
                <img src={category.image} alt={category.imageAlt} loading="lazy" />
                <div className="category-card__copy">
                  <div className="category-card__title">
                    <h3>{category.name}</h3>
                    {CategoryIcon && <CategoryIcon size={17} strokeWidth={1.5} aria-hidden="true" />}
                  </div>
                  <p>{category.description}</p>
                </div>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Categories
