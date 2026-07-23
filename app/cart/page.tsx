'use client'

import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { useCart } from '@/lib/cart-context'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Minus, Plus, X, ShoppingBag } from 'lucide-react'
import { TRANSITION } from '@/lib/constants'

export default function CartPage() {
  const router = useRouter()
  const { items, removeItem, updateQuantity, subtotal, clearCart } = useCart()

  const shipping = subtotal > 100 ? 0 : 15
  const tax = Math.round(subtotal * 0.08 * 100) / 100
  const total = subtotal + shipping + tax

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: TRANSITION.DEFAULT,
    },
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12">
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={TRANSITION.DEFAULT}
          className="mb-12"
        >
          <h1 className="text-4xl font-bold text-foreground mb-2">Shopping Cart</h1>
          <p className="text-muted-foreground">
            {items.length} {items.length === 1 ? 'item' : 'items'} in your cart
          </p>
        </motion.div>

        {items.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={TRANSITION.DEFAULT}
            className="flex flex-col items-center justify-center py-20 text-center"
          >
            <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-6">
              <ShoppingBag size={48} className="text-muted-foreground" />
            </div>
            <h2 className="text-2xl font-semibold text-foreground mb-2">Your cart is empty</h2>
            <p className="text-muted-foreground mb-8 max-w-sm">
              Looks like you haven&apos;t added anything to your cart yet. Start shopping to add items!
            </p>
            <Link
              href="/products"
              className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
            >
              Continue Shopping
            </Link>
          </motion.div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="space-y-4"
              >
                {items.map((item) => (
                  <motion.div
                    key={item.productId}
                    variants={itemVariants}
                    layout
                    className="flex gap-4 p-6 bg-muted/40 border border-border/40 rounded-lg hover:border-border/80 transition-colors"
                  >
                    {/* Product Image */}
                    <Link
                      href={`/products/${item.productId}`}
                      className="flex-shrink-0"
                    >
                      <div className="w-28 h-28 bg-muted rounded-lg overflow-hidden">
                        <Image
                          src={item.image}
                          alt={item.name}
                          width={112}
                          height={112}
                          className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                        />
                      </div>
                    </Link>

                    {/* Product Info */}
                    <div className="flex-1">
                      <Link
                        href={`/products/${item.productId}`}
                        className="text-lg font-semibold text-foreground hover:text-primary transition-colors inline-block mb-2"
                      >
                        {item.name}
                      </Link>
                      <p className="text-sm text-muted-foreground mb-4">
                        ${item.price.toFixed(2)} each
                      </p>

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-3 bg-background rounded-lg p-2 border border-border/40">
                          <button
                            onClick={() =>
                              updateQuantity(item.productId, Math.max(0, item.quantity - 1))
                            }
                            className="p-1 hover:bg-muted rounded transition-colors"
                          >
                            <Minus size={16} />
                          </button>
                          <span className="w-6 text-center font-medium">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                            className="p-1 hover:bg-muted rounded transition-colors"
                          >
                            <Plus size={16} />
                          </button>
                        </div>

                        <button
                          onClick={() => removeItem(item.productId)}
                          className="ml-auto px-4 py-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors flex items-center gap-2"
                        >
                          <X size={16} />
                          Remove
                        </button>
                      </div>
                    </div>

                    {/* Item Total */}
                    <div className="text-right">
                      <p className="text-lg font-semibold text-foreground">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              {/* Continue Shopping Button */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="mt-8"
              >
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
                >
                  ← Continue Shopping
                </Link>
              </motion.div>
            </div>

            {/* Order Summary */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, ...TRANSITION.DEFAULT }}
              className="lg:col-span-1"
            >
              <div className="sticky top-24 bg-muted/30 border border-border/40 rounded-lg p-6 space-y-4">
                <h3 className="text-lg font-semibold text-foreground mb-6">Order Summary</h3>

                {/* Line Items */}
                <div className="space-y-3 pb-4 border-b border-border/40">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="font-medium">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Shipping</span>
                    {shipping === 0 ? (
                      <span className="font-medium text-green-600">FREE</span>
                    ) : (
                      <span className="font-medium">${shipping.toFixed(2)}</span>
                    )}
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Tax</span>
                    <span className="font-medium">${tax.toFixed(2)}</span>
                  </div>
                </div>

                {/* Total */}
                <div className="flex justify-between text-lg font-bold pt-4">
                  <span className="text-foreground">Total</span>
                  <span className="text-primary">${total.toFixed(2)}</span>
                </div>

                {/* Promo Info */}
                {subtotal < 100 && (
                  <div className="mt-4 p-3 bg-blue-50 rounded-lg text-xs text-blue-900">
                    Free shipping on orders over $100. Add ${(100 - subtotal).toFixed(2)} more!
                  </div>
                )}

                {/* Checkout Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => router.push('/checkout')}
                  className="w-full py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors mt-6"
                >
                  Proceed to Checkout
                </motion.button>

                {/* Clear Cart Button */}
                <button
                  onClick={clearCart}
                  className="w-full py-2 text-red-500 hover:bg-red-50 rounded-lg text-sm font-medium transition-colors"
                >
                  Clear Cart
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}
