'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence, Variants } from 'framer-motion'
import { usePageLoaded } from '@/components/PageLoadProvider'

const heroImages = [
  { id: 1, src: "/hero/1.png", label: "Casual" },
  { id: 2, src: "/hero/2.png", label: "Aesthetic" },
  { id: 3, src: "/hero/3.png", label: "Outwear" },
  { id: 4, src: "/hero/4.png", label: "Premium" },
  { id: 5, src: "/hero/5.png", label: "Classic" },
]

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(2)
  const isPageLoaded = usePageLoaded()

  const handleThumbnailClick = (index: number) => {
    setActiveIndex(index)

    if (typeof window !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate(12)
    }
  }

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  }

  return (
    <section className="relative h-[100svh] w-full flex flex-col justify-between overflow-hidden bg-black">
      {/* Background Image with AnimatePresence for smooth transitions */}
      <AnimatePresence initial={false}>
        <motion.div
          key={activeIndex}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="absolute inset-0 z-0"
        >
          <img
            src={heroImages[activeIndex].src}
            alt="Hero background"
            className="w-full h-full object-cover"
          />
          {/* Overlay to ensure text readability */}
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30"></div>
        </motion.div>
      </AnimatePresence>

      {/* Main Content (Centered vertically) */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 text-center pt-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isPageLoaded ? 'visible' : 'hidden'}
          className="max-w-3xl mx-auto flex flex-col items-center"
        >
          {/* Top Badge */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 mb-3 px-1 py-1 pr-4 bg-white/20 backdrop-blur-md rounded-full border border-white/10"
          >
            <span className="bg-white text-black text-sm font-semibold px-3 py-1 rounded-full">New</span>
            <span className="text-sm font-medium text-white">Modern Style Ideas</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight text-white mb-6"
          >
            Premium wear <br />
            for modern living
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg text-white/90 max-w-lg mx-auto mb-10 font-normal leading-relaxed"
          >
            Discover our new range of soft clothes made for your daily look and your best days with the finest fabrics.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link
              href="/collections"
              className="bg-white text-black px-8 py-3.5 rounded-full font-semibold hover:bg-gray-100 transition-colors"
            >
              See all collections
            </Link>
            <Link
              href="/contact"
              className="bg-white/20 backdrop-blur-sm border border-white/20 text-white px-8 py-3.5 rounded-full font-semibold hover:bg-white/30 transition-colors"
            >
              Contact us
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Fading blur gradient at the bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-64 sm:h-80 md:h-96 z-0 pointer-events-none">
        <div className="absolute inset-0 backdrop-blur-3xl [mask-image:linear-gradient(to_top,black_60%,transparent)]"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
      </div>

      {/* Thumbnails Row (Bottom) */}
      <div className="relative z-10 w-full pb-8 sm:pb-10">
        <div className="flex justify-center items-end gap-2 sm:gap-3 md:gap-4 max-w-7xl mx-auto px-4 overflow-x-auto snap-x snap-mandatory pb-4">
          {heroImages.map((image, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={image.id}
                onClick={() => handleThumbnailClick(index)}
                className={`group relative flex-shrink-0 overflow-hidden transition-all duration-500 ease-in-out snap-center ${isActive
                    ? "w-24 sm:w-36 md:w-48 h-16 sm:h-24 md:h-32 border-[1.5px] border-white/80"
                    : "w-12 sm:w-16 md:w-24 h-8 sm:h-12 md:h-20 border border-white/40 hover:border-white/70"
                  }`}
              >
                <img
                  src={image.src}
                  alt={image.label}
                  className="w-full h-full object-cover"
                />
                <div className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${isActive ? 'opacity-0' : 'opacity-100 group-hover:opacity-50'}`}></div>

                {/* Label for active thumbnail */}
                {isActive && (
                  <div className="absolute inset-x-0 bottom-0 p-2 sm:p-3 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex items-end justify-center">
                    <span className="text-white text-xs sm:text-sm font-semibold tracking-wide">{image.label}</span>
                  </div>
                )}
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
