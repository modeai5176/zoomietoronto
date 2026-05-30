import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Check, ShieldCheck, Sparkles } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'About | ZOOMIE TORONTO',
  description: 'Discover the ZOOMIE TORONTO philosophy, craftsmanship, and commitment to genuine contemporary fashion.',
}

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 lg:pb-28">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
            <div className="space-y-7">
              <span className="text-xs uppercase tracking-widest text-accent">Toronto born, globally styled</span>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-light leading-none text-foreground">
                Fashion With <span className="font-semibold italic">Presence</span>
              </h1>
              <p className="max-w-xl text-base md:text-lg font-light leading-relaxed text-foreground/70">
                ZOOMIE TORONTO creates refined outerwear and elevated everyday pieces for women who move with clarity, taste, and quiet confidence.
              </p>
            </div>

            <div className="relative h-[420px] overflow-hidden rounded-sm bg-secondary lg:h-[620px]">
              <Image
                src="/about.png"
                alt="ZOOMIE TORONTO craftsmanship"
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 border-t border-white/40 pt-5 text-white">
                <p className="text-xs uppercase tracking-widest text-white/75">Brand signature</p>
                <p className="mt-2 max-w-sm font-serif text-3xl leading-tight">Tailored silhouettes, modern energy, lasting wear.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-secondary/35">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-3">
            {[
              {
                icon: Sparkles,
                title: 'Designed With Intent',
                text: 'Every piece is selected for proportion, texture, and everyday polish. The collection is built around silhouettes that feel current without expiring after one season.',
              },
              {
                icon: ShieldCheck,
                title: 'Genuine Product Standard',
                text: 'Live catalog data, pricing, variants, and availability come directly from Shopify, keeping the shopping experience transparent and aligned with the real store.',
              },
              {
                icon: Check,
                title: 'Wearable Luxury',
                text: 'The brand focuses on outerwear, dresses, and essentials that balance presence with practicality, made for repeat wear rather than one-time styling.',
              },
            ].map((item) => (
              <div key={item.title} className="border-t border-border pt-7">
                <item.icon size={22} className="mb-6 text-accent" />
                <h2 className="font-serif text-3xl font-light text-foreground">{item.title}</h2>
                <p className="mt-4 text-sm leading-relaxed text-foreground/70">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
            <div>
              <span className="text-xs uppercase tracking-widest text-accent">The promise</span>
              <h2 className="mt-4 max-w-xl font-serif text-4xl font-light leading-tight text-foreground md:text-6xl">
                Pieces that look considered before you say a word.
              </h2>
            </div>

            <div className="space-y-8 text-foreground/75">
              <p className="text-lg font-light leading-relaxed">
                ZOOMIE TORONTO is shaped by a simple belief: clothing should sharpen your presence without overwhelming your personality. The collection favors strong coats, polished layers, and feminine staples that carry from weekday movement to evening plans.
              </p>
              <div className="grid gap-5 sm:grid-cols-2">
                {['Clean construction', 'Modern feminine cuts', 'Curated seasonal drops', 'Direct store availability'].map((value) => (
                  <div key={value} className="flex items-center gap-3 border-t border-border pt-4">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    <p className="text-sm uppercase tracking-wide text-foreground/80">{value}</p>
                  </div>
                ))}
              </div>
              <Link
                href="/shop"
                className="inline-flex items-center gap-3 rounded-sm bg-foreground px-8 py-4 text-sm font-medium tracking-wide text-background transition-opacity hover:opacity-90"
              >
                Explore the shop
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
