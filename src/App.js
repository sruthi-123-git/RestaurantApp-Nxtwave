import {useState, useEffect} from 'react'
import Header from './components/Header'
import MenuItemCard from './components/MenuItem'
import MenuCategory from './components/Menu'
import './App.css'

const App = () => {
  const [dishData, setDishData] = useState([])
  const [menuList, setMenuList] = useState([])
  const [activeTab, setActiveTab] = useState('')
  const [cartItems, setCartItems] = useState({})
  const [cartCount, setCartCount] = useState(0)
  const [isLoading, setIsLoading] = useState(true)

  // --------------------------------------------------------------
  // FIXED: Fetch food data from API (NEW STRUCTURE)
  // --------------------------------------------------------------
  useEffect(() => {
    const fetchFoodData = async () => {
      const url =
        'https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details'

      try {
        setIsLoading(true)

        const response = await fetch(url)
        if (!response.ok) throw new Error('Failed to fetch')

        const rawData = await response.json()

        // API can return array OR object → normalize it
        const data = Array.isArray(rawData) ? rawData[0] : rawData

        if (!data || !data.table_menu_list) {
          throw new Error('Invalid API format')
        }

        // Format the menu list
        const formattedData = data.table_menu_list.map(menu => ({
          menuName: menu.menu_category,
          dishes: menu.category_dishes.map(dish => ({
            dishId: dish.dish_id,
            dishName: dish.dish_name,
            dishImage: dish.dish_image,
            dishDescription: dish.dish_description,
            dishCurrency: dish.dish_currency,
            dishPrice: dish.dish_price,
            dishCalories: dish.dish_calories,
            addonCat: dish.addonCat || [],
            dishAvailability: dish.dish_Availability,
            dishType: dish.dish_Type,
          })),
        }))

        setDishData(formattedData)

        const categories = formattedData.map(menu => menu.menuName)
        setMenuList(categories)

        if (categories.length > 0) {
          setActiveTab(categories[0]) // first tab active
        }

        setIsLoading(false)
      } catch (error) {
        console.error('Error fetching data:', error)
        setIsLoading(false)
      }
    }

    fetchFoodData()
  }, [])

  // --------------------------------------------------------------
  // FIXED: Cart Quantity Update
  // --------------------------------------------------------------
  const handleQuantityChange = (dishId, change) => {
    setCartItems(prev => {
      const currentQty = prev[dishId] || 0

      if (change < 0 && currentQty === 0) return prev

      const newQty = Math.max(currentQty + change, 0)

      const updated = {...prev, [dishId]: newQty}

      if (newQty === 0) delete updated[dishId]

      // recalculate total cart count
      const total = Object.values(updated).reduce((sum, v) => sum + v, 0)
      setCartCount(total)

      return updated
    })
  }

  // Filter dishes by selected category
  const filteredData = dishData.filter(item => item.menuName === activeTab)

  if (isLoading) {
    return <div className="loading">Loading...</div>
  }

  return (
    <>
      <Header cartCount={cartCount} />

      <div className="app-container">
        {/* DYNAMIC TABS --- NOT HARDCODED */}
        <div className="menu-bar">
          {menuList.map(category => (
            <MenuCategory
              key={category}
              category={category}
              activeTab={activeTab}
              setActiveTab={setActiveTab}
            />
          ))}
        </div>

        {/* DISHES LIST */}
        {filteredData.length === 0 ? (
          <p>No dishes available</p>
        ) : (
          filteredData.map(menu => (
            <div key={menu.menuName} className="dishes-container">
              <ul>
                {menu.dishes.map(dish => (
                  <MenuItemCard
                    key={dish.dishId}
                    dishDetails={dish}
                    count={cartItems[dish.dishId] || 0}
                    onQuantityChange={handleQuantityChange}
                  />
                ))}
              </ul>
            </div>
          ))
        )}
      </div>
    </>
  )
}

export default App
