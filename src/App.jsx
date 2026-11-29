import ShopHeader from './components/layout/ShopHeader.jsx'
import ProductSection from './components/products/ProductSection.jsx'
import ReviewSection from './components/reviews/ReviewSection.jsx'
import CartSummary from './components/order/CartSummary.jsx'
import Footer from './components/layout/Footer.jsx'
import Broken from './Broken.jsx'

function App() {
  return (
    <div className="page">
      <ShopHeader />
       <Broken />
      <ProductSection />
      <ReviewSection />
      <CartSummary />
      <Footer />
    </div>
  )
}

export default App