import { useState } from 'react'
import MenuCategory from './MenuCategory'
import menuData from './MenuData'
import './App.css'

function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const filteredCategories = menuData.categories
    .map(category => {
      const filteredItems = category.items.filter(item =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
      return {
        ...category,
        items: filteredItems
      }
    })

    .filter(category => category.items.length > 0)

  return (
    <div className="app-container">
      <h1>{menuData.restaurantName}</h1>
      
      <div className="search-container">
        <input
          type="text"
          placeholder="Search menu items"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        {searchTerm && (
          <button 
            className="clear-search"
            onClick={() => setSearchTerm('')}
          >
            ✕
          </button>
        )}
      </div>

      {searchTerm && (
        <p className="results-count">
          Found {filteredCategories.reduce((total, cat) => total + cat.items.length, 0)} items
        </p>
      )}

      {filteredCategories.length > 0 ? (
        filteredCategories.map((category, index) => (
          <MenuCategory 
            key={index}
            category={category.category}
            items={category.items}
          />
        ))
      ) : (
        <p className="no-results">No items found.</p>
      )}
    </div>
  )
}

export default App