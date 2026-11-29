import Badge from './Badge.jsx'

function ProductCard({ name, price, description, badge }) {
  return (
    <article className="card">
      <Badge text={badge} />
      <h3>{name}</h3>
      <p className="card-desc">{description}</p>
      <p className="price">Rs {price}</p>
    </article>
  )
}

export default ProductCard