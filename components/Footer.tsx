'use client'

import { motion } from 'framer-motion'
import { Instagram, Twitter, Facebook, Mail } from 'lucide-react'

const footerLinks = {
  shop: ['All Dresses', 'Outerwear', 'Occasion Wear', 'New Arrivals', 'Sale'],
  company: ['Our Story', 'Craftsmanship', 'Press', 'Journal', 'Sustainability'],
  support: ['Contact', 'Returns & Exchanges', 'Shipping Info', 'Size Guide', 'FAQ'],
  legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'Accessibility'],
}

export default function Footer() {
  const socialLinks = [
    { icon: Instagram, href: 'https://instagram.com/zoomietoronto', label: 'Instagram' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Mail, href: 'mailto:hello@zoomietoronto.com', label: 'Email' },
  ]

  return (
    <footer className="bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 mb-24">
          {/* Brand Column */}
          <motion.div
            className="space-y-8 md:col-span-1"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-4xl lg:text-5xl font-serif font-light">ZOOMIE</h3>
            <p className="text-sm font-light text-background/70 leading-relaxed">
              Premium luxury women&apos;s fashion crafted in Toronto. Elevated dresses, occasion wear, and outerwear for the modern woman.
            </p>
            <div className="flex gap-4 pt-2">
              {socialLinks.map(({ icon: Icon, href, label }, idx) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={label}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="p-2 hover:bg-background/15 rounded-sm transition-colors"
                  whileHover={{ scale: 1.1 }}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: idx * 0.05, duration: 0.3 }}
                  viewport={{ once: true }}
                >
                  <Icon size={16} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Links Columns */}
          {Object.entries(footerLinks).map(([category, links], colIdx) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: (colIdx + 1) * 0.08 }}
              viewport={{ once: true }}
            >
              <h4 className="font-medium text-xs uppercase tracking-widest mb-6 text-background/90">
                {category === 'shop' && 'Shop'}
                {category === 'company' && 'Company'}
                {category === 'support' && 'Support'}
                {category === 'legal' && 'Legal'}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm font-light text-background/70 hover:text-background transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-background/20 mb-8"></div>

        {/* Bottom Footer */}
        <motion.div
          className="flex flex-col sm:flex-row justify-between items-center gap-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <p className="text-xs font-light text-background/60">
            © 2026 ZOOMIE TORONTO. All rights reserved.
          </p>
          <p className="text-xs font-light text-background/60">
            Crafted with dedication to luxury and elegance.
          </p>
        </motion.div>
      </div>
    </footer>
  )
}
