'use client'

import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

const testimonials = [
  {
    id: 1,
    name: 'Charlotte M.',
    role: 'Fashion Editor',
    content:
      'The Evening Gown is absolutely stunning. The quality is unmatched and it arrived beautifully packaged. I felt like royalty wearing it.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
  },
  {
    id: 2,
    name: 'Sofia K.',
    role: 'Luxury Stylist',
    content:
      'ZOOMIE TORONTO pieces are investment quality. Every seam is perfect, every fabric is luxurious. This is how high-end fashion should be.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
  },
  {
    id: 3,
    name: 'Margot L.',
    role: 'Creative Director',
    content:
      'The Trench Coat is a masterpiece. Elegant, timeless, and impeccably constructed. I receive compliments every time I wear it.',
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
  },
]

const stats = [
  { number: '50K+', label: 'Happy Customers' },
  { number: '4.9★', label: 'Average Rating' },
  { number: '100%', label: 'Satisfaction' },
]

const TestimonialCard = ({ testimonial, index }: { testimonial: typeof testimonials[0]; index: number }) => {
  return (
    <motion.div
      className="bg-white p-8 rounded-lg border border-border hover:border-accent/50 transition-colors"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
    >
      {/* Rating */}
      <div className="flex gap-1 mb-4">
        {[...Array(testimonial.rating)].map((_, i) => (
          <Star key={i} size={16} fill="currentColor" className="text-accent" />
        ))}
      </div>

      {/* Content */}
      <p className="text-foreground/90 font-light text-lg leading-relaxed mb-6 italic">"{testimonial.content}"</p>

      {/* Author */}
      <div className="flex items-center gap-4">
        <img src={testimonial.avatar} alt={testimonial.name} className="w-12 h-12 rounded-full object-cover" />
        <div>
          <p className="font-medium text-foreground">{testimonial.name}</p>
          <p className="text-sm text-muted-foreground">{testimonial.role}</p>
        </div>
      </div>
    </motion.div>
  )
}

export default function SocialProofSection() {
  return (
    <section className="bg-background py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              viewport={{ once: true }}
            >
              <motion.p
                className="text-5xl md:text-6xl font-serif font-semibold text-foreground mb-2"
                whileInView={{ scale: [0.95, 1.05, 1] }}
                transition={{ duration: 0.8, delay: idx * 0.1 }}
              >
                {stat.number}
              </motion.p>
              <p className="text-sm font-medium tracking-wide text-muted-foreground uppercase">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Testimonials Header */}
        <motion.div
          className="mb-20 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <span className="text-xs uppercase tracking-widest text-accent mb-4 block">Customer Love</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-light text-foreground mb-6">
            Loved by <span className="font-semibold">Luxury Lovers</span>
          </h2>
          <p className="text-base text-foreground/70 font-light max-w-2xl mx-auto">
            Discover why discerning women trust ZOOMIE TORONTO for investment pieces that elevate their wardrobe.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} index={index} />
          ))}
        </div>

        {/* Divider */}
        <motion.div
          className="w-full h-0.5 bg-gradient-to-r from-transparent via-border to-transparent my-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          viewport={{ once: true }}
        ></motion.div>

        {/* Publications/Trust Logos */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="text-sm font-medium text-muted-foreground uppercase tracking-wide mb-8">
            Featured in
          </p>
          <div className="flex flex-wrap items-center justify-center gap-10">
            {['Vogue Canada', 'Elle', 'Harper\'s Bazaar', 'Fashion Forward', 'Luxury Edit'].map((publication, idx) => (
              <motion.p
                key={idx}
                className="text-sm font-light text-foreground/60 hover:text-foreground transition-colors"
                whileHover={{ opacity: 1 }}
              >
                {publication}
              </motion.p>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
