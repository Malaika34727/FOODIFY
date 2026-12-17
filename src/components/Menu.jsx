import { useState } from 'react'
import FoodCard from './FoodCard.jsx'

const filters = ['All', 'Breakfast', 'Lunch', 'Dinner', 'Desserts']

function Menu({ foodItems, cartItems, onAdd }) {
  // Component state controls the selected category; cart state stays in App.
  const [activeFilter, setActiveFilter] = useState('All')
  const visibleItems =
    activeFilter === 'All'
      ? foodItems
      : foodItems.filter((item) => item.category === activeFilter)

  return (
    <section className="section" id="menu">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">A few house favourites</span>
          <h2 className="section-heading">The <em>Foodify</em> menu.</h2>
          <p className="section-intro">
            A thoughtful mix of familiar favourites and dishes worth discovering.
          </p>
        </div>
        <div className="menu__filters" aria-label="Filter menu by category">
          {filters.map((filter) => (
            <button
              className={`menu__filter${activeFilter === filter ? ' menu__filter--active' : ''}`}
              key={filter}
              type="button"
              aria-pressed={activeFilter === filter}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
        <div className="menu__grid" aria-live="polite">
          {/* map() turns each data object into a reusable card with item props. */}
          {visibleItems.map((item) => (
            <FoodCard
              item={item}
              key={item.id}
              added={cartItems.some((cartItem) => cartItem.id === item.id)}
              onAdd={() => onAdd(item)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Menu
