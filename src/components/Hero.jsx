import { Link } from 'react-router-dom'

export default function Hero(){
  return (
    <section className="relative overflow-hidden">
      <div className="container-responsive py-14 md:py-20 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
            Shop Smart with
            <span className="block bg-clip-text text-transparent bg-gradient-to-r from-primaryFrom to-primaryTo"> Digi Mart</span>
          </h1>
          <p className="mt-4 text-textMedium max-w-xl">Discover top-quality kids toys and trendy women clothing at unbeatable prices. Experience fast delivery, secure checkout, and delightful shopping.</p>
          <div className="flex flex-wrap gap-3 mt-6">
            <Link to="/kids-toys" className="btn-gradient">Shop Kids Toys</Link>
            <Link to="/women-clothing" className="btn-gradient bg-gradient-to-r from-pink-500 to-rose-500">Shop Women's Clothing</Link>
          </div>
          <div className="mt-6 flex gap-6 text-sm text-textMedium">
            <div>
              <div className="font-bold text-textDark">Free Shipping</div>
              Orders over ₹500
            </div>
            <div>
              <div className="font-bold text-textDark">Easy Returns</div>
              7-day return policy
            </div>
            <div>
              <div className="font-bold text-textDark">Secure Payments</div>
              100% protected
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -inset-10 -z-10 blur-3xl opacity-60 bg-gradient-to-tr from-primaryFrom to-primaryTo rounded-full"></div>
          <img className="w-full rounded-2xl shadow-lg" src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=1200&auto=format&fit=crop" alt="E-commerce"/>
        </div>
      </div>
    </section>
  )
}
