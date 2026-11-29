import ProductCard from './ProductCard.jsx'

function ProductSection() {
  return (
    <section id="shop" className="section">
      <h2 className="section-title">Fresh from the oven</h2>
      <div className="cards">
        <ProductCard
          name="Chocolate Brownies"
          price={450}
          description="Box of 6, fudgy and warm"
          badge="Bestseller"
        />
        <ProductCard
          name="Nankhatai Box"
          price={350}
          description="Box of 12, cardamom flavour"
          badge="New"
        />
        <ProductCard
          name="Cinnamon Rolls"
          price={500}
          description="Box of 4, with cream cheese"
          badge="Bestseller"
        />
        <ProductCard name="Chocolate Chip Cookies" price={300} description="Box of 8, crunchy and chewy" badge="Popular" />
      </div>
    </section>
  )
}

export default ProductSection