'use client'

import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function PremiumBanner() {
  return (
    <section className="relative h-96 md:h-screen bg-foreground flex items-center justify-center overflow-hidden">
      {/* Background Image with Warm Overlay */}
      <div className="absolute inset-0">
        <img
          src="/prem-banner.png"
          alt="Luxury occasion wear"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-amber-900/60 via-amber-900/40 to-amber-800/60"></div>
      </div>

      {/* Content */}
      <motion.div
        className="relative z-10 container max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-white"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <motion.div
          className="space-y-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="text-xs font-medium tracking-widest uppercase opacity-90">Limited Edition</p>
          <h2 className="text-5xl sm:text-7xl lg:text-8xl font-serif font-light leading-tight">
            The Art of <span className="font-semibold">Elegance</span>
          </h2>
          <p className="text-base font-light opacity-90 max-w-2xl leading-relaxed">
            Introducing our most coveted collection—timeless dresses and exceptional outerwear crafted for women who understand that true luxury is an investment in beauty and quality.
          </p>

          <motion.button
            className="inline-flex items-center gap-3 bg-white text-amber-900 px-10 py-4 rounded-sm font-medium tracking-wide hover:bg-amber-50 transition-all shadow-lg hover:shadow-xl"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            Explore Now
            <ArrowRight size={16} />
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Subtle Gradient Overlay from Bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none"></div>
    </section>
  )
}
