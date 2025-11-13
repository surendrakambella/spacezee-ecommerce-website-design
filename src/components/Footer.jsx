import { Link } from 'react-router-dom'
import { FiFacebook, FiInstagram, FiTwitter, FiYoutube, FiMail } from 'react-icons/fi'
import logoUrl from '../../image logo .jpg'

export default function Footer(){
  return (
    <footer className="bg-gray-900 text-gray-200 mt-16">
      <div className="container-responsive py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <img src={logoUrl} className="w-10 h-10" alt="Digi Mart" />
            <h3 className="text-xl font-bold">Digi Mart</h3>
          </div>
          <p className="text-sm text-gray-400">Shop premium kids toys and women clothing with great prices and fast delivery.</p>
          <div className="flex gap-3 mt-4 text-gray-300">
            <a href="#" aria-label="Facebook" className="hover:text-white"><FiFacebook/></a>
            <a href="#" aria-label="Instagram" className="hover:text-white"><FiInstagram/></a>
            <a href="#" aria-label="Twitter" className="hover:text-white"><FiTwitter/></a>
            <a href="#" aria-label="YouTube" className="hover:text-white"><FiYoutube/></a>
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-3">About Us</h4>
          <ul className="space-y-2 text-gray-400">
            <li><Link to="/about" className="hover:text-white">Company</Link></li>
            <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
            <li><a href="#" className="hover:text-white">Careers</a></li>
            <li><a href="#" className="hover:text-white">Press</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2 text-gray-400">
            <li><Link to="/" className="hover:text-white">Home</Link></li>
            <li><Link to="/categories" className="hover:text-white">Categories</Link></li>
            <li><Link to="/cart" className="hover:text-white">Cart</Link></li>
            <li><a href="#" className="hover:text-white">FAQs</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Categories</h4>
          <ul className="space-y-2 text-gray-400">
            <li><Link to="/kids-toys" className="hover:text-white">Kids Toys</Link></li>
            <li><Link to="/women-clothing" className="hover:text-white">Women Clothing</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Newsletter</h4>
          <p className="text-gray-400 text-sm">Subscribe for offers and updates.</p>
          <form className="mt-3 flex">
            <div className="flex items-center gap-2 bg-gray-800 rounded-l-lg px-3 py-2 flex-1">
              <FiMail className="text-gray-400"/>
              <input className="bg-transparent outline-none text-sm flex-1" placeholder="you@example.com" />
            </div>
            <button type="submit" className="btn-gradient rounded-l-none">Subscribe</button>
          </form>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-responsive py-4 flex flex-col sm:flex-row items-center justify-between text-gray-400 text-sm">
          <p>© {new Date().getFullYear()} Digi Mart. All rights reserved.</p>
          <div className="flex items-center gap-3 opacity-80">
            <span>Visa</span><span>Mastercard</span><span>UPI</span><span>RuPay</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
