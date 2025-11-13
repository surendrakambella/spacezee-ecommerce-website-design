import CategoryCard from '../components/CategoryCard'
import ProductCard from '../components/ProductCard'
import Hero from '../components/Hero'
import products from '../data/products'
import { Link } from 'react-router-dom'

export default function Home(){
  const featured = products.filter(p => p.featured).slice(0, 8)
  return (
    <div>
      <Hero/>

      {/* Featured Categories */}
      <section className="container-responsive mt-8">
        <h2 className="text-2xl font-bold mb-4">Featured Categories</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <CategoryCard
            title="Kids Toys"
            description="Educational, fun, and safe toys your kids will love."
            image="https://images.unsplash.com/photo-1560582861-45078880e48e?q=80&w=1200&auto=format&fit=crop"
            to="/kids-toys"
          />
          <CategoryCard
            title="Women Clothing"
            description="Trendy outfits, premium fabrics, and stylish fits."
            image="https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=1200&auto=format&fit=crop"
            to="/women-clothing"
          />
        </div>
      </section>

      {/* Trending */}
      <section className="container-responsive mt-12">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">Trending Products</h2>
          <Link to="/categories" className="link-underline">View all</Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {featured.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* Offer banner */}
      <section className="container-responsive mt-12">
        <div className="gradient-primary rounded-2xl p-8 text-white flex flex-col md:flex-row items-center justify-between">
          <div>
            <h3 className="text-2xl font-bold">Festive Sale</h3>
            <p className="opacity-90">Get up to 40% OFF on selected products. Limited time only!</p>
          </div>
          <Link to="/categories" className="btn-gradient bg-gradient-to-r from-yellow-400 to-orange-500 mt-4 md:mt-0">Shop Now</Link>
        </div>
      </section>

      {/* Newsletter */}
      <section className="container-responsive mt-12 mb-16">
        <div className="card-glass p-8">
          <h3 className="text-xl font-bold">Subscribe to our Newsletter</h3>
          <p className="text-textMedium mt-1">Be the first to know about new arrivals and special offers.</p>
          <form className="mt-4 flex flex-col sm:flex-row gap-3">
            <input className="flex-1 border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-primaryFrom" placeholder="Enter your email"/>
            <button className="btn-gradient">Subscribe</button>
          </form>
        </div>
      </section>
    </div>
  )
}
