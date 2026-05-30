'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export default function EditorialSection() {
  return (
    <section className="overflow-hidden bg-background py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - Large Image */}
          <motion.div
            className="relative h-96 lg:h-full min-h-96 lg:min-h-[600px] overflow-hidden rounded-sm"
            initial={{ opacity: 0.001, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            viewport={{ once: false, amount: 0.25 }}
          >
            <Image
              src="/about.png"
              alt="Craftsmanship"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-transparent"></div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <div>
              <motion.p
                className="text-xs font-medium tracking-widest text-accent uppercase mb-4"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.6 }}
              >
                The ZOOMIE Philosophy
              </motion.p>
              <motion.h2
                className="text-4xl md:text-5xl lg:text-6xl font-serif font-light leading-tight text-foreground mb-6"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                Designed for the <span className="font-semibold">Modern Woman</span>
              </motion.h2>
            </div>

            <motion.div
              className="space-y-6"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <p className="text-base text-foreground/80 font-light leading-relaxed">
                Every dress, every blazer, every piece of outerwear in the ZOOMIE TORONTO collection is a study in intentional design. We create for women who understand that true luxury whispers rather than shouts—women who choose investment pieces over fleeting trends.
              </p>
              <p className="text-base text-foreground/80 font-light leading-relaxed">
                Our dresses flow with elegance. Our tailoring is architectural. Our fabrics—Italian silks, Japanese cottons, Himalayan cashmere—are sourced from the world&apos;s finest mills. Hand-finished seams, invisible zippers, and couture-level construction ensure each piece is a timeless investment.
              </p>
            </motion.div>

            {/* Features */}
            <motion.div
              className="space-y-3 pt-2 border-t border-border mt-8"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              {[
                'Couture-Inspired Construction',
                'Premium European & Asian Fabrics',
                'Timeless Silhouettes',
                'Ethical & Sustainable Practices',
              ].map((feature, idx) => (
                <div key={idx} className="flex gap-4 items-center py-2">
                  <div className="w-1.5 h-1.5 bg-accent rounded-full flex-shrink-0"></div>
                  <p className="text-sm text-foreground/80 font-light">{feature}</p>
                </div>
              ))}
            </motion.div>

            {/* CTA */}
            <motion.button
              className="inline-flex items-center gap-3 px-8 py-4 bg-foreground text-background rounded-sm font-medium tracking-wide hover:bg-opacity-90 transition-all"
              whileHover={{ x: 2 }}
              whileTap={{ scale: 0.98 }}
            >
              Read Our Story
              <ArrowRight size={16} />
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
