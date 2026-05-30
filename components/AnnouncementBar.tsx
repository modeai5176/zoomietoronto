'use client'

import { motion } from 'framer-motion'

export default function AnnouncementBar() {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-10 bg-primary text-primary-foreground px-4 overflow-hidden border-b border-border/30">
      <div className="flex items-center justify-center gap-8">
        {[0, 1, 2].map((idx) => (
          <motion.div
            key={idx}
            className="flex h-10 items-center whitespace-nowrap text-sm font-medium tracking-wide"
            animate={{ x: [0, -2000] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          >
            Free express shipping on orders over $150 - Crafted in Toronto - Premium quality guaranteed
          </motion.div>
        ))}
      </div>
    </div>
  )
}
