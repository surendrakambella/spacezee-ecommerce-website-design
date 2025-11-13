import { Link } from 'react-router-dom'
import logoUrl from '../../image logo .jpg'

export default function NotFound(){
  return (
    <div className="container-responsive py-16 text-center">
      <div className="inline-flex items-center justify-center w-24 h-24 rounded-full gradient-primary shadow-lg">
        <img src={logoUrl} alt="Digi Mart" className="w-12 h-12"/>
      </div>
      <h1 className="text-4xl font-extrabold mt-4">404</h1>
      <p className="text-textMedium mt-2">Page Not Found</p>
      <Link to="/" className="btn-gradient mt-6 inline-block">Go Home</Link>
    </div>
  )
}
