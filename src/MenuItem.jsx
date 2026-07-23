function MenuItem({ name, price, description }) {
  return (
    <div className="menu-item">
      <div className="item-header">
        <h3>{name}</h3>
        <span className="price">${price}</span>
      </div>
      <p className="description">{description}</p>
    </div>
  )
}

export default MenuItem