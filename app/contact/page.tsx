import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Contact | ZOOMIE TORONTO',
  description: 'Contact ZOOMIE TORONTO for product, order, and brand inquiries.',
}

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-32 pb-20 sm:pt-40 lg:pb-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <div>
              <span className="text-xs uppercase tracking-widest text-accent">Contact</span>
              <h1 className="mt-6 text-5xl md:text-7xl lg:text-8xl font-serif font-light leading-none text-foreground">
                Let&apos;s Talk <span className="font-semibold italic">Style</span>
              </h1>
            </div>
            <p className="max-w-2xl text-base md:text-lg font-light leading-relaxed text-foreground/70">
              For product questions, sizing help, order support, or brand conversations, reach out and the ZOOMIE TORONTO team will get back to you.
            </p>
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-8 pb-20 lg:pb-28">
        <div className="max-w-7xl mx-auto">
          <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="relative min-h-[420px] overflow-hidden rounded-sm bg-secondary lg:min-h-[640px]">
              <Image
                src="/store.png"
                alt="ZOOMIE TORONTO store"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/5 to-transparent" />
              {/* <div className="absolute bottom-6 left-6 right-6 border-t border-white/40 pt-5 text-white">
                <p className="text-xs uppercase tracking-widest text-white/75">Store image</p>
                <p className="mt-2 max-w-md font-serif text-3xl leading-tight">
                  Add your store photo at <span className="italic">public/store.jpg</span>.
                </p>
              </div> */}
            </div>

            <div className="space-y-8">
              <div className="border-t border-border pt-7">
                <span className="text-xs uppercase tracking-widest text-accent">Reach us</span>
                <h2 className="mt-4 font-serif text-4xl font-light text-foreground md:text-5xl">
                  Contact Details
                </h2>
              </div>

              <div className="grid gap-4">
                {[
                  {
                    icon: Phone,
                    label: 'Phone',
                    value: '+1 (437) 555-0198',
                    href: 'tel:+14375550198',
                  },
                  {
                    icon: Mail,
                    label: 'Email',
                    value: 'support@zoomietoronto.com',
                    href: 'mailto:support@zoomietoronto.com',
                  },
                  {
                    icon: MapPin,
                    label: 'Store Location',
                    value: 'Toronto, Ontario, Canada',
                    href: 'https://www.google.com/maps/search/?api=1&query=Toronto%2C%20Ontario%2C%20Canada',
                  },
                  {
                    icon: Clock,
                    label: 'Store Hours',
                    value: 'Monday - Saturday, 10:00 AM - 7:00 PM',
                    href: '/contact',
                  },
                ].map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="group flex gap-5 rounded-sm border border-border bg-background p-5 transition-colors hover:bg-secondary/45"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-secondary text-accent">
                      <item.icon size={20} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs uppercase tracking-widest text-muted-foreground">
                        {item.label}
                      </span>
                      <span className="mt-2 block text-base leading-relaxed text-foreground">
                        {item.value}
                      </span>
                    </span>
                  </Link>
                ))}
              </div>

              <div className="rounded-sm border border-border bg-secondary/35 p-6">
                <div className="flex gap-4">
                  <MessageCircle size={22} className="mt-1 shrink-0 text-accent" />
                  <div>
                    <h3 className="font-serif text-2xl font-light text-foreground">Customer Care</h3>
                    <p className="mt-3 text-sm leading-relaxed text-foreground/70">
                      For sizing guidance, availability, order help, or styling support, email us with the product name and your question.
                    </p>
                    <Link
                      href="mailto:support@zoomietoronto.com"
                      className="mt-5 inline-flex items-center gap-3 text-sm font-medium tracking-wide text-foreground"
                    >
                      Send an email
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-secondary/35 px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-xs uppercase tracking-widest text-accent">Find us</span>
              <h2 className="mt-3 font-serif text-4xl font-light text-foreground md:text-5xl">Store Location</h2>
            </div>
            <Link
              href="https://www.google.com/maps/search/?api=1&query=Toronto%2C%20Ontario%2C%20Canada"
              className="inline-flex items-center gap-3 text-sm font-medium tracking-wide text-foreground"
            >
              Open in maps
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="overflow-hidden rounded-sm border border-border bg-background">
            <iframe
              title="ZOOMIE TORONTO location map"
              src="https://www.google.com/maps?q=Toronto%2C%20Ontario%2C%20Canada&output=embed"
              className="h-[420px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
