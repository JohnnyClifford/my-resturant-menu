import MenuCategory from './MenuCategory'
import menuData from './MenuData'
import './App.css'

function App() {
  return (
    <div className="app-container">
      <h1>{menuData.restaurantName}</h1>
      
      {menuData.categories.map((category, index) => (
        <MenuCategory 
          key={index}
          category={category.category}
          items={category.items}
        />
      ))}
    </div>
  )
}

export default App