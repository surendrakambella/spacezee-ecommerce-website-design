import logoUrl from '../../image logo .jpg'

export default function About(){
  return (
    <div>
      <section className="gradient-primary text-white">
        <div className="container-responsive py-14 flex items-center gap-6">
          <img src={logoUrl} alt="Digi Mart" className="w-16 h-16"/>
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold">About Digi Mart</h1>
            <p className="opacity-90 mt-1">Quality products. Great prices. Delightful experience.</p>
          </div>
        </div>
      </section>

      <section className="container-responsive py-10 grid md:grid-cols-2 gap-8">
        <div className="card-glass p-6">
          <h3 className="text-xl font-bold">Our Mission</h3>
          <p className="text-textMedium mt-2">To bring joy and style to every home by offering curated toys for kids and fashionable clothing for women with uncompromised quality.</p>
        </div>
        <div className="card-glass p-6">
          <h3 className="text-xl font-bold">Our Vision</h3>
          <p className="text-textMedium mt-2">To be India’s most loved destination for modern families—trusted for value, variety, and customer-first service.</p>
        </div>
      </section>

      <section className="container-responsive pb-14">
        <h3 className="text-2xl font-bold mb-4">Why Choose Digi Mart</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {t:'Top Quality', d:'We partner with trusted brands and suppliers.'},
            {t:'Great Prices', d:'Transparent pricing and frequent deals.'},
            {t:'Fast Delivery', d:'Quick dispatch and reliable shipping.'},
            {t:'Secure Payments', d:'100% secure and protected transactions.'},
          ].map((b, i)=> (
            <div key={i} className="card-glass p-6">
              <h4 className="font-semibold">{b.t}</h4>
              <p className="text-sm text-textMedium mt-1">{b.d}</p>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <h3 className="text-2xl font-bold mb-3">Milestones</h3>
          <ol className="relative border-l-2 border-gray-200 pl-6 space-y-6">
            <li>
              <div className="absolute -left-2 top-1 bg-primaryFrom w-3 h-3 rounded-full"></div>
              <h4 className="font-semibold">2022 – Launch</h4>
              <p className="text-sm text-textMedium">Digi Mart went live with curated toys and clothing.</p>
            </li>
            <li>
              <div className="absolute -left-2 top-1 bg-primaryFrom w-3 h-3 rounded-full"></div>
              <h4 className="font-semibold">2023 – 10k Customers</h4>
              <p className="text-sm text-textMedium">Crossed a major milestone with stellar reviews.</p>
            </li>
            <li>
              <div className="absolute -left-2 top-1 bg-primaryFrom w-3 h-3 rounded-full"></div>
              <h4 className="font-semibold">2024 – Expanded Catalog</h4>
              <p className="text-sm text-textMedium">Introduced more styles and premium toy lines.</p>
            </li>
          </ol>
        </div>
      </section>
    </div>
  )
}
