import { Link } from 'react-router-dom'

export default function CategoryCard({ title, description, image, to }){
  return (
    <Link to={to} className="card-glass overflow-hidden block hover:shadow-xl transition-shadow">
      <div className="relative">
        <img src={image} alt={title} className="w-full h-56 object-cover"/>
      </div>
      <div className="p-5">
        <h3 className="text-lg font-bold">{title}</h3>
        <p className="text-sm text-textMedium mt-1">{description}</p>
        <button className="btn-gradient mt-4">Explore</button>
      </div>
    </Link>
  )
}
