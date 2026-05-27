import Image from 'next/image'
import Link from 'next/link'

export default function AboutPreview() {
  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="relative">
            <div className="aspect-[4/5] bg-stone-100 relative overflow-hidden">
              <Image
                src="/IMG%20(21).jpeg"
                alt="Pee Brown Clothings fashion"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8">
                <div className="w-12 h-0.5 bg-gold mb-4" />
                <p className="text-white/80 text-xs tracking-[0.25em] uppercase">Est. 2024</p>
              </div>
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 border border-gold/20 hidden lg:block" />
          </div>

          <div className="space-y-8">
            <p className="text-gold tracking-[0.3em] uppercase text-sm font-medium">
              About the Brand
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-black leading-[1.05]">
              Where Craftsmanship
              <br />
              <span className="text-gold">Meets Culture</span>
            </h2>
            <div className="w-16 h-0.5 bg-gold" />
            <p className="text-stone-500 text-base md:text-lg leading-relaxed">
              Pee Brown Clothings was born from a vision to redefine luxury streetwear. 
              We blend premium materials with bold design, creating pieces that transcend 
              seasons and trends. Every stitch tells a story of dedication to quality.
            </p>
            <p className="text-stone-400 text-sm md:text-base leading-relaxed">
              Our collections are crafted for those who demand more from their wardrobe — 
              pieces that speak to a lifestyle of intention, confidence, and understated luxury.
            </p>
            <Link
              href="/about"
              className="group inline-flex items-center gap-3 bg-black text-white px-8 py-4 text-sm tracking-[0.2em] uppercase transition-all duration-500 hover:bg-gold hover:text-black"
            >
              Read Our Story
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
