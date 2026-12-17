import { useCallback, useState } from 'react'
import About from './components/About.jsx'
import Categories from './components/Categories.jsx'
import CartDrawer from './components/CartDrawer.jsx'
import Footer from './components/Footer.jsx'
import Hero from './components/Hero.jsx'
import Menu from './components/Menu.jsx'
import Navbar from './components/Navbar.jsx'
import Reservation from './components/Reservation.jsx'
import SpecialOffer from './components/SpecialOffer.jsx'
import Testimonials from './components/Testimonials.jsx'
import {
  aboutContent,
  categories,
  foodItems,
  heroContent,
  navigationLinks,
  reviews,
  specialOffer,
} from './data/foodData.js'
import './App.css'

const heroFeaturedDish = foodItems.find((item) => item.id === 'grilled-chicken-steak')

// Functional components compose the page; props pass data down to reusable sections.
function App() {
  // The cart stores products and quantities once; its count is derived below.
  const [cartItems, setCartItems] = useState([])
  const [cartOpen, setCartOpen] = useState(false)
  const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0)

  const handleAddToCart = useCallback((foodItem) => {
    setCartItems((currentItems) => {
      const alreadyAdded = currentItems.some((item) => item.id === foodItem.id)

      if (alreadyAdded) {
        return currentItems.map((item) =>
          item.id === foodItem.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        )
      }

      return [...currentItems, { ...foodItem, quantity: 1 }]
    })
  }, [])

  const handleQuantityChange = useCallback((itemId, quantity) => {
    setCartItems((currentItems) =>
      currentItems.map((item) =>
        item.id === itemId ? { ...item, quantity: Math.max(1, quantity) } : item,
      ),
    )
  }, [])

  const handleRemoveFromCart = useCallback((itemId) => {
    setCartItems((currentItems) => currentItems.filter((item) => item.id !== itemId))
  }, [])

  const handleOpenCart = useCallback(() => setCartOpen(true), [])
  const handleCloseCart = useCallback(() => setCartOpen(false), [])
  const handleOrderConfirmed = useCallback(() => setCartItems([]), [])

  return (
    <>
      <Navbar
        restaurantName="FOODIFY"
        links={navigationLinks}
        cartCount={cartCount}
        onCartClick={handleOpenCart}
      />
      <main>
        <Hero {...heroContent} featuredDish={heroFeaturedDish} />
        <About {...aboutContent} />
        <Categories categories={categories} />
        <Menu
          cartItems={cartItems}
          foodItems={foodItems}
          onAdd={handleAddToCart}
        />
        <SpecialOffer {...specialOffer} />
        <Testimonials reviews={reviews} />
        <Reservation />
      </main>
      <Footer restaurantName="FOODIFY" links={navigationLinks} />
      {cartOpen && (
        <CartDrawer
          cartItems={cartItems}
          onClose={handleCloseCart}
          onOrderConfirmed={handleOrderConfirmed}
          onQuantityChange={handleQuantityChange}
          onRemove={handleRemoveFromCart}
        />
      )}
    </>
  )
}

export default App
