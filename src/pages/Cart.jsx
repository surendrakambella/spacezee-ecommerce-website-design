import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { FiTrash2 } from 'react-icons/fi'

export default function Cart(){
  const { cart, updateQuantity, removeFromCart, getCartTotal, clearCart } = useCart()
  const navigate = useNavigate()

  const subtotal = getCartTotal()
  const shipping = subtotal > 500 ? 0 : (cart.length ? 50 : 0)
  const tax = +(subtotal * 0.18).toFixed(2)
  const total = +(subtotal + shipping + tax).toFixed(2)

  if (!cart.length) {
    return (
      <div className="container-responsive py-16 text-center">
        <h1 className="text-3xl font-bold">Your cart is empty</h1>
        <p className="text-textMedium mt-2">Add items to your cart and they will appear here.</p>
        <Link to="/categories" className="btn-gradient mt-6 inline-block">Continue Shopping</Link>
      </div>
    )
  }

  return (
    <div className="container-responsive py-10 grid grid-cols-1 lg:grid-cols-[1fr,360px] gap-8">
      <section className="space-y-4">
        {cart.map(item => (
          <div key={item.id} className="card-glass p-4 flex gap-4 items-center">
            <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded-lg"/>
            <div className="flex-1">
              <h3 className="font-semibold">{item.name}</h3>
              <div className="text-sm text-textMedium">₹{item.price} each</div>
              <div className="flex items-center gap-2 mt-2">
                <button className="px-2 py-1 border rounded" onClick={()=>updateQuantity(item.id, item.quantity-1)}>-</button>
                <span className="px-3">{item.quantity}</span>
                <button className="px-2 py-1 border rounded" onClick={()=>updateQuantity(item.id, item.quantity+1)}>+</button>
                <button className="ml-4 text-red-600 hover:underline inline-flex items-center gap-1" onClick={()=>removeFromCart(item.id)}>
                  <FiTrash2/> Remove
                </button>
              </div>
            </div>
            <div className="text-right">
              <div className="font-bold">₹{(item.price*item.quantity).toFixed(2)}</div>
            </div>
          </div>
        ))}
        <div className="flex items-center justify-between">
          <Link to="/categories" className="link-underline">Continue Shopping</Link>
          <button onClick={clearCart} className="text-sm text-red-600 hover:underline">Clear Cart</button>
        </div>
      </section>

      <aside className="h-max sticky top-24 card-glass p-5">
        <h2 className="text-xl font-bold mb-4">Order Summary</h2>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between"><span>Subtotal</span><span>₹{subtotal.toFixed(2)}</span></div>
          <div className="flex justify-between"><span>Shipping</span><span>{shipping ? `₹${shipping.toFixed(2)}` : 'Free'}</span></div>
          <div className="flex justify-between"><span>Tax (18% GST)</span><span>₹{tax.toFixed(2)}</span></div>
          <div className="border-t my-2"></div>
          <div className="flex justify-between font-bold text-lg"><span>Total</span><span>₹{total.toFixed(2)}</span></div>
        </div>
        <button className="btn-gradient w-full mt-4" onClick={()=>navigate('/contact')}>Proceed to Checkout</button>
        <p className="text-xs text-textMedium mt-2">By proceeding, you agree to our Terms & Conditions.</p>
      </aside>
    </div>
  )
}
