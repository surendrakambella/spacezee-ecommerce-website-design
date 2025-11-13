import { useMemo, useState } from 'react'
import products from '../data/products'
import ProductCard from '../components/ProductCard'

export default function KidsToys(){
  const all = products.filter(p => p.category === 'kids-toys')
  const [price, setPrice] = useState(5000)
  const [rating, setRating] = useState(0)
  const [sort, setSort] = useState('pop')
  const [showMobileFilters, setShowMobileFilters] = useState(false)

  const filtered = useMemo(() => {
    let arr = all.filter(p => p.price <= price && p.rating >= rating)
    switch (sort) {
      case 'pl': arr.sort((a,b)=>a.price-b.price); break
      case 'ph': arr.sort((a,b)=>b.price-a.price); break
      case 'rt': arr.sort((a,b)=>b.rating-a.rating); break
      default: arr.sort((a,b)=>b.reviews-a.reviews)
    }
    return arr
  }, [all, price, rating, sort])

  const Filters = (
    <div className="card-glass p-5">
      <h2 className="text-xl font-bold mb-4">Filters</h2>
      <div className="mb-5">
        <label className="font-semibold">Price: up to ₹{price}</label>
        <input type="range" min="0" max="5000" value={price} onChange={e=>setPrice(Number(e.target.value))} className="w-full"/>
      </div>
      <div className="mb-5">
        <div className="font-semibold">Rating</div>
        <div className="space-y-2 mt-2">
          {[0,3,4].map(r => (
            <label key={r} className="flex items-center gap-2">
              <input type="radio" name="rating" checked={rating===r} onChange={()=>setRating(r)} />
              <span>{r===0? 'Any' : `${r}+ stars`}</span>
            </label>
          ))}
        </div>
      </div>
      <div>
        <div className="font-semibold">Sort by</div>
        <select value={sort} onChange={e=>setSort(e.target.value)} className="mt-2 w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-primaryFrom">
          <option value="pop">Popularity</option>
          <option value="pl">Price: Low to High</option>
          <option value="ph">Price: High to Low</option>
          <option value="rt">Rating</option>
        </select>
      </div>
    </div>
  )

  return (
    <div className="container-responsive py-8">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-3xl font-bold">Kids Toys</h1>
        <button className="lg:hidden btn-gradient" onClick={()=>setShowMobileFilters(v=>!v)}>{showMobileFilters? 'Hide Filters' : 'Show Filters'}</button>
      </div>

      {/* Mobile filters */}
      {showMobileFilters && (
        <div className="lg:hidden mb-6">{Filters}</div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-[260px,1fr] gap-8">
        <aside className="hidden lg:block h-max sticky top-24">{Filters}</aside>
        <section>
          <div className="flex items-center justify-between mb-4 text-sm text-textMedium">
            <div><span className="font-semibold text-textDark">{filtered.length}</span> products found</div>
            <div className="hidden md:flex items-center gap-2">
              <span>Sort:</span>
              <select value={sort} onChange={e=>setSort(e.target.value)} className="border rounded-lg px-3 py-1.5 text-sm">
                <option value="pop">Popularity</option>
                <option value="pl">Price: Low to High</option>
                <option value="ph">Price: High to Low</option>
                <option value="rt">Rating</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      </div>
    </div>
  )
}
