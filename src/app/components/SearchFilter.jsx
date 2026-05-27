'use client'

import { FiSearch } from 'react-icons/fi'

const categories = ['All', 'Outerwear', 'Tops', 'Bottoms', 'Accessories']

export default function SearchFilter({ search, setSearch, category, setCategory }) {
  return (
    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-16">
      <div className="flex flex-wrap gap-3">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-6 py-3 text-xs tracking-[0.2em] uppercase transition-all duration-300 ${
              category === cat
                ? 'bg-black text-white'
                : 'bg-stone-50 text-stone-600 hover:bg-black hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="relative w-full md:w-72">
        <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" size={16} />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products..."
          className="w-full bg-stone-50 border-0 pl-12 pr-6 py-3.5 text-sm text-charcoal placeholder:text-stone-400 focus:outline-none focus:ring-1 focus:ring-gold transition-all"
        />
      </div>
    </div>
  )
}
