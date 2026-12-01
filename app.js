import {useState, useEffect} from 'react'
import './App.css'

const API_URL =
  'https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details'

const App = () => {
  const [categories, setCategories] = useState([])
  const [activeCategory, setActiveCategory] = useState('')
  const [quantities, setQuantities] = useState({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const getRestaurantData = async () => {
      try {
        const response = await fetch(API_URL)
        const data = await response.json()

        const restaurant = Array.isArray(data) ? data[0] : data
        const menuCategories = restaurant.table_menu_list

        setCategories(menuCategories)

        if (menuCategories.length > 0) {
          setActiveCategory(menuCategories[0].menu_category)
        }
      } catch (error) {
        console.error('Error fetching restaurant menu:', error)
      } finally {
        setLoading(false)
      }
    }

    getRestaurantData()
  }, [])

  const updateQuantity = (dishId, change) => {
    setQuantities(previousQuantities => {
      const currentQuantity = previousQuantities[dishId] || 0
      const newQuantity = Math.max(0, currentQuantity + change)

      return {
        ...previousQuantities,
        [dishId]: newQuantity,
      }
    })
  }

  const cartCount = Object.values(quantities).reduce(
    (total, quantity) => total + quantity,
    0,
  )

  const selectedCategory = categories.find(
    category => category.menu_category === activeCategory,
  )

  const renderDish = dish => {
    const quantity = quantities[dish.dish_id] || 0
    const isAvailable = dish.dish_Availability

    return (
      <div className="dish-card" key={dish.dish_id}>
        <div className="dish-details">
          <div className="dish-heading">
            <span
              className={`food-type ${
                dish.dish_Type === 2 ? 'veg' : 'non-veg'
              }`}
            >
              <span className="food-dot"></span>
            </span>

            <h2>{dish.dish_name}</h2>
          </div>

          <p className="dish-price">
            {dish.dish_currency} {dish.dish_price}
          </p>

          <p className="dish-description">{dish.dish_description}</p>

          {isAvailable ? (
            <div className="quantity-control">
              <button
                type="button"
                onClick={() => updateQuantity(dish.dish_id, -1)}
              >
                -
              </button>

              <p>{quantity}</p>

              <button
                type="button"
                onClick={() => updateQuantity(dish.dish_id, 1)}
              >
                +
              </button>
            </div>
          ) : (
            <p className="unavailable">Not available</p>
          )}

          {dish.addonCat && dish.addonCat.length > 0 && (
            <p className="customization">Customizations available</p>
          )}
        </div>

        <p className="dish-calories">{dish.dish_calories} calories</p>

        <img
          className="dish-image"
          src={dish.dish_image}
          alt={dish.dish_name}
        />
      </div>
    )
  }

  return (
    <div className="restaurant-app">
      <header className="header">
        <h1>Nxt Cafe</h1>

        <div className="header-actions">
          <button type="button" className="orders-button">
            My Orders
          </button>

          <div className="cart-icon">
            🛒
            <span>{cartCount}</span>
          </div>
        </div>
      </header>

      {loading ? (
        <p className="status-message">Loading...</p>
      ) : (
        <>
          <nav className="category-tabs">
            {categories.map(category => (
              <button
                type="button"
                key={category.menu_category_id}
                className={`category-tab ${
                  activeCategory === category.menu_category ? 'active' : ''
                }`}
                onClick={() => setActiveCategory(category.menu_category)}
              >
                {category.menu_category}
              </button>
            ))}
          </nav>

          <main className="menu-container">
            {selectedCategory &&
              selectedCategory.category_dishes.map(renderDish)}
          </main>
        </>
      )}
    </div>
  )
}
export default App
