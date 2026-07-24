import { useState } from 'react'
import MenuCategory from './MenuCategory'
import menuData from './menuData'
import './App.css'

function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const [tableNumber, setTableNumber] = useState('')
  const [kitchenNote, setKitchenNote] = useState('') 

  const handleNoteSubmit = (e) => {
    e.preventDefault()
    alert(`Note sent: ${kitchenNote}`)
    setKitchenNote('')
  }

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
      <h1>{menuData.restaurantName}</h1>  // ← Fixed: lowercase

      <div className="table-container">
        <input
          type="text"
          placeholder="Table number"
          value={tableNumber}
          onChange={e => setTableNumber(e.target.value)}
          className="table-input"
        />
        {tableNumber && <p>Ordering for Table {tableNumber}</p>}
      </div>

      <form onSubmit={handleNoteSubmit}>
        <input
          type="text"
          placeholder="Kitchen note"
          value={kitchenNote}
          onChange={(e) => setKitchenNote(e.target.value)}
        />
        <button type="submit">Send</button>
      </form>
      {kitchenNote && <p>Note: {kitchenNote}</p>}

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