import Badge from './Badge.jsx'

function ProductCard({ name, price, inStock, left }) {
  return (
    <article className={inStock ? 'card' : 'card card-soldout'}>
      {!inStock && <Badge text="Sold out" />}
      <h3>{name}</h3>
      <p className="price">Rs {price}</p>
      {inStock && left < 5 && <p className="low-stock">Only {left} left!</p>}
      {inStock ? (
        <button className="add-btn">Add to box</button>
      ) : (
        <button className="add-btn" disabled>Unavailable</button>
      )}
    </article>
  )
}

export default ProductCard