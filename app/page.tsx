'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { ProductCard } from '@/components/ProductCard'
import { CategoryCard } from '@/components/CategoryCard'
import { SectionHeader } from '@/components/SectionHeader'
import { Badge } from '@/components/Badge'
import { PRODUCTS, CATEGORIES, getFeaturedProducts } from '@/lib/products'
import { ANIMATION_VARIANTS, TRANSITION } from '@/lib/constants'
import { ArrowRight, Sparkles, Shield, Truck } from 'lucide-react'

const categoryImages: Record<string, string> = {
  Watches: '/images/categories/watches.png',
  Jewelry: '/images/categories/jewelry.png',
  Accessories: '/images/categories/accessories.png',
  'Home & Lifestyle': '/images/categories/home-lifestyle.png',
  Collectibles: '/images/categories/collectibles.png',
}

export default function HomePage() {
  const featuredProducts = getFeaturedProducts(6)
  const allProducts = PRODUCTS.slice(0, 8)

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={TRANSITION.SLOW}
        className="relative h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero.png"
            alt="Hero"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent" />
        </div>

        {/* Hero Content */}
        <motion.div
          initial={ANIMATION_VARIANTS.slideInLeft.initial}
          animate={ANIMATION_VARIANTS.slideInLeft.animate}
          transition={TRANSITION.SMOOTH}
          className="relative z-10 max-w-3xl px-6 sm:px-8 text-white"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Badge variant="default" className="mb-4 inline-block">
              <Sparkles className="inline mr-1" size={14} />
              Welcome to Luxury
            </Badge>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-4 text-balance"
          >
            Discover Premium Collections
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-lg sm:text-xl text-white/80 mb-8 max-w-2xl text-balance"
          >
            Curated luxury products for the discerning customer. Experience timeless elegance and exceptional craftsmanship.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white text-black rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors flex items-center justify-center gap-2"
            >
              Explore Now
              <ArrowRight size={20} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-white/20 text-white rounded-lg font-bold text-lg hover:bg-white/30 transition-colors backdrop-blur-sm"
            >
              Learn More
            </motion.button>
          </motion.div>
        </motion.div>
      </motion.section>

      {/* Features Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={TRANSITION.DEFAULT}
        className="py-16 sm:py-24 bg-primary/5 border-y border-border/40"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              {
                icon: Truck,
                title: 'Free Shipping',
                description: 'On orders over $100. Fast and secure delivery worldwide.',
              },
              {
                icon: Shield,
                title: 'Authenticity Guaranteed',
                description: 'Every product is verified for authenticity and quality.',
              },
              {
                icon: ArrowRight,
                title: '30-Day Returns',
                description: 'Hassle-free returns and exchanges within 30 days.',
              },
            ].map((feature, idx) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="text-center"
                >
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4"
                  >
                    <Icon size={32} />
                  </motion.div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </motion.section>

      {/* Categories Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <SectionHeader
          subtitle="Shop by Category"
          title="Our Collections"
          description="Explore our carefully curated collection of luxury items"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {CATEGORIES.map((category, idx) => {
            if (idx === 0) {
              return (
                <div key={category} className="sm:col-span-2">
                  <CategoryCard
                    title={category}
                    slug={category.toLowerCase()}
                    image={categoryImages[category]}
                    featured
                  />
                </div>
              )
            }
            return (
              <CategoryCard
                key={category}
                title={category}
                slug={category.toLowerCase()}
                image={categoryImages[category]}
              />
            )
          })}
        </div>
      </motion.section>

      {/* Featured Products Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        id="featured"
        className="py-16 sm:py-24 bg-primary/5 border-y border-border/40"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            subtitle="Handpicked for You"
            title="Featured Products"
            description="Discover our most luxurious and sought-after items"
          />

          <motion.div
            variants={ANIMATION_VARIANTS.staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="flex justify-center mt-12"
          >
            <Link
              href="/products"
              className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors flex items-center gap-2"
            >
              View All Products
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </motion.section>

      {/* Best Sellers Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <SectionHeader
          subtitle="Most Popular"
          title="Best Sellers"
          description="Our customers' favorite products"
        />

        <motion.div
          variants={ANIMATION_VARIANTS.staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {allProducts.map((product) => (
            <ProductCard key={product.id} product={product} variant="compact" />
          ))}
        </motion.div>
      </motion.section>

      {/* Newsletter Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="py-16 sm:py-24 bg-primary/10 border-y border-border/40"
      >
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-bold text-foreground mb-4"
          >
            Subscribe to Our Newsletter
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground mb-8"
          >
            Get exclusive offers, new product launches, and luxury lifestyle tips delivered to your inbox.
          </motion.p>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-3 bg-background border border-border rounded-lg focus:outline-none focus:border-primary transition-colors"
              required
            />
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
            >
              Subscribe
            </motion.button>
          </motion.form>
        </div>
      </motion.section>

      <Footer />
    </div>
  )
}
