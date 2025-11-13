import { useParams, Link, useNavigate } from 'react-router-dom'
import products from '../data/products'
import ImageCarousel from '../components/ImageCarousel'
import { FiStar } from 'react-icons/fi'
import { useState, useMemo } from 'react'
import { useCart } from '../context/CartContext'
import ProductCard from '../components/ProductCard'

export default function ProductDetails(){
  const { id } = useParams()
  const navigate = useNavigate()
  const product = products.find(p => String(p.id) === String(id))
  const { addToCart } = useCart()
  const [qty, setQty] = useState(1)

  const related = useMemo(() => {
    if(!product) return []
    return products.filter(p => p.category === product.category && p.id !== product.id).slice(0,4)
  }, [product])

  if (!product) {
    return (
      <div className="container-responsive py-12">
        <p className="text-lg">Product not found.</p>
        <button className="btn-gradient mt-3" onClick={()=>navigate(-1)}>Go Back</button>
      </div>
    )
  }

  const add = () => addToCart(product, qty)

  return (
    <div className="container-responsive py-8">
      {/* Breadcrumb */}
      <nav className="text-sm text-textMedium mb-4">
        <Link to="/" className="hover:underline">Home</Link> <span>/</span> <Link to={`/${product.category === 'kids-toys' ? 'kids-toys' : 'women-clothing'}`} className="hover:underline">{product.category === 'kids-toys' ? 'Kids Toys' : 'Women Clothing'}</Link> <span>/</span> <span className="text-textDark">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div>
          <ImageCarousel images={product.images} />
        </div>
        <div>
          <h1 className="text-3xl font-bold">{product.name}</h1>
          <div className="flex items-center gap-2 mt-2 text-yellow-500">
            {Array.from({ length: 5 }).map((_, i) => (
              <FiStar key={i} className={i < Math.round(product.rating) ? 'fill-yellow-500' : ''}/>
            ))}
            <span className="text-sm text-textMedium">{product.rating} • {product.reviews} reviews</span>
          </div>
          <div className="flex items-center gap-3 mt-3">
            <span className="text-3xl font-extrabold">₹{product.price}</span>
            <span className="text-lg text-textMedium line-through">₹{product.originalPrice}</span>
            <span className="bg-accent text-white px-2 py-1 rounded-md text-sm font-semibold">{product.discount}% OFF</span>
          </div>

          <div className="mt-5">
            <div className="font-semibold mb-1">Quantity</div>
            <div className="inline-flex items-center border rounded-lg overflow-hidden">
              <button onClick={()=>setQty(q=>Math.max(1,q-1))} className="px-3 py-2">-</button>
              <span className="px-4">{qty}</span>
              <button onClick={()=>setQty(q=>q+1)} className="px-3 py-2">+</button>
            </div>
          </div>

          <div className="flex gap-3 mt-6">
            <button onClick={add} className="btn-gradient">Add to Cart</button>
            <button onClick={()=>{ add(); navigate('/cart') }} className="btn-gradient bg-gradient-to-r from-pink-500 to-rose-500">Buy Now</button>
          </div>

          <div className="mt-8">
            <h3 className="text-xl font-bold mb-2">Product Description</h3>
            <p className="text-textMedium leading-relaxed">{product.description} This product comes with hassle-free returns and standard warranty against manufacturing defects.</p>
            <ul className="list-disc pl-6 mt-3 text-sm text-textMedium space-y-1">
              <li>In Stock: {product.inStock ? 'Yes' : 'No'}</li>
              <li>Category: {product.category}</li>
              <li>Type: {product.subcategory}</li>
            </ul>
          </div>
        </div>
      </div>

      <section className="mt-12">
        <h3 className="text-2xl font-bold mb-4">Related Products</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {related.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
    </div>
  )
}
