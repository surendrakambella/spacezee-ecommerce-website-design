import CategoryCard from '../components/CategoryCard'
import { useLocation } from 'react-router-dom'

export default function Categories(){
  const { search } = useLocation()
  const q = new URLSearchParams(search).get('q')

  return (
    <div className="container-responsive py-10">
      <h1 className="text-3xl font-bold">Categories</h1>
      {q && <p className="text-textMedium mt-1">Search term: <span className="font-semibold text-textDark">{q}</span></p>}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <CategoryCard
          title="Kids Toys"
          description="Action figures, puzzles, building blocks, and more."
          image="https://images.unsplash.com/photo-1558060370-d644479cb6f7?q=80&w=1200&auto=format&fit=crop"
          to="/kids-toys"
        />
        <CategoryCard
          title="Women Clothing"
          description="Dresses, tops, jeans, sarees, kurtis, and more."
          image="https://images.unsplash.com/photo-1539008835657-9e8e9680c956?q=80&w=1200&auto=format&fit=crop"
          to="/women-clothing"
        />
      </div>
    </div>
  )
}
