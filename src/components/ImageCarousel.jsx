import { useState } from 'react'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'

export default function ImageCarousel({ images = [] }){
  const [index, setIndex] = useState(0)
  const prev = () => setIndex((index - 1 + images.length) % images.length)
  const next = () => setIndex((index + 1) % images.length)

  if (!images.length) return null

  return (
    <div className="relative">
      <img src={images[index]} alt="Product" className="w-full h-80 object-cover rounded-xl"/>
      <button onClick={prev} className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 rounded-full p-2 shadow"><FiChevronLeft/></button>
      <button onClick={next} className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 rounded-full p-2 shadow"><FiChevronRight/></button>
      <div className="flex gap-2 mt-3">
        {images.map((img, i) => (
          <button key={i} onClick={()=>setIndex(i)} className={`h-16 w-16 rounded-lg overflow-hidden border ${i===index? 'border-primaryFrom' : 'border-transparent'}`}>
            <img src={img} alt="thumb" className="w-full h-full object-cover"/>
          </button>
        ))}
      </div>
    </div>
  )
}
