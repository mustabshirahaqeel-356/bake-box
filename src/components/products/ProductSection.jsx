import ProductCard from './ProductCard.jsx'
import { products } from '../../data/products.js'

function ProductSection() {
  return (
    <section id="shop" className="section">
      <h2 className="section-title">Fresh from the oven</h2>
      <div className="cards">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            name={product.name}
            price={product.price}
            inStock={product.inStock}
            left={product.left}
          />
        ))}
      </div>
    </section>
  )
}

export default ProductSection