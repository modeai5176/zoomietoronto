import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Blogs | ZOOMIE TORONTO',
  description: 'ZOOMIE TORONTO blogs and style stories are coming soon.',
}

export default function BlogsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      <section className="min-h-[78vh] px-4 sm:px-6 lg:px-8 pt-32 pb-20 flex items-center">
        <div className="max-w-7xl mx-auto w-full">
          <div className="max-w-4xl">
            <span className="text-xs uppercase tracking-widest text-accent">ZOOMIE Stories</span>
            <h1 className="mt-6 text-5xl md:text-7xl lg:text-8xl font-serif font-light leading-none text-foreground">
              Blogs Uploading <span className="font-semibold italic">Soon</span>
            </h1>
            <p className="mt-7 max-w-2xl text-base md:text-lg font-light leading-relaxed text-foreground/70">
              Stay tuned for styling notes, seasonal edits, fabric stories, and behind-the-brand moments from ZOOMIE TORONTO.
            </p>
            <Link
              href="/shop"
              className="mt-10 inline-flex items-center gap-3 rounded-sm bg-foreground px-8 py-4 text-sm font-medium tracking-wide text-background transition-opacity hover:opacity-90"
            >
              Explore latest pieces
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
