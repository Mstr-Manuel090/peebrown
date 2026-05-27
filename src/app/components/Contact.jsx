'use client'

import Image from 'next/image'
import { useState } from 'react'
import { FiMail, FiPhone, FiMapPin, FiSend } from 'react-icons/fi'

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (form.name && form.email && form.message) {
      setSubmitted(true)
      setForm({ name: '', email: '', message: '' })
    }
  }

  return (
    <section className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16 md:mb-20">
          <p className="text-gold tracking-[0.3em] uppercase text-sm font-medium mb-4">
            Get in Touch
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-black">Contact Us</h2>
          <div className="w-16 h-0.5 bg-gold mx-auto mt-6" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          <div className="space-y-10">
            <div className="aspect-[4/3] relative overflow-hidden">
              <Image
                src="/IMG%20(27).jpeg"
                alt="Pee Brown Clothings studio"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
            </div>

            <div className="space-y-6">
              <h3 className="text-lg font-bold text-black tracking-wider uppercase">
                Let&apos;s Connect
              </h3>
              <p className="text-stone-500 leading-relaxed">
                Have a question about our collections or want to collaborate? 
                We&apos;d love to hear from you. Drop us a message and we&apos;ll get back promptly.
              </p>
            </div>

            <div className="space-y-6">
              {[
                { icon: FiMail, label: 'Email', value: 'info@peebrownclothings.com' },
                { icon: FiPhone, label: 'Phone', value: '+1 (555) 123-4567' },
                { icon: FiMapPin, label: 'Location', value: '123 Fashion Avenue, New York, NY 10001' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-5 group">
                  <div className="w-12 h-12 bg-stone-50 flex items-center justify-center transition-colors duration-300 group-hover:bg-gold/20">
                    <item.icon className="text-gold" size={18} />
                  </div>
                  <div>
                    <p className="text-xs tracking-[0.2em] uppercase text-stone-400 mb-1">{item.label}</p>
                    <p className="text-sm text-charcoal">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 pt-0 lg:pt-16">
            <div>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your Name"
                className="w-full bg-stone-50 border-0 px-6 py-4 text-sm text-charcoal placeholder:text-stone-400 focus:outline-none focus:ring-1 focus:ring-gold transition-all"
                required
              />
            </div>
            <div>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Your Email"
                className="w-full bg-stone-50 border-0 px-6 py-4 text-sm text-charcoal placeholder:text-stone-400 focus:outline-none focus:ring-1 focus:ring-gold transition-all"
                required
              />
            </div>
            <div>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Your Message"
                rows={6}
                className="w-full bg-stone-50 border-0 px-6 py-4 text-sm text-charcoal placeholder:text-stone-400 focus:outline-none focus:ring-1 focus:ring-gold transition-all resize-none"
                required
              />
            </div>
            <button
              type="submit"
              className="group inline-flex items-center gap-3 bg-black text-white px-10 py-4 text-sm tracking-[0.2em] uppercase transition-all duration-500 hover:bg-gold hover:text-black"
            >
              {submitted ? 'Message Sent!' : 'Send Message'}
              <FiSend size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
