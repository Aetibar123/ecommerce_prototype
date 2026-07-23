'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { TRANSITION } from '@/lib/constants'

interface CategoryCardProps {
  title: string
  slug: string
  image: string
  count?: number
  featured?: boolean
}

export function CategoryCard({ title, slug, image, count, featured = false }: CategoryCardProps) {
  if (featured) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={TRANSITION.DEFAULT}
        whileHover={{ y: -8 }}
        className="relative aspect-square overflow-hidden rounded-xl lg:rounded-2xl cursor-pointer group"
      >
        <Link href={`/products?category=${slug}`}>
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-700"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/60 group-hover:from-black/20" />

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileHover={{ opacity: 1, y: 0 }}
            className="absolute inset-0 flex items-end justify-between p-6"
          >
            <div>
              <h3 className="text-2xl lg:text-3xl font-bold text-white mb-1">{title}</h3>
              {count && <p className="text-white/80 text-sm">{count} items</p>}
            </div>
            <motion.div
              initial={{ x: 0 }}
              whileHover={{ x: 4 }}
              className="flex items-center justify-center w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm group-hover:bg-white/30 transition-colors"
            >
              <ArrowRight size={20} className="text-white" />
            </motion.div>
          </motion.div>
        </Link>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={TRANSITION.DEFAULT}
      whileHover={{ y: -4 }}
      className="cursor-pointer group"
    >
      <Link href={`/products?category=${slug}`}>
        <div className="relative aspect-square overflow-hidden rounded-lg bg-muted mb-3">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
        </div>

        <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">{title}</h3>
        {count && <p className="text-sm text-muted-foreground">{count} items</p>}
      </Link>
    </motion.div>
  )
}
