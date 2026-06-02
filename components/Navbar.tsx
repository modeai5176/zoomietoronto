'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Menu, Search, Heart, ShoppingCart, User } from 'lucide-react'
import { useCart } from '@/components/shopify/CartProvider'
import { SearchDrawer } from '@/components/shopify/SearchDrawer'

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const { openCart, totalQuantity } = useCart()
  const pathname = usePathname()
  const isHomePage = pathname === '/'

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { label: 'Collections', href: '/collections' },
    { label: 'Shop', href: '/shop' },
    { label: 'About', href: '/about' },
    { label: 'Blogs', href: '/blogs' },
    { label: 'Contact', href: '/contact' },
  ]
  const isTransparentHomeNav = isHomePage && !isScrolled
  const iconHoverClass = isTransparentHomeNav ? 'hover:bg-white/10' : 'hover:bg-foreground/10'

  return (
    <>
      <motion.nav
        className={`fixed left-0 right-0 z-40 transition-all duration-500 ${
          isHomePage
            ? isScrolled
              ? 'top-10 bg-background/95 backdrop-blur-md shadow-sm text-foreground'
              : 'top-10 bg-transparent text-white drop-shadow-[0_1px_8px_rgba(0,0,0,0.45)]'
            : 'top-0 bg-background/95 backdrop-blur-md shadow-sm text-foreground'
        }`}
        initial={false}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <motion.div
              className="flex-1"
              whileHover={{ opacity: 0.8 }}
            >
              <Link href="/">
                <h1 className="text-xl font-serif font-semibold tracking-tight cursor-pointer">ZOOMIE TORONTO</h1>
              </Link>
            </motion.div>

            {/* Desktop Nav Links */}
            <div className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
              {navLinks.map((link) => (
                <motion.div key={link.label} whileHover={{ y: -2 }}>
                  <Link
                    href={link.href}
                    className="text-sm font-medium tracking-wide hover:opacity-60 transition-opacity"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Right Icons */}
            <div className="flex-1 flex items-center justify-end gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                className={`hidden sm:inline-flex p-2 rounded-lg transition-colors ${iconHoverClass}`}
                onClick={() => setIsSearchOpen(true)}
                aria-label="Search products"
              >
                <Search size={18} />
              </motion.button>
              <Link href="/shop" aria-label="Browse shop">
                <motion.span
                  whileHover={{ scale: 1.05 }}
                  className={`hidden sm:inline-flex p-2 rounded-lg transition-colors ${iconHoverClass}`}
                >
                  <Heart size={18} />
                </motion.span>
              </Link>
              <motion.button
                whileHover={{ scale: 1.05 }}
                className={`p-2 rounded-lg transition-colors relative ${iconHoverClass}`}
                onClick={openCart}
                aria-label="Open cart"
              >
                <ShoppingCart size={18} />
                {totalQuantity > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-4 h-4 px-1 bg-accent rounded-full text-[10px] leading-4 text-background text-center">
                    {totalQuantity}
                  </span>
                )}
              </motion.button>
              <Link href="/contact" aria-label="Contact customer care">
                <motion.span
                  whileHover={{ scale: 1.05 }}
                  className={`hidden sm:inline-flex p-2 rounded-lg transition-colors ${iconHoverClass}`}
                >
                  <User size={18} />
                </motion.span>
              </Link>
              <button className="md:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                <Menu size={20} />
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div
          className={`fixed left-0 right-0 bg-background border-b border-border z-40 md:hidden transition-all ${
            isHomePage ? 'top-[104px]' : 'top-16'
          }`}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
        >
          <div className="px-4 py-6 space-y-4">
            {navLinks.map((link) => (
              <Link key={link.label} href={link.href} className="block text-sm font-medium tracking-wide hover:opacity-60 py-2">
                {link.label}
              </Link>
            ))}
          </div>
        </motion.div>
      )}
      <SearchDrawer open={isSearchOpen} onOpenChange={setIsSearchOpen} />
    </>
  )
}
