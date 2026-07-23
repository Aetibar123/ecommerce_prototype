'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ShoppingCart, Heart } from 'lucide-react'
import { Product } from '@/lib/products'
import { Badge } from './Badge'
import { Rating } from './Rating'
import { DESIGN, TRANSITION } from '@/lib/constants'
import { useCart } from '@/lib/cart-context'
import { useToast } from '@/lib/toast-context'

interface ProductCardProps {
  product: Product
  variant?: 'default' | 'compact'
}

export function ProductCard({ product, variant = 'default' }: ProductCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false)
  const [imageIndex, setImageIndex] = useState(0)
  const { addItem } = useCart()
  const { addToast } = useToast()

  const handleAddToCart = () => {
    addItem({
      productId: product.slug,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1,
    })
    addToast(`${product.name} added to cart`, 'success', 2000)
  }

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  const badgeVariantMap: Record<string, any> = {
    'Best Seller': 'best-seller',
    'Handcrafted': 'handcrafted',
    'Popular': 'popular',
    'Rare': 'rare',
    'Sale': 'sale',
    'Deal': 'deal',
  }

  const badgeVariant = product.badge
    ? (badgeVariantMap[product.badge] || 'default')
    : undefined

  if (variant === 'compact') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={TRANSITION.DEFAULT}
        whileHover={{ y: -4 }}
        className="h-full flex flex-col"
      >
        <Link href={`/products/${product.slug}`} className="group">
          <div className="relative aspect-square overflow-hidden rounded-lg mb-3 bg-muted">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-500"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
            {product.badge && badgeVariant && (
              <div className="absolute top-2 left-2">
                <Badge variant={badgeVariant}>{product.badge}</Badge>
              </div>
            )}
          </div>
        </Link>

        <div className="flex-1 flex flex-col gap-2">
          <Link href={`/products/${product.slug}`} className="group">
            <h3 className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2">
              {product.name}
            </h3>
          </Link>

          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">{product.category}</span>
          </div>

          <Rating rating={product.rating} size="sm" />

          <div className="mt-auto flex items-baseline gap-2">
            <span className="text-lg font-semibold text-foreground">
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <>
                <span className="text-sm text-muted-foreground line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
                <span className="text-xs font-semibold text-red-500">-{discount}%</span>
              </>
            )}
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleAddToCart}
          className="w-full mt-3 py-2.5 px-3 bg-primary text-primary-foreground rounded-lg font-medium text-sm hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-primary/40 disabled:opacity-50 disabled:cursor-not-allowed"
          aria-label={`Add ${product.name} to cart`}
        >
          <ShoppingCart size={16} />
          Add
        </motion.button>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={TRANSITION.DEFAULT}
      whileHover={{ y: -8 }}
      className="h-full flex flex-col group"
    >
      <Link href={`/products/${product.slug}`} className="relative aspect-square overflow-hidden rounded-xl mb-4 bg-muted">
        <div className="relative w-full h-full">
          <Image
            src={product.images[imageIndex] || product.image}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </div>

        {product.badge && badgeVariant && (
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="absolute top-3 left-3"
          >
            <Badge variant={badgeVariant}>{product.badge}</Badge>
          </motion.div>
        )}

        {product.images.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
            {product.images.map((_, idx) => (
              <motion.button
                key={idx}
                onClick={(e) => {
                  e.preventDefault()
                  setImageIndex(idx)
                }}
                className={`h-1.5 rounded-full transition-all ${
                  idx === imageIndex ? 'w-6 bg-white' : 'w-1.5 bg-white/50 hover:bg-white/70'
                }`}
                whileHover={{ scale: 1.2 }}
              />
            ))}
          </div>
        )}

        <motion.button
          onClick={(e) => {
            e.preventDefault()
            setIsWishlisted(!isWishlisted)
          }}
          className="absolute top-3 right-3 p-2.5 rounded-full bg-white/90 text-foreground hover:bg-white shadow-md transition-all focus:outline-none focus:ring-2 focus:ring-primary/40"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          aria-pressed={isWishlisted}
        >
          <Heart
            size={18}
            fill={isWishlisted ? 'currentColor' : 'none'}
            className={isWishlisted ? 'text-red-500' : ''}
          />
        </motion.button>
      </Link>

      <div className="flex-1 flex flex-col gap-3">
        <div>
          <Link href={`/products/${product.slug}`}>
            <h3 className="text-base font-semibold text-foreground group-hover:text-primary transition-colors mb-1 line-clamp-2">
              {product.name}
            </h3>
          </Link>
          <p className="text-xs text-muted-foreground">{product.category}</p>
        </div>

        <Rating rating={product.rating} reviewCount={product.reviewCount} showReviewCount size="sm" />

        <p className="text-sm text-muted-foreground line-clamp-2">{product.description}</p>

        <div className="mt-auto">
          <div className="flex items-baseline gap-2 mb-3">
            <span className="text-xl font-bold text-foreground">
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <>
                <span className="text-sm text-muted-foreground line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
                <span className="text-xs font-semibold text-red-500">-{discount}%</span>
              </>
            )}
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleAddToCart}
            className="w-full py-3 px-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-primary/40 disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label={`Add ${product.name} to cart`}
          >
            <ShoppingCart size={18} />
            Add to Cart
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}
