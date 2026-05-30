'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const lookbookItems = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1581090167562-40460ef784fa?w=500&h=600&fit=crop',
    title: 'Elegant Evenings',
    subtitle: 'Couture-Inspired Dresses',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=600&fit=crop',
    title: 'Occasion Wear',
    subtitle: 'Timeless Sophistication',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1595614662176-fab94d440a38?w=500&h=600&fit=crop',
    title: 'Luxury Essentials',
    subtitle: 'Modern Femininity',
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1551804979-5f4e25c76b18?w=500&h=600&fit=crop',
    title: 'Signature Outerwear',
    subtitle: 'Premium Tailoring',
  },
]

export default function LookbookSection() {
  return (
    <section className="bg-background py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <span className="text-xs uppercase tracking-widest text-accent mb-4 block">Campaign</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-light text-foreground mb-6 leading-tight">
            Spring 2026 <span className="font-semibold">Lookbook</span>
          </h2>
          <p className="text-base text-muted-foreground max-w-2xl">
            Discover the latest editorial collection showcasing the essence of modern luxury women&apos;s fashion.
          </p>
        </motion.div>

        {/* Featured Image + Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-8">
          {/* Large Featured Image */}
          <motion.div
            className="lg:col-span-2 relative h-[500px] lg:h-[600px] overflow-hidden rounded-sm group"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <img
              src={lookbookItems[0].image}
              alt={lookbookItems[0].title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <p className="text-sm uppercase tracking-widest text-white/80 mb-2">Featured</p>
                <h3 className="text-3xl md:text-4xl font-serif font-light mb-2">{lookbookItems[0].title}</h3>
                <p className="text-sm text-white/90">{lookbookItems[0].subtitle}</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Side Grid */}
          <div className="lg:col-span-2 grid grid-cols-2 gap-6 lg:gap-8">
            {lookbookItems.slice(1).map((item, idx) => (
              <motion.div
                key={item.id}
                className="relative h-64 md:h-80 lg:h-64 overflow-hidden rounded-sm group cursor-pointer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: (idx + 1) * 0.1 }}
                viewport={{ once: true }}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute inset-0 flex flex-col justify-end p-5 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <h3 className="text-lg font-serif font-light">{item.title}</h3>
                  <p className="text-xs text-white/80 mt-1">{item.subtitle}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* View Lookbook CTA */}
        <motion.div
          className="flex justify-center mt-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <button className="inline-flex items-center gap-3 px-10 py-4 bg-foreground text-background rounded-sm font-medium tracking-wide hover:bg-opacity-90 transition-all">
            View Full Lookbook
            <ArrowRight size={16} />
          </button>
        </motion.div>
      </div>
    </section>
  )
}
