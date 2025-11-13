// Auto-generated sample product catalog for Digi Mart
// 72 products total: 36 kids-toys, 36 women-clothing

const rand = (seed) => {
  let x = Math.sin(seed) * 10000
  return x - Math.floor(x)
}

const pick = (arr, i) => arr[i % arr.length]

const toyImages = [
  'https://images.unsplash.com/photo-1560582861-45078880e48e?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1558060370-d644479cb6f7?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1618675529357-2baf0d5e99ea?q=80&w=800&auto=format&fit=crop',
  'https://picsum.photos/seed/toy/800/800'
]

const clothingImages = [
  'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?q=80&w=800&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1520975916090-3105956dac38?q=80&w=800&auto=format&fit=crop',
  'https://picsum.photos/seed/fashion/800/800'
]

const toyTypes = [
  'Action Figure','Doll','Building Blocks','Board Game','Puzzle','Remote Car','Educational Toy','Stuffed Animal','Art Kit','Outdoor Toy','STEM Kit'
]

const clothingTypes = [
  'Casual Dress','Party Dress','Formal Dress','Top','Blouse','T-Shirt','Jeans','Trousers','Saree','Kurti','Lehenga','Jacket','Sweater','Hoodie','Activewear'
]

function makeImages(baseList, idx){
  const base = baseList[idx % baseList.length]
  return [
    base,
    `${base}&sig=${idx+1}`,
    `${base}&sig=${idx+2}`,
    `${base}&sig=${idx+3}`,
  ]
}

function makeToy(id){
  const t = pick(toyTypes, id)
  const price = Math.round(300 + rand(id)*4700)
  const originalPrice = price + Math.round(150 + rand(id+3)*600)
  const discount = Math.max(5, Math.min(70, Math.round((1 - price/originalPrice)*100)))
  const rating = +(3 + rand(id+5)*2).toFixed(1)
  const reviews = Math.floor(20 + rand(id+7)*980)
  const img = pick(toyImages, id)
  return {
    id,
    name: `${t} ${id}`,
    category: 'kids-toys',
    subcategory: t,
    price,
    originalPrice,
    discount,
    rating,
    reviews,
    image: img,
    images: makeImages(toyImages, id),
    description: `High-quality ${t.toLowerCase()} designed for fun and learning. Non-toxic materials and durable build.`,
    inStock: rand(id+9) > 0.05,
    trending: rand(id+11) > 0.7,
    featured: rand(id+13) > 0.8,
  }
}

function makeClothing(id){
  const t = pick(clothingTypes, id)
  const price = Math.round(399 + rand(id)*4601)
  const originalPrice = price + Math.round(200 + rand(id+3)*900)
  const discount = Math.max(5, Math.min(70, Math.round((1 - price/originalPrice)*100)))
  const rating = +(3 + rand(id+5)*2).toFixed(1)
  const reviews = Math.floor(20 + rand(id+7)*980)
  const img = pick(clothingImages, id)
  return {
    id,
    name: `${t} ${id}`,
    category: 'women-clothing',
    subcategory: t,
    price,
    originalPrice,
    discount,
    rating,
    reviews,
    image: img,
    images: makeImages(clothingImages, id),
    description: `Stylish ${t.toLowerCase()} crafted with premium fabrics for comfort and elegance.`,
    inStock: rand(id+9) > 0.05,
    trending: rand(id+11) > 0.7,
    featured: rand(id+13) > 0.8,
  }
}

const toys = Array.from({length:36}, (_,i)=> makeToy(i+1))
const clothing = Array.from({length:36}, (_,i)=> makeClothing(i+100))

const products = [...toys, ...clothing]

export default products
