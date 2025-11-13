import { Link } from 'react-router-dom'
import { FiHeart, FiStar } from 'react-icons/fi'
import { useState } from 'react'
import { useCart } from '../context/CartContext'

export default function ProductCard({ product }){
  const { addToCart } = useCart()
  const [loading, setLoading] = useState(false)

  const handleAdd = async (e) => {
    e.preventDefault()
    e.stopPropagation()
    setLoading(true)
    setTimeout(() => {
      addToCart(product, 1)
      setLoading(false)
    }, 300)
  }

  return (
    <Link to={`/product/${product.id}`} className="card-glass overflow-hidden group block">
      <div className="relative">
        <img src={product.image} alt={product.name} className="w-full h-56 object-cover transition-transform duration-300 group-hover:scale-105"/>
        {product.discount ? (
          <span className="absolute top-2 left-2 bg-accent text-white text-xs font-semibold px-2 py-1 rounded-md">{product.discount}% OFF</span>
        ) : null}
        <button aria-label="Wishlist" className="absolute top-2 right-2 bg-white/90 rounded-full p-2 shadow hover:scale-110 transition-transform"><FiHeart/></button>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-sm min-h-[40px] overflow-hidden text-ellipsis">{product.name}</h3>
        <div className="flex items-center gap-1 mt-1 text-yellow-500">
          {Array.from({ length: 5 }).map((_, i) => (
            <FiStar key={i} className={i < Math.round(product.rating) ? 'fill-yellow-500' : ''}/>
          ))}
          <span className="text-xs text-textMedium ml-1">({product.reviews})</span>
        </div>
        <div className="flex items-center gap-2 mt-2">
          <span className="text-lg font-bold">₹{product.price}</span>
          {product.originalPrice && (
            <span className="text-sm text-textMedium line-through">₹{product.originalPrice}</span>
          )}
        </div>
        <button onClick={handleAdd} className="btn-gradient w-full mt-3 disabled:opacity-70" disabled={loading}>
          {loading ? 'Adding...' : 'Add to Cart'}
        </button>
      </div>
    </Link>
  )
}
