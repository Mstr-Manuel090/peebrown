'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef } from 'react'

export default function Hero() {
  const textRef = useRef(null)
  const subtitleRef = useRef(null)
  const ctaRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0')
            entry.target.classList.remove('opacity-0', 'translate-y-8')
          }
        })
      },
      { threshold: 0.1 }
    )

    const elements = [textRef.current, subtitleRef.current, ctaRef.current].filter(Boolean)
    elements.forEach((el) => observer.observe(el))

    return () => elements.forEach((el) => observer.unobserve(el))
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      <div className="absolute inset-0 animate-zoom-in">
        <Image
          src="/Hero%20image.jpg"
          alt="Pee Brown Clothings fashion"
          fill
          className="object-cover"
          priority
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/60" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-gold/5 to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full">
        <div className="max-w-4xl">
          <p
            ref={subtitleRef}
            className="text-gold tracking-[0.35em] uppercase text-xs sm:text-sm font-medium mb-6 sm:mb-8 opacity-0 translate-y-8 transition-all duration-1000 ease-out"
          >
            Luxury Streetwear Since 2024
          </p>

          <h1
            ref={textRef}
            className="text-5xl sm:text-7xl md:text-8xl lg:text-[10rem] font-bold leading-[0.85] tracking-tighter text-white opacity-0 translate-y-8 transition-all duration-1000 delay-200 ease-out"
          >
            PEE BROWN
            <br />
            <span className="text-gold">CLOTHINGS</span>
          </h1>

          <div
            ref={ctaRef}
            className="mt-8 sm:mt-12 opacity-0 translate-y-8 transition-all duration-1000 delay-500 ease-out"
          >
            <p className="text-stone-300 text-sm sm:text-lg max-w-md mb-8 sm:mb-10 leading-relaxed">
              Where uncompromising craftsmanship meets contemporary design. 
              Every piece, a statement.
            </p>

            <Link
              href="/collection"
              className="group relative inline-flex items-center gap-3 bg-gold text-black px-8 sm:px-12 py-4 sm:py-5 text-xs sm:text-sm tracking-[0.25em] uppercase overflow-hidden transition-all duration-500 hover:bg-white"
            >
              <span className="relative z-10 font-semibold">Shop Collection</span>
              <span className="relative z-10 inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
              <span className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
            </Link>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-scroll">
        <span className="text-[10px] tracking-[0.3em] uppercase text-stone-400">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-gold/50 to-transparent" />
      </div>

      <style jsx>{`
        @keyframes fade-scroll {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 1; }
        }
        .animate-fade-scroll {
          animation: fade-scroll 2s ease-in-out infinite;
        }
        @keyframes zoomIn {
          from { transform: scale(1.15); }
          to { transform: scale(1); }
        }
        .animate-zoom-in {
          animation: zoomIn 6s ease-out forwards;
        }
      `}</style>
    </section>
  )
}
