'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'
import { HiOutlineMenuAlt3, HiX } from 'react-icons/hi'

const links = [
  { href: '/', label: 'Home' },
  { href: '/collection', label: 'Collection' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  return (
    <nav
      className={`sticky top-0 left-0 right-0 z-50 bg-white transition-all duration-500 ${
        scrolled ? 'shadow-lg shadow-black/5' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="text-xl md:text-2xl font-bold tracking-[0.15em] uppercase text-gold hover:text-black transition-colors duration-300">
            PEE BROWN CLOTHINGS
          </Link>

          <div className="hidden md:flex items-center gap-10">
            {links.map((link) => {
              const isActive = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm tracking-widest uppercase transition-all duration-300 hover:text-black ${
                    isActive ? 'text-black font-semibold' : 'text-stone-500'
                  }`}
                >
                  {link.label}
                </Link>
              )
            })}
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 text-stone-500 hover:text-black transition-colors duration-300"
            aria-label="Toggle menu"
          >
            {open ? <HiX size={26} /> : <HiOutlineMenuAlt3 size={26} />}
          </button>
        </div>
      </div>

      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${
          open ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-6 pb-8 pt-2 bg-white border-t border-stone-100 flex flex-col gap-5">
          {links.map((link) => {
            const isActive = pathname === link.href
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`text-sm tracking-widest uppercase transition-all duration-300 hover:text-black ${
                  isActive ? 'text-black font-semibold' : 'text-stone-500'
                }`}
              >
                {link.label}
              </Link>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
