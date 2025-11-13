import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { FiHeart, FiUser, FiShoppingCart, FiSearch, FiMenu, FiX } from 'react-icons/fi'
import { useCart } from '../context/CartContext'
import logoUrl from '../../image logo .jpg'

const navLinkClass = ({ isActive }) =>
  `px-3 py-2 rounded-md transition-colors ${isActive ? 'text-white bg-black/20' : 'text-white/90 hover:text-white hover:bg-white/10'}`

export default function Navbar() {
  const { getCartCount } = useCart()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const onSearch = (e) => {
    e.preventDefault()
    navigate(`/categories?q=${encodeURIComponent(query.trim())}`)
    setMobileOpen(false)
  }

  return (
    <header className="sticky top-0 z-50">
      <div className="gradient-primary backdrop-blur-md bg-opacity-70 shadow-lg">
        <nav className="container-responsive flex items-center justify-between py-3">
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-2">
              <img src={logoUrl} alt="Digi Mart" className="w-9 h-9" />
              <span className="text-white font-bold text-lg hidden sm:block">Digi Mart</span>
            </Link>
          </div>

          <form onSubmit={onSearch} className="hidden md:flex items-center flex-1 max-w-xl mx-6">
            <div className="w-full flex items-center bg-white/90 rounded-lg shadow-sm focus-within:ring-2 focus-within:ring-white/60">
              <FiSearch className="mx-3 text-textMedium" />
              <input
                type="text"
                placeholder="Search products..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full bg-transparent outline-none py-2 pr-3 text-textDark"
              />
            </div>
          </form>

          <div className="hidden lg:flex items-center gap-3 text-white">
            <NavLink to="/" className={navLinkClass}>Home</NavLink>
            <NavLink to="/categories" className={navLinkClass}>Categories</NavLink>
            <NavLink to="/kids-toys" className={navLinkClass}>Kids Toys</NavLink>
            <NavLink to="/women-clothing" className={navLinkClass}>Women Clothing</NavLink>
            <NavLink to="/about" className={navLinkClass}>About</NavLink>
            <NavLink to="/contact" className={navLinkClass}>Contact</NavLink>
          </div>

          <div className="flex items-center gap-4 text-white">
            <button aria-label="Wishlist" className="relative hover:scale-110 transition-transform">
              <FiHeart size={22} />
            </button>
            <button aria-label="Profile" className="relative hover:scale-110 transition-transform">
              <FiUser size={22} />
            </button>
            <Link to="/cart" className="relative hover:scale-110 transition-transform">
              <FiShoppingCart size={22} />
              <span className="absolute -top-2 -right-2 text-xs bg-accent text-white rounded-full px-1.5 py-0.5">
                {getCartCount()}
              </span>
            </Link>
            <button className="lg:hidden text-white" onClick={() => setMobileOpen(v => !v)} aria-label="Menu">
              {mobileOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </nav>

        {/* Mobile search */}
        <div className="md:hidden container-responsive pb-3">
          <form onSubmit={onSearch}>
            <div className="w-full flex items-center bg-white/90 rounded-lg shadow-sm focus-within:ring-2 focus-within:ring-white/60">
              <FiSearch className="mx-3 text-textMedium" />
              <input type="text" placeholder="Search products..." value={query} onChange={(e)=>setQuery(e.target.value)} className="w-full bg-transparent outline-none py-2 pr-3 text-textDark" />
            </div>
          </form>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden bg-black/20 backdrop-blur-sm">
            <div className="container-responsive py-3 grid grid-cols-2 gap-3 text-white">
              <NavLink onClick={()=>setMobileOpen(false)} to="/" className="px-3 py-2 rounded-md hover:bg-white/10">Home</NavLink>
              <NavLink onClick={()=>setMobileOpen(false)} to="/categories" className="px-3 py-2 rounded-md hover:bg-white/10">Categories</NavLink>
              <NavLink onClick={()=>setMobileOpen(false)} to="/kids-toys" className="px-3 py-2 rounded-md hover:bg-white/10">Kids Toys</NavLink>
              <NavLink onClick={()=>setMobileOpen(false)} to="/women-clothing" className="px-3 py-2 rounded-md hover:bg-white/10">Women Clothing</NavLink>
              <NavLink onClick={()=>setMobileOpen(false)} to="/about" className="px-3 py-2 rounded-md hover:bg-white/10">About</NavLink>
              <NavLink onClick={()=>setMobileOpen(false)} to="/contact" className="px-3 py-2 rounded-md hover:bg-white/10">Contact</NavLink>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
