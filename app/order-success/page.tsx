'use client'

import { useEffect, useState } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { TRANSITION } from '@/lib/constants'
import { Check, Truck, ArrowRight } from 'lucide-react'

interface Order {
  orderId: string
  date: string
  items: any[]
  subtotal: number
  shipping: number
  tax: number
  total: number
  customerName: string
  customerEmail: string
  deliveryMethod: string
  estimatedDelivery: string
}

export default function OrderSuccessPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [order, setOrder] = useState<Order | null>(null)
  const [loading, setLoading] = useState(true)

  const orderId = searchParams.get('orderId')

  useEffect(() => {
    if (!orderId) {
      router.push('/products')
      return
    }

    // Retrieve order from localStorage
    const orders = JSON.parse(localStorage.getItem('orders') || '[]')
    const foundOrder = orders.find((o: Order) => o.orderId === orderId)

    if (foundOrder) {
      setOrder(foundOrder)
    } else {
      router.push('/products')
    }
    setLoading(false)
  }, [orderId, router])

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
      </div>
    )
  }

  if (!order) {
    return null
  }

  const deliveryDate = new Date(order.estimatedDelivery)
  const formattedDeliveryDate = deliveryDate.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  })

  const successVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: TRANSITION.DEFAULT,
    },
  }

  const checkmarkVariants = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        delay: 0.3,
        type: 'spring',
        stiffness: 100,
        damping: 15,
      },
    },
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.6,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: TRANSITION.FAST,
    },
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 max-w-3xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 flex flex-col">
        {/* Success Animation */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={successVariants}
          className="text-center mb-12"
        >
          <div className="flex justify-center mb-8">
            <motion.div
              variants={checkmarkVariants}
              className="relative w-24 h-24"
            >
              {/* Outer circle background */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-green-400 to-green-600 rounded-full"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.1, duration: 0.5 }}
              />

              {/* Checkmark */}
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3, type: 'spring', stiffness: 100 }}
              >
                <Check size={48} className="text-white" strokeWidth={3} />
              </motion.div>
            </motion.div>
          </div>

          <motion.h1
            variants={itemVariants}
            className="text-4xl md:text-5xl font-bold text-foreground mb-3"
          >
            Order Confirmed!
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-xl text-muted-foreground mb-8"
          >
            Thank you for your purchase. Your order has been successfully placed.
          </motion.p>
        </motion.div>

        {/* Order Details Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, ...TRANSITION.DEFAULT }}
          className="bg-muted/30 border border-border/40 rounded-lg p-8 mb-8"
        >
          <div className="grid md:grid-cols-2 gap-8">
            {/* Left Column */}
            <motion.div variants={containerVariants} initial="hidden" animate="visible">
              <motion.div variants={itemVariants} className="mb-8">
                <p className="text-sm text-muted-foreground mb-1">Order ID</p>
                <p className="text-lg font-mono font-bold text-foreground">{order.orderId}</p>
              </motion.div>

              <motion.div variants={itemVariants} className="mb-8">
                <p className="text-sm text-muted-foreground mb-1">Order Date</p>
                <p className="text-lg font-semibold text-foreground">
                  {new Date(order.date).toLocaleDateString('en-US', {
                    weekday: 'short',
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
              </motion.div>

              <motion.div variants={itemVariants}>
                <p className="text-sm text-muted-foreground mb-1">Customer Name</p>
                <p className="text-lg font-semibold text-foreground">{order.customerName}</p>
              </motion.div>
            </motion.div>

            {/* Right Column */}
            <motion.div variants={containerVariants} initial="hidden" animate="visible">
              <motion.div variants={itemVariants} className="mb-8">
                <p className="text-sm text-muted-foreground mb-1">Estimated Delivery</p>
                <div className="flex items-center gap-2">
                  <Truck size={18} className="text-primary" />
                  <p className="text-lg font-semibold text-foreground">{formattedDeliveryDate}</p>
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="mb-8">
                <p className="text-sm text-muted-foreground mb-1">Delivery Method</p>
                <p className="text-lg font-semibold text-foreground capitalize">
                  {order.deliveryMethod} Delivery
                </p>
              </motion.div>

              <motion.div variants={itemVariants}>
                <p className="text-sm text-muted-foreground mb-1">Order Total</p>
                <p className="text-2xl font-bold text-primary">${order.total.toFixed(2)}</p>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>

        {/* Order Items */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, ...TRANSITION.DEFAULT }}
          className="bg-muted/30 border border-border/40 rounded-lg p-8 mb-8"
        >
          <h2 className="text-xl font-semibold text-foreground mb-6">Order Items</h2>

          <div className="space-y-4">
            {order.items.map((item, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.6 + idx * 0.1 }}
                className="flex justify-between items-center pb-4 border-b border-border/40 last:border-0"
              >
                <div className="flex-1">
                  <p className="font-medium text-foreground">{item.name}</p>
                  <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                </div>
                <p className="font-semibold text-foreground">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="mt-6 pt-6 border-t border-border/40 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-medium">${order.subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Shipping</span>
              {order.shipping === 0 ? (
                <span className="font-medium text-green-600">FREE</span>
              ) : (
                <span className="font-medium">${order.shipping.toFixed(2)}</span>
              )}
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Tax</span>
              <span className="font-medium">${order.tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-lg font-bold pt-4 border-t border-border/40">
              <span className="text-foreground">Total</span>
              <span className="text-primary">${order.total.toFixed(2)}</span>
            </div>
          </div>
        </motion.div>

        {/* Confirmation Email */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, ...TRANSITION.DEFAULT }}
          className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8"
        >
          <p className="text-sm text-blue-900">
            A confirmation email has been sent to{' '}
            <span className="font-semibold">{order.customerEmail}</span>. Please check your inbox
            for order details and tracking information.
          </p>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, ...TRANSITION.DEFAULT }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Link
            href="/products"
            className="flex-1 py-3 px-6 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
          >
            Continue Shopping
            <ArrowRight size={18} />
          </Link>

          <button className="flex-1 py-3 px-6 border border-border/40 text-foreground rounded-lg font-semibold hover:bg-muted transition-colors">
            View Orders
          </button>
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, ...TRANSITION.DEFAULT }}
          className="mt-12 pt-8 border-t border-border/40 text-center text-sm text-muted-foreground"
        >
          <p className="mb-2">Need help with your order?</p>
          <Link href="#" className="text-primary hover:underline">
            Contact our customer support team
          </Link>
        </motion.div>
      </main>

      <Footer />
    </div>
  )
}
