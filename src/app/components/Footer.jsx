import Link from 'next/link'
import { FiInstagram, FiTwitter, FiYoutube, FiMail } from 'react-icons/fi'

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-2">
            <Link href="/" className="text-2xl font-bold tracking-[0.15em] uppercase">
              <span className="text-white">PEE BROWN</span>
              <span className="text-gold ml-1.5">CLOTHINGS</span>
            </Link>
            <p className="mt-6 text-stone-400 max-w-md text-sm leading-relaxed">
              Redefining luxury streetwear through uncompromising quality, 
              bold design, and meticulous craftsmanship.
            </p>
            <div className="flex gap-5 mt-8">
              <a href="#" className="text-stone-400 hover:text-gold transition-colors duration-300" aria-label="Instagram">
                <FiInstagram size={20} />
              </a>
              <a href="#" className="text-stone-400 hover:text-gold transition-colors duration-300" aria-label="Twitter">
                <FiTwitter size={20} />
              </a>
              <a href="#" className="text-stone-400 hover:text-gold transition-colors duration-300" aria-label="Youtube">
                <FiYoutube size={20} />
              </a>
              <a href="#" className="text-stone-400 hover:text-gold transition-colors duration-300" aria-label="Email">
                <FiMail size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-gold mb-6">Quick Links</h4>
            <div className="flex flex-col gap-4">
              {[
                { href: '/', label: 'Home' },
                { href: '/collection', label: 'Collection' },
                { href: '/about', label: 'About' },
                { href: '/contact', label: 'Contact' },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-stone-400 text-sm hover:text-white transition-colors duration-300"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-gold mb-6">Contact</h4>
            <div className="flex flex-col gap-4 text-stone-400 text-sm">
              <p>info@peebrownclothings.com</p>
              <p>+1 (555) 123-4567</p>
              <p>123 Fashion Avenue,<br />New York, NY 10001</p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-stone-800">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-stone-500 text-xs tracking-wider">
            &copy; {new Date().getFullYear()} Pee Brown Clothings. All rights reserved.
          </p>
          <p className="text-stone-600 text-xs">
            Luxury Redefined.
          </p>
        </div>
      </div>
    </footer>
  )
}
