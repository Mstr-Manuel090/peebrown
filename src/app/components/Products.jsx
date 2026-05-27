import Image from 'next/image'

const categories = [
  {
    title: 'Outerwear',
    description: 'Premium jackets and coats crafted for the modern aesthetic.',
    image: '/IMG%20(23).jpeg',
  },
  {
    title: 'Tops',
    description: 'Luxury tees, shirts, and knitwear with meticulous detailing.',
    image: '/IMG%20(24).jpeg',
  },
  {
    title: 'Bottoms',
    description: 'Tailored pants and denim engineered for the perfect fit.',
    image: '/IMG%20(25).jpeg',
  },
  {
    title: 'Accessories',
    description: 'Curated accessories that complete your signature look.',
    image: '/IMG%20(26).jpeg',
  },
]

export default function Products() {
  return (
    <section className="py-32 bg-stone-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-20">
          <p className="text-gold tracking-[0.3em] uppercase text-sm font-medium mb-4">
            Our Offerings
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-black">
            What We Sell
          </h2>
          <div className="w-16 h-0.5 bg-gold mx-auto mt-6" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((cat, idx) => (
            <div
              key={idx}
              className="group relative bg-white overflow-hidden transition-all duration-500 hover:bg-black cursor-pointer"
            >
              <div className="aspect-[4/3] relative overflow-hidden">
                <Image
                  src={cat.image}
                  alt={cat.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>
              <div className="p-6 md:p-8">
                <h3 className="text-lg font-bold tracking-wider uppercase text-black mb-3 transition-colors duration-500 group-hover:text-white">
                  {cat.title}
                </h3>
                <p className="text-stone-500 text-sm leading-relaxed transition-colors duration-500 group-hover:text-stone-300">
                  {cat.description}
                </p>
              </div>
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gold transition-all duration-500 group-hover:w-3/4" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
