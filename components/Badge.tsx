import { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { DESIGN, ANIMATION_VARIANTS, TRANSITION } from '@/lib/constants'

interface BadgeProps {
  children: ReactNode
  variant?: 'default' | 'sale' | 'new' | 'popular' | 'rare' | 'best-seller' | 'handcrafted' | 'deal'
  className?: string
}

const variantStyles = {
  default: 'bg-primary text-primary-foreground',
  sale: 'bg-red-500 text-white',
  new: 'bg-blue-500 text-white',
  popular: 'bg-purple-500 text-white',
  rare: 'bg-amber-500 text-white',
  'best-seller': 'bg-emerald-500 text-white',
  handcrafted: 'bg-orange-500 text-white',
  deal: 'bg-pink-500 text-white',
} as const

export function Badge({ children, variant = 'default', className = '' }: BadgeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={TRANSITION.FAST}
      className={`
        inline-block px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm
        ${variantStyles[variant]}
        ${className}
      `}
    >
      {children}
    </motion.div>
  )
}
