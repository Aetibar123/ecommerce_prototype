'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ProductVariant } from '@/lib/products'
import { TRANSITION } from '@/lib/constants'

interface VariantSelectorProps {
  variants: ProductVariant[]
  onSelect: (variant: ProductVariant) => void
  selectedVariant?: ProductVariant
}

export function VariantSelector({
  variants,
  onSelect,
  selectedVariant,
}: VariantSelectorProps) {
  const groupedVariants = variants.reduce(
    (acc, variant) => {
      if (variant.color) {
        if (!acc.colors) acc.colors = []
        if (!acc.colors.find((v) => v.color === variant.color)) {
          acc.colors.push(variant)
        }
      } else if (variant.size) {
        if (!acc.sizes) acc.sizes = []
        if (!acc.sizes.find((v) => v.size === variant.size)) {
          acc.sizes.push(variant)
        }
      }
      return acc
    },
    {} as {
      colors?: ProductVariant[]
      sizes?: ProductVariant[]
    },
  )

  const colorMap: Record<string, string> = {
    'Silver': '#c0c0c0',
    'Gold': '#FFD700',
    'Black': '#1a1a1a',
    'White': '#ffffff',
    'Gray': '#808080',
    'Rose': '#f64a8a',
    'Navy': '#001f3f',
    'Charcoal': '#36454f',
    'Cream': '#fffdd0',
    'Beige': '#f5f5dc',
    'Brown': '#8b4513',
    'Cognac': '#b35806',
    'Yellow Gold': '#ffd700',
    'White Gold': '#f0f0f0',
  }

  return (
    <div className="space-y-6">
      {/* Colors */}
      {groupedVariants.colors && groupedVariants.colors.length > 0 && (
        <div>
          <label className="text-sm font-semibold text-foreground block mb-3">
            Color: {selectedVariant?.color || groupedVariants.colors[0]?.color}
          </label>
          <div className="flex gap-3 flex-wrap">
            {groupedVariants.colors.map((variant) => {
              const isSelected =
                selectedVariant?.id === variant.id ||
                (!selectedVariant && variant === groupedVariants.colors![0])
              const bgColor = colorMap[variant.color || ''] || '#e5e7eb'

              return (
                <motion.button
                  key={variant.id}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => onSelect(variant)}
                  className={`relative w-12 h-12 rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary ${
                    isSelected ? 'ring-2 ring-offset-2 ring-primary' : 'hover:ring-2 hover:ring-offset-1 hover:ring-border'
                  }`}
                  style={{
                    backgroundColor: bgColor,
                    border: variant.color === 'White' ? '1px solid #e5e7eb' : 'none',
                  }}
                  aria-label={`Select ${variant.color} color`}
                  aria-pressed={isSelected}
                >
                  {isSelected && (
                    <motion.div
                      layoutId="selected-color"
                      className="absolute inset-0 rounded-lg border-2 border-primary"
                      transition={TRANSITION.FAST}
                    />
                  )}
                </motion.button>
              )
            })}
          </div>
        </div>
      )}

      {/* Sizes */}
      {groupedVariants.sizes && groupedVariants.sizes.length > 0 && (
        <div>
          <label className="text-sm font-semibold text-foreground block mb-3">
            Size: {selectedVariant?.size || groupedVariants.sizes[0]?.size}
          </label>
          <div className="flex gap-2 flex-wrap">
            {groupedVariants.sizes.map((variant) => {
              const isSelected =
                selectedVariant?.id === variant.id ||
                (!selectedVariant && variant === groupedVariants.sizes![0])

              return (
                <motion.button
                  key={variant.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => onSelect(variant)}
                  className={`px-4 py-2.5 rounded-lg font-semibold text-sm transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary ${
                    isSelected
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-foreground hover:bg-muted/80'
                  }`}
                  aria-label={`Select ${variant.size} size`}
                  aria-pressed={isSelected}
                >
                  {variant.size}
                </motion.button>
              )
            })}
          </div>
        </div>
      )}

      {/* Variants without color/size */}
      {variants.length > 0 &&
        !groupedVariants.colors &&
        !groupedVariants.sizes &&
        variants[0].name && (
          <div>
            <label className="text-sm font-semibold text-foreground block mb-3">
              Options
            </label>
            <div className="flex gap-2 flex-wrap">
              {variants.map((variant) => {
                const isSelected =
                  selectedVariant?.id === variant.id ||
                  (!selectedVariant && variant === variants[0])

                return (
                  <motion.button
                    key={variant.id}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => onSelect(variant)}
                    className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                      isSelected
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-foreground hover:bg-muted/80'
                    }`}
                  >
                    {variant.name}
                  </motion.button>
                )
              })}
            </div>
          </div>
        )}
    </div>
  )
}
