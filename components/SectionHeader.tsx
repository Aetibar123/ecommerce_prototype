import { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { DESIGN, ANIMATION_VARIANTS, TRANSITION } from '@/lib/constants'

interface SectionHeaderProps {
  title: string
  subtitle?: string
  description?: string
  align?: 'left' | 'center'
  children?: ReactNode
}

export function SectionHeader({
  title,
  subtitle,
  description,
  align = 'center',
  children,
}: SectionHeaderProps) {
  const alignClass = align === 'center' ? 'text-center' : 'text-left'

  return (
    <motion.div
      initial={ANIMATION_VARIANTS.slideInUp.initial}
      whileInView={ANIMATION_VARIANTS.slideInUp.animate}
      viewport={{ once: true }}
      transition={TRANSITION.SMOOTH}
      className={`mb-12 ${alignClass}`}
    >
      {subtitle && (
        <motion.span
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="inline-block text-sm font-semibold text-primary uppercase tracking-widest mb-3"
        >
          {subtitle}
        </motion.span>
      )}

      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-3"
      >
        {title}
      </motion.h2>

      {description && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-lg text-muted-foreground max-w-2xl mx-auto"
        >
          {description}
        </motion.p>
      )}

      {children}
    </motion.div>
  )
}
