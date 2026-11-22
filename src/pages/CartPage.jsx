import { useState } from 'react'
import { useNavigate } from 'react-router'
import { useCart } from '../hooks/useCart.js'
import { useAuth } from '../hooks/useAuth.js'
import { placeOrders } from '../services/orders.js'
import CheckoutForm from '../components/CheckoutForm.jsx'

function CartPage() {
  const { cart, total, changeQty, removeFromCart, clearCart } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState('')

  async function handlePlaceOrder(details) {
    setError('')
    try {
      await placeOrders(user, cart, details)
      clearCart()
      navigate('/orders')
    } catch (err) {
      setError(`Could not place the order: ${err.message}`)
    }
  }

  return (
    <section>
      <h2 className="section-title">Your cart</h2>
      {cart.length === 0 ? (
        <div className="card">
          <p className="muted">Your cart is empty.</p>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="card">
            <ul className="cart-list">
              {cart.map(({ item, qty }) => (
                <li key={item.id} className="cart-line">
                  <div>
                    <p className="cart-name">{item.name}</p>
                    <p className="muted">
                      {item.vendorName ? `${item.vendorName} · ` : ''}RM {item.price.toFixed(2)} each
                    </p>
                  </div>
                  <div className="qty">
                    <button type="button" onClick={() => changeQty(item.id, -1)}>-</button>
                    <span>{qty}</span>
                    <button type="button" onClick={() => changeQty(item.id, 1)}>+</button>
                  </div>
                  <p className="line-total">RM {(item.price * qty).toFixed(2)}</p>
                  <button
                    type="button"
                    className="link"
                    style={{ color: 'var(--muted)' }}
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
            <p className="cart-total">Total: RM {total.toFixed(2)}</p>
          </div>

          <div className="card">
            {error && <p className="field-error" role="alert">{error}</p>}
            <CheckoutForm
              defaultName={user?.displayName ?? ''}
              onPlaceOrder={handlePlaceOrder}
            />
          </div>
        </div>
      )}
    </section>
  )
}

export default CartPage