'use client'

import { motion } from 'framer-motion'
import { Instagram, Heart } from 'lucide-react'

const communityPosts = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop',
    username: '@zoomietoronto',
    likes: 4230,
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1581090167562-40460ef784fa?w=400&h=400&fit=crop',
    username: '@zoomietoronto',
    likes: 5105,
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1595614662176-fab94d440a38?w=400&h=400&fit=crop',
    username: '@zoomietoronto',
    likes: 3890,
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1539533057592-4c69c7bea0ba?w=400&h=400&fit=crop',
    username: '@zoomietoronto',
    likes: 6220,
  },
  {
    id: 5,
    image: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=400&h=400&fit=crop',
    username: '@zoomietoronto',
    likes: 4680,
  },
  {
    id: 6,
    image: 'https://images.unsplash.com/photo-1551804979-5f4e25c76b18?w=400&h=400&fit=crop',
    username: '@zoomietoronto',
    likes: 5445,
  },
]

export default function CommunitySection() {
  return (
    <section className="bg-background py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <Instagram size={20} className="text-accent" />
            <p className="text-xs font-medium tracking-widest text-accent uppercase">Community</p>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-light text-foreground mb-6">
            Follow Our <span className="font-semibold">Luxury Moments</span>
          </h2>
          <p className="text-base text-muted-foreground max-w-2xl mx-auto">
            Join our community of elegant women sharing their ZOOMIE TORONTO style. Tag #zoomietoronto to be featured.
          </p>
        </motion.div>

        {/* Instagram Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6 mb-12">
          {communityPosts.map((post, idx) => (
            <motion.div
              key={post.id}
              className="relative group overflow-hidden rounded-sm bg-secondary aspect-square cursor-pointer"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              viewport={{ once: true }}
            >
              <img
                src={post.image}
                alt="Community post"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                <div className="flex items-center gap-2 text-white">
                  <Heart size={20} fill="white" />
                  <span className="text-sm font-medium">{post.likes.toLocaleString()}</span>
                </div>
              </div>

              {/* Username */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-white text-xs font-medium tracking-wide">{post.username}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Instagram CTA */}
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <a
            href="https://instagram.com/zoomietoronto"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-10 py-4 bg-foreground text-background rounded-sm font-medium tracking-wide hover:bg-opacity-90 transition-all"
          >
            <Instagram size={18} />
            Follow @zoomietoronto
          </a>
        </motion.div>
      </div>
    </section>
  )
}
