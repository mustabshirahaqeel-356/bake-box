function ProductCard({ name, price }) {
  return (
    <article className="card">
      <h3>{name}</h3>
      <p className="price">Rs {price}</p>
    </article>
  )
}

export default ProductCard