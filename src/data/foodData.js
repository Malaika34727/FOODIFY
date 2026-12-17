export const navigationLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Categories', href: '#categories' },
  { label: 'Menu', href: '#menu' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Reservation', href: '#reservation' },
]

export const heroContent = {
  title: 'Taste, the extraordinary.',
  subtitle:
    'Experience fine dining like never before – where every bite is a celebration.',
  image: '/assets/foodify-luxury-interior.png',
  imageAlt: 'Five-star dining room with golden chandeliers and walnut interiors',
}

export const aboutContent = {
  heading: 'Where Flavor Meets Elegance.',
  description:
    'At FOODIFY, every plate begins with the best of the season and ends with a moment worth sharing. Our chefs bring together timeless technique, local ingredients, and a curious spirit to create dining that feels both special and wonderfully familiar.',
  image:
    'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=85',
  imageAlt: 'An intimate candlelit dinner setting',
}

export const categories = [
  {
    name: 'Breakfast',
    description: 'Slow mornings, beautifully begun.',
    image:
      'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=700&q=82',
    imageAlt: 'A fresh breakfast spread with fruit and pancakes',
  },
  {
    name: 'Lunch',
    description: 'A midday moment, made memorable.',
    image:
      'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=82',
    imageAlt: 'Colorful fresh lunch bowl',
  },
  {
    name: 'Dinner',
    description: 'An evening worth lingering over.',
    image:
      'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=700&q=82',
    imageAlt: 'A beautifully plated dinner course',
  },
  {
    name: 'Desserts',
    description: 'A little sweetness to end the night.',
    image:
      'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=700&q=82',
    imageAlt: 'Elegant glazed dessert pastries',
  },
  {
    name: 'Drinks',
    description: 'Something lovely to raise a glass to.',
    image:
      'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=700&q=82',
    imageAlt: 'Craft cocktails served at the bar',
  },
]

export const foodItems = [
  {
    id: 'royal-beef-burger',
    name: 'Royal Beef Burger',
    category: 'Lunch',
    description: 'Smash-grilled beef, aged cheddar, caramelised onion, house sauce.',
    price: 1850,
    rating: 4.9,
    image:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=85',
    imageAlt: 'Juicy gourmet beef burger with golden fries',
  },
  {
    id: 'creamy-alfredo-pasta',
    name: 'Creamy Alfredo Pasta',
    category: 'Dinner',
    description: 'Silky parmesan cream, cracked pepper, fresh garden herbs.',
    price: 2200,
    rating: 4.8,
    image:
      'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=800&q=85',
    imageAlt: 'Creamy pasta finished with herbs and parmesan',
  },
  {
    id: 'margherita-pizza',
    name: 'Italian Margherita Pizza',
    category: 'Lunch',
    description: 'Wood-fired crust, slow tomato, fior di latte, basil.',
    price: 1950,
    rating: 4.9,
    image:
      'https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=800&q=85',
    imageAlt: 'Freshly baked margherita pizza',
  },
  {
    id: 'grilled-chicken-steak',
    name: 'Grilled Chicken Steak',
    category: 'Dinner',
    description: 'Herb-marinated chicken, seasonal greens, pepper jus.',
    price: 2850,
    rating: 4.7,
    image:
      'https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=800&q=85',
    imageAlt: 'Grilled chicken served with vegetables',
  },
  {
    id: 'sushi-platter',
    name: 'Premium Sushi Platter',
    category: 'Dinner',
    description: 'Chef-selected nigiri, maki rolls, pickled ginger, wasabi.',
    price: 3450,
    rating: 5.0,
    image:
      'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=85',
    imageAlt: 'Assorted fresh sushi rolls and nigiri',
  },
  {
    id: 'chocolate-lava-cake',
    name: 'Chocolate Lava Cake',
    category: 'Desserts',
    description: 'Warm dark chocolate centre, vanilla bean ice cream.',
    price: 1250,
    rating: 4.9,
    image:
      'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=85',
    imageAlt: 'Rich chocolate dessert with a soft centre',
  },
  {
    id: 'crispy-chicken-wings',
    name: 'Crispy Chicken Wings',
    category: 'Dinner',
    description: 'Buttermilk-crisp wings, smoked honey glaze, lime.',
    price: 1550,
    rating: 4.8,
    image:
      'https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=800&q=85',
    imageAlt: 'Crispy glazed chicken wings',
  },
  {
    id: 'strawberry-dessert',
    name: 'Fresh Strawberry Dessert',
    category: 'Desserts',
    description: 'Vanilla mascarpone, ripe berries, almond shortbread.',
    price: 1450,
    rating: 4.8,
    image:
      'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=800&q=85',
    imageAlt: 'Fresh strawberry and cream dessert',
  },
  {
    id: 'golden-morning-toast',
    name: 'Golden Morning Toast',
    category: 'Breakfast',
    description: 'Sourdough, whipped ricotta, seasonal fruit, local honey.',
    price: 1150,
    rating: 4.7,
    image:
      'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=85',
    imageAlt: 'Fresh breakfast toast and eggs',
  },
]

export const specialOffer = {
  title: 'A Special Experience Awaits.',
  description:
    'Gather your favourite people around the table. Enjoy 25% off our chef’s selection when you reserve a table this week.',
  discount: '25% OFF',
  image:
    'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1100&q=85',
  imageAlt: 'A carefully prepared chef special with fresh ingredients',
}

export const reviews = [
  {
    name: 'Ayesha Khan',
    detail: 'A dinner to remember',
    review:
      'The food was exceptional, but the warmth of the team made the evening. We already have our next visit planned.',
    rating: 5,
  },
  {
    name: 'Omar Siddiqui',
    detail: 'A new favourite',
    review:
      'Every detail felt considered, from the first welcome to the last bite. The pasta is something truly special.',
    rating: 5,
  },
  {
    name: 'Zara Malik',
    detail: 'Perfect little escape',
    review:
      'Beautiful atmosphere, generous flavours, and a dessert I am still thinking about. FOODIFY gets everything right.',
    rating: 5,
  },
]
