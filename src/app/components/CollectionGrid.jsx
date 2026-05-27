'use client'

import Image from 'next/image'
import { useState } from 'react'
import SearchFilter from './SearchFilter'

const products = [
  { id: 1, name: 'Signature Puffer Jacket', price: 420, category: 'Outerwear', image: '/IMG%20(1).jpeg' },
  { id: 2, name: 'Cashmere Blend Hoodie', price: 280, category: 'Tops', image: '/IMG%20(2).jpeg' },
  { id: 3, name: 'Tailored Wool Trousers', price: 340, category: 'Bottoms', image: '/IMG%20(3).jpeg' },
  { id: 4, name: 'Leather Crossbody Bag', price: 190, category: 'Accessories', image: '/IMG%20(4).jpeg' },
  { id: 5, name: 'Bomber Jacket', price: 380, category: 'Outerwear', image: '/IMG%20(5).jpeg' },
  { id: 6, name: 'Silk Button-Up Shirt', price: 260, category: 'Tops', image: '/IMG%20(6).jpeg' },
  { id: 7, name: 'Slim Fit Cargo Pants', price: 220, category: 'Bottoms', image: '/IMG%20(7).jpeg' },
  { id: 8, name: 'Gold Chain Necklace', price: 150, category: 'Accessories', image: '/IMG%20(8).jpeg' },
  { id: 9, name: 'Trench Coat', price: 520, category: 'Outerwear', image: '/IMG%20(9).jpeg' },
  { id: 10, name: 'Oversized Knit Sweater', price: 310, category: 'Tops', image: '/IMG%20(10).jpeg' },
  { id: 11, name: 'Denim Jeans', price: 240, category: 'Bottoms', image: '/IMG%20(11).jpeg' },
  { id: 12, name: 'Leather Belt', price: 130, category: 'Accessories', image: '/IMG%20(12).jpeg' },
  { id: 13, name: 'Varsity Jacket', price: 360, category: 'Outerwear', image: '/IMG%20(13).jpeg' },
  { id: 14, name: 'Linen Blend Tee', price: 120, category: 'Tops', image: '/IMG%20(14).jpeg' },
  { id: 15, name: 'Pleated Dress Pants', price: 290, category: 'Bottoms', image: '/IMG%20(15).jpeg' },
  { id: 16, name: 'Silver Ring Set', price: 110, category: 'Accessories', image: '/IMG%20(16).jpeg' },
  { id: 17, name: 'Quilted Vest', price: 270, category: 'Outerwear', image: '/IMG%20(17).jpeg' },
  { id: 18, name: 'Turtleneck Sweater', price: 230, category: 'Tops', image: '/IMG%20(18).jpeg' },
  { id: 19, name: 'Cargo Joggers', price: 200, category: 'Bottoms', image: '/IMG%20(19).jpeg' },
  { id: 20, name: 'Woven Bracelet', price: 90, category: 'Accessories', image: '/IMG%20(20).jpeg' },
]

export default function CollectionGrid() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')

  const filtered = products.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase())
    const matchCategory = category === 'All' || p.category === category
    return matchSearch && matchCategory
  })

  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-gold tracking-[0.3em] uppercase text-sm font-medium mb-4">
            Our Collection
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-black">Featured Pieces</h2>
          <div className="w-16 h-0.5 bg-gold mx-auto mt-6" />
        </div>

        <SearchFilter
          search={search}
          setSearch={setSearch}
          category={category}
          setCategory={setCategory}
        />

        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-stone-400 text-lg">No products found matching your criteria.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((product) => (
              <div
                key={product.id}
                className="group bg-stone-50 cursor-pointer transition-all duration-500 hover:bg-black"
              >
                <div className="aspect-[3/4] relative overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
                </div>
                <div className="p-5 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs tracking-[0.2em] uppercase text-gold">{product.category}</span>
                  </div>
                  <h3 className="text-sm font-bold text-black group-hover:text-white transition-colors duration-500">
                    {product.name}
                  </h3>
                  <p className="text-lg text-stone-600 group-hover:text-gold transition-colors duration-500">
                    ${product.price}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
