import { useState } from 'react'

export default function Contact(){
  const [form, setForm] = useState({ name:'', email:'', phone:'', message:'' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.trim()) e.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Invalid email'
    if (!form.message.trim()) e.message = 'Message is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const onSubmit = (ev) => {
    ev.preventDefault()
    if (!validate()) return
    console.log('Contact form submitted:', form)
    setSubmitted(true)
    setForm({ name:'', email:'', phone:'', message:'' })
    setTimeout(()=>setSubmitted(false), 2500)
  }

  return (
    <div>
      <section className="gradient-primary text-white">
        <div className="container-responsive py-12">
          <h1 className="text-3xl font-extrabold">Contact Us</h1>
          <p className="opacity-90">We would love to hear from you.</p>
        </div>
      </section>

      <section className="container-responsive py-10 grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 card-glass p-6">
          <h2 className="text-xl font-bold mb-4">Send a message</h2>
          <form onSubmit={onSubmit} className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium">Name *</label>
              <input className={`w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-primaryFrom ${errors.name? 'border-red-500' : ''}`} value={form.name} onChange={e=>setForm({...form, name:e.target.value})} />
              {errors.name && <p className="text-xs text-red-600 mt-1">{errors.name}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium">Email *</label>
              <input type="email" className={`w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-primaryFrom ${errors.email? 'border-red-500' : ''}`} value={form.email} onChange={e=>setForm({...form, email:e.target.value})} />
              {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium">Phone</label>
              <input className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-primaryFrom" value={form.phone} onChange={e=>setForm({...form, phone:e.target.value})} />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium">Message *</label>
              <textarea rows={5} className={`w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-primaryFrom ${errors.message? 'border-red-500' : ''}`} value={form.message} onChange={e=>setForm({...form, message:e.target.value})} />
              {errors.message && <p className="text-xs text-red-600 mt-1">{errors.message}</p>}
            </div>
            <div className="sm:col-span-2">
              <button className="btn-gradient w-full">Submit</button>
              {submitted && <p className="text-green-700 text-sm mt-2">Thanks! We received your message.</p>}
            </div>
          </form>
        </div>

        <aside className="space-y-6">
          <div className="card-glass p-6">
            <h3 className="font-semibold">Contact Info</h3>
            <ul className="mt-2 text-sm text-textMedium space-y-1">
              <li>Email: support@digimart.example</li>
              <li>Phone: +91 98765 43210</li>
              <li>Address: Bengaluru, India</li>
            </ul>
          </div>
          <div className="card-glass p-3">
            <div className="aspect-video w-full rounded-lg overflow-hidden">
              <iframe title="Map" className="w-full h-full" src="https://maps.google.com/maps?q=Bengaluru%20India&t=&z=13&ie=UTF8&iwloc=&output=embed"></iframe>
            </div>
          </div>
        </aside>
      </section>
    </div>
  )
}
