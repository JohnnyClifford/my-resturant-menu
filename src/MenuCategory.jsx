import MenuItem from './MenuItem'

function MenuCategory({ category, items }) {
  return (
    <div className="menu-category">
      <h2>{category}</h2>
      <div className="items-container">
        {items.map(item => (
          <MenuItem 
            key={item.id}
            name={item.name}
            price={item.price}
            description={item.description}
          />
        ))}
      </div>
    </div>
  )
}

export default MenuCategory