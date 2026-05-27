import Image from 'next/image'

export const metadata = {
  title: 'About | Pee Brown Clothings',
  description: 'Discover the story behind Pee Brown Clothings.',
}

export default function AboutPage() {
  return (
    <>
      <section className="pt-36 md:pt-44 pb-16 md:pb-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-end">
            <div>
              <p className="text-gold tracking-[0.3em] uppercase text-sm font-medium mb-4">
                About the Brand
              </p>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-black leading-[0.95]">
                Our
                <br />
                <span className="text-gold">Story</span>
              </h1>
            </div>
            <p className="text-stone-400 text-sm md:text-base leading-relaxed max-w-lg">
              From a bold vision to a defining voice in luxury streetwear — 
              discover the journey behind Pee Brown Clothings.
            </p>
          </div>
          <div className="w-full h-px bg-stone-200 mt-12 md:mt-16" />
        </div>
      </section>

      <section className="pb-24 md:pb-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            <div className="aspect-[4/5] bg-stone-100 relative overflow-hidden">
              <Image
                src="/IMG%20(22).jpeg"
                alt="Pee Brown Clothings beginning"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              <div className="absolute top-8 left-8 right-8">
                <div className="w-12 h-0.5 bg-gold mb-4" />
                <p className="text-white text-xs tracking-[0.25em] uppercase">The Beginning</p>
              </div>
            </div>

            <div className="flex flex-col justify-center space-y-10">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-black mb-6 leading-tight">
                  The Beginning
                </h2>
                <p className="text-stone-500 leading-relaxed text-base md:text-lg">
                  Pee Brown Clothings was founded in 2024 with a singular vision: to bridge the gap 
                  between luxury fashion and street culture. What started as a small collection of 
                  handcrafted pieces has grown into a movement defined by quality, authenticity, and 
                  uncompromising style.
                </p>
              </div>

              <div className="w-full h-px bg-stone-200" />

              <div className="space-y-8">
                <div>
                  <h3 className="text-lg font-bold text-black mb-3 tracking-wider uppercase">Our Mission</h3>
                  <p className="text-stone-500 leading-relaxed">
                    To create clothing that empowers individuals to express their unique identity. 
                    Every piece is designed with intention, crafted with care, and built to last.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-black mb-3 tracking-wider uppercase">Our Vision</h3>
                  <p className="text-stone-500 leading-relaxed">
                    To become the defining voice in luxury streetwear, setting new standards for 
                    craftsmanship, sustainability, and design innovation.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32 bg-stone-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16 md:mb-20">
            <p className="text-gold tracking-[0.3em] uppercase text-sm font-medium mb-4">Our Values</p>
            <h2 className="text-4xl md:text-5xl font-bold text-black">What We Stand For</h2>
            <div className="w-16 h-0.5 bg-gold mx-auto mt-6" />
          </div>

          <div className="grid md:grid-cols-3 gap-8 md:gap-12">
            {[
              {
                number: '01',
                title: 'Craftsmanship',
                description:
                  'We source only the finest materials — from Italian wool to Japanese denim — and partner with master artisans who share our commitment to excellence.',
              },
              {
                number: '02',
                title: 'Authenticity',
                description:
                  'Every piece is designed with intention and purpose. We reject fast fashion in favor of thoughtful creation that stands the test of time.',
              },
              {
                number: '03',
                title: 'The Gold Standard',
                description:
                  'Our gold accent symbolizes our unwavering pursuit of perfection in every stitch, every seam, and every piece we create.',
              },
            ].map((item) => (
              <div key={item.number} className="group p-8 md:p-10 bg-white transition-all duration-500 hover:bg-black">
                <span className="text-4xl md:text-5xl font-bold text-gold/30 group-hover:text-gold/50 transition-colors duration-500">
                  {item.number}
                </span>
                <h3 className="text-lg font-bold text-black mt-6 mb-4 tracking-wider uppercase group-hover:text-white transition-colors duration-500">
                  {item.title}
                </h3>
                <p className="text-stone-500 text-sm leading-relaxed group-hover:text-stone-300 transition-colors duration-500">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
