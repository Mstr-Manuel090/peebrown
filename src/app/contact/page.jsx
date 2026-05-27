import ContactForm from '@/app/components/Contact'

export const metadata = {
  title: 'Contact | Pee Brown Clothings',
  description: 'Get in touch with Pee Brown Clothings.',
}

export default function ContactPage() {
  return (
    <>
      <section className="pt-40 pb-10 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <p className="text-gold tracking-[0.3em] uppercase text-sm font-medium mb-4">
            Get in Touch
          </p>
          <h1 className="text-5xl md:text-7xl font-bold text-black leading-tight">
            Contact
          </h1>
          <div className="w-16 h-0.5 bg-gold mx-auto mt-6" />
        </div>
      </section>
      <ContactForm />
    </>
  )
}
