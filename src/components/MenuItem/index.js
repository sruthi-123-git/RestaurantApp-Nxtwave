import './index.css'

const MenuItemCard = ({dishDetails, count, onQuantityChange}) => {
  const {
    dishId,
    dishName,
    dishDescription,
    dishImage,
    dishPrice,
    dishCurrency,
    dishCalories,
    addonCat,
    dishAvailability,
    dishType,
  } = dishDetails

  // Veg = 1, Non-veg = anything else
  const markColor = dishType === 1 ? 'markColor' : 'nonVegColor'

  return (
    <li className="food-item-container">
      <div className="food-item-details-container">
        {/* veg / non-veg indicator */}
        <div className="mark-container">
          <div className={`mark ${markColor}`} />
        </div>

        {/* Dish Details */}
        <div>
          <h1 className="dishName">{dishName}</h1>

          <p className="dish-price">
            {dishCurrency} {dishPrice}
          </p>

          {dishDescription && (
            <p className="dishDescription">{dishDescription}</p>
          )}

          {/* Counter / availability */}
          {dishAvailability ? (
            <div className="counter-container">
              <button
                type="button"
                className="quantity-button"
                disabled={count === 0}
                onClick={() => onQuantityChange(dishId, -1)}
                data-testid="decrement-count"
              >
                -
              </button>

              <span className="dish-quantity">{count}</span>

              <button
                type="button"
                className="quantity-button"
                onClick={() => onQuantityChange(dishId, 1)}
                data-testid="increment-count"
              >
                +
              </button>
            </div>
          ) : (
            <p className="not-available">Not available</p>
          )}

          {/* Customization text */}
          {addonCat && addonCat.length > 0 && (
            <p className="cart-available">Customizations available</p>
          )}
        </div>
      </div>

      {/* Dish Image & Calories */}
      <div className="food-item-image-container">
        {dishCalories && (
          <p className="food-calories">{dishCalories} calories</p>
        )}

        <img
          src={dishImage}
          alt={dishName}
          className="food-item-image"
          width={100}
          height={100}
        />
      </div>
    </li>
  )
}

export default MenuItemCard
