import { cart } from '../../data/cart.js'

function CartSummary() {
  if (cart.length === 0) {
    return (
      <section id="order" className="section">
        <div className="order-box">
          <h2 className="order-title">Your box</h2>
          <p className="order-line">Your box is empty. Add something yummy!</p>
        </div>
      </section>
    )
  }

  let subtotal = 0
  for (let i = 0; i < cart.length; i++) {
    subtotal = subtotal + cart[i].price * cart[i].qty
  }

  const delivery = subtotal >= 3000 ? 0 : 100
  const total = subtotal + delivery

  return (
    <section id="order" className="section">
      <div className="order-box">
        <h2 className="order-title">Your box</h2>

        {cart.map((item) => (
          <div className="cart-row" key={item.id}>
            <span>{item.name} × {item.qty}</span>
            <strong>Rs {item.price * item.qty}</strong>
          </div>
        ))}

        <div className="cart-row">
          <span>Delivery</span>
          <strong>{delivery === 0 ? 'Free' : 'Rs ' + delivery}</strong>
        </div>

        <div className="cart-row cart-total">
          <span>Total</span>
          <strong>Rs {total}</strong>
        </div>
      </div>
    </section>
  )
}

export default CartSummary