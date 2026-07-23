'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { ImageGallery } from '@/components/ImageGallery'
import { VariantSelector } from '@/components/VariantSelector'
import { Rating } from '@/components/Rating'
import { Badge } from '@/components/Badge'
import { ReviewSection } from '@/components/ReviewSection'
import { ProductCard } from '@/components/ProductCard'
import { getProductBySlug, PRODUCTS, ProductVariant } from '@/lib/products'
import { TRANSITION } from '@/lib/constants'
import { Heart, Share2, Check, Truck, Shield, ShoppingCart } from 'lucide-react'
import { useCart } from '@/lib/cart-context'
import { useToast } from '@/lib/toast-context'

interface ProductDetailsPageProps {
  params: Promise<{ slug: string }>
}

export default function ProductDetailsPage({ params }: ProductDetailsPageProps) {
  const [slug, setSlug] = useState<string>('')
  const [mounted, setMounted] = useState(false)

  // Get slug from params
  if (!mounted) {
    params.then((p) => {
      setSlug(p.slug)
      setMounted(true)
    })
  }

  const product = mounted ? getProductBySlug(slug) : null
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null)
  const [quantity, setQuantity] = useState(1)
  const [isWishlisted, setIsWishlisted] = useState(false)
  const { addItem } = useCart()
  const { addToast } = useToast()

  const handleAddToCart = () => {
    if (!product) return
    addItem({
      productId: product.slug,
      name: product.name,
      price: (selectedVariant || product.variants[0]).price,
      image: product.image,
      quantity,
      selectedVariant: selectedVariant
        ? {
            size: (selectedVariant as any).size,
            color: (selectedVariant as any).color,
          }
        : undefined,
    })
    addToast(`${product.name} x${quantity} added to cart`, 'success', 2000)
    setQuantity(1)
  }

  if (!mounted || !product) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <p className="text-muted-foreground mb-4">Loading...</p>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  const variant = selectedVariant || product.variants[0]
  const relatedProducts = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4)

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      {/* Breadcrumb */}
      <motion.nav
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-4 text-sm"
      >
        <div className="flex items-center gap-2 text-muted-foreground">
          <Link href="/" className="hover:text-foreground transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/products" className="hover:text-foreground transition-colors">
            Products
          </Link>
          <span>/</span>
          <Link href={`/products?category=${product.category}`} className="hover:text-foreground transition-colors">
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-foreground font-medium">{product.name}</span>
        </div>
      </motion.nav>

      {/* Product Details */}
      <div className="flex-1 py-8 sm:py-12 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-12">
          {/* Image Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={TRANSITION.DEFAULT}
          >
            <ImageGallery images={product.images} alt={product.name} />
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={TRANSITION.DEFAULT}
            className="flex flex-col"
          >
            {/* Badge and Title */}
            {product.badge && (
              <Badge variant="best-seller" className="w-fit mb-3">
                {product.badge}
              </Badge>
            )}

            <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-3">{product.name}</h1>

            {/* Rating */}
            <div className="mb-4">
              <Rating rating={product.rating} reviewCount={product.reviewCount} showReviewCount size="lg" />
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-6 pb-6 border-b border-border/40">
              <span className="text-4xl font-bold text-foreground">${variant.price.toFixed(2)}</span>
              {product.originalPrice && (
                <>
                  <span className="text-lg text-muted-foreground line-through">
                    ${product.originalPrice.toFixed(2)}
                  </span>
                  <span className="text-sm font-semibold text-red-500">
                    Save ${(product.originalPrice - variant.price).toFixed(2)}
                  </span>
                </>
              )}
            </div>

            {/* Description */}
            <p className="text-muted-foreground mb-6">{product.longDescription}</p>

            {/* Variant Selector */}
            <div className="mb-8">
              <VariantSelector
                variants={product.variants}
                selectedVariant={selectedVariant || undefined}
                onSelect={setSelectedVariant}
              />
            </div>

            {/* Quantity */}
            <div className="flex items-center gap-4 mb-6">
              <label className="text-sm font-semibold text-foreground">Quantity:</label>
              <div className="flex items-center border border-border rounded-lg">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2 hover:bg-muted transition-colors"
                >
                  −
                </motion.button>
                <input
                  type="number"
                  min="1"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
                  className="w-12 text-center focus:outline-none bg-transparent"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-2 hover:bg-muted transition-colors"
                >
                  +
                </motion.button>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex gap-3 mb-8">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAddToCart}
                className="flex-1 py-4 px-6 bg-primary text-primary-foreground rounded-lg font-semibold text-lg hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
              >
                <ShoppingCart size={20} />
                Add to Cart
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setIsWishlisted(!isWishlisted)}
                className="py-4 px-6 border-2 border-border rounded-lg font-semibold hover:border-primary hover:text-primary transition-colors flex items-center justify-center gap-2"
              >
                <Heart size={20} fill={isWishlisted ? 'currentColor' : 'none'} />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="py-4 px-6 border-2 border-border rounded-lg font-semibold hover:border-primary hover:text-primary transition-colors flex items-center justify-center gap-2"
              >
                <Share2 size={20} />
              </motion.button>
            </div>

            {/* Stock Status */}
            {product.inStock && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 bg-emerald-50 text-emerald-900 rounded-lg flex items-center gap-2 mb-6"
              >
                <Check size={20} />
                <span className="text-sm font-medium">In Stock - Ships in 2-3 business days</span>
              </motion.div>
            )}

            {/* Features */}
            <div className="grid grid-cols-2 gap-4 p-4 bg-primary/5 rounded-lg">
              {[
                { icon: Truck, label: 'Free Shipping' },
                { icon: Shield, label: 'Authentic' },
              ].map((feature, idx) => {
                const Icon = feature.icon
                return (
                  <div key={idx} className="flex items-center gap-2">
                    <Icon size={18} className="text-primary" />
                    <span className="text-xs font-medium">{feature.label}</span>
                  </div>
                )
              })}
            </div>
          </motion.div>
        </div>

        {/* Reviews Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="py-12 border-t border-border/40"
        >
          <ReviewSection
            reviews={product.reviews}
            averageRating={product.rating}
            totalReviews={product.reviewCount}
          />
        </motion.div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="py-12 border-t border-border/40"
          >
            <h2 className="text-2xl font-bold text-foreground mb-8">Related Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((related) => (
                <ProductCard key={related.id} product={related} variant="compact" />
              ))}
            </div>
          </motion.section>
        )}
      </div>

      <Footer />
    </div>
  )
}


