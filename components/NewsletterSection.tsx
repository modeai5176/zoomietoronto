'use client'

import { motion } from 'framer-motion'
import { Mail, ArrowRight } from 'lucide-react'
import { useState } from 'react'

export default function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitted(true)
    setTimeout(() => setIsSubmitted(false), 3000)
    setEmail('')
  }

  return (
    <section className="bg-foreground py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <motion.div
          className="text-center space-y-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {/* Icon */}
          <motion.div
            className="flex justify-center"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 100, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <div className="p-4 bg-background/20 rounded-full border border-background/30">
              <Mail size={28} className="text-background" />
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            className="space-y-5"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-light text-background leading-tight">
              Subscribe to Our <span className="font-semibold">Luxury Letter</span>
            </h2>
            <p className="text-base text-background/80 font-light leading-relaxed max-w-2xl mx-auto">
              Receive exclusive previews of new collections, insider styling tips, and invitations to private shopping events. Only the finest pieces and moments, delivered to your inbox.
            </p>
          </motion.div>

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            className="max-w-md mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 px-5 py-3.5 rounded-sm bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-background/50"
              />
              <motion.button
                type="submit"
                className="px-6 py-3.5 bg-background text-foreground rounded-sm font-medium tracking-wide hover:bg-opacity-90 transition-all flex items-center gap-2"
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.98 }}
              >
                <ArrowRight size={16} />
              </motion.button>
            </div>

            {/* Success Message */}
            <motion.div
              className="mt-4"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: isSubmitted ? 1 : 0, y: isSubmitted ? 0 : -10 }}
              transition={{ duration: 0.3 }}
            >
              {isSubmitted && (
                <p className="text-sm text-background font-light">
                  Thank you for subscribing. Check your inbox for a special welcome offer.
                </p>
              )}
            </motion.div>
          </motion.form>

          {/* Trust Text */}
          <p className="text-xs text-background/70 font-light tracking-wide">
            We respect your privacy. Unsubscribe anytime.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
