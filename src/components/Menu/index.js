import './index.css'

const MenuCategory = ({category, activeTab, setActiveTab}) => {
  const handleClick = () => {
    setActiveTab(category)
  }

  return (
    <button
      className={`menu-item ${activeTab === category ? 'active-tab' : ''}`}
      type="button"
      onClick={handleClick}
    >
      {category}
    </button>
  )
}

export default MenuCategory
