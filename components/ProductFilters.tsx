'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { CATEGORIES } from '@/lib/products'
import { TRANSITION } from '@/lib/constants'

interface ProductFiltersProps {
  onCategoryChange?: (category: string | null) => void
  onPriceChange?: (min: number, max: number) => void
  onRatingChange?: (minRating: number) => void
  isMobile?: boolean
}

export function ProductFilters({
  onCategoryChange,
  onPriceChange,
  onRatingChange,
  isMobile = false,
}: ProductFiltersProps) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [priceRange, setPriceRange] = useState([0, 5000])
  const [minRating, setMinRating] = useState(0)
  const [expandedSections, setExpandedSections] = useState(
    isMobile
      ? { category: false, price: false, rating: false }
      : { category: true, price: true, rating: true },
  )

  const toggleSection = (section: 'category' | 'price' | 'rating') => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }))
  }

  const handleCategoryChange = (category: string) => {
    const newCategory = selectedCategory === category ? null : category
    setSelectedCategory(newCategory)
    onCategoryChange?.(newCategory)
  }

  const handlePriceChange = (type: 'min' | 'max', value: number) => {
    const newRange =
      type === 'min'
        ? [Math.min(value, priceRange[1]), priceRange[1]]
        : [priceRange[0], Math.max(value, priceRange[0])]
    setPriceRange(newRange)
    onPriceChange?.(newRange[0], newRange[1])
  }

  const handleRatingChange = (rating: number) => {
    const newRating = minRating === rating ? 0 : rating
    setMinRating(newRating)
    onRatingChange?.(newRating)
  }

  const FilterSection = ({
    title,
    section,
    children,
  }: {
    title: string
    section: 'category' | 'price' | 'rating'
    children: React.ReactNode
  }) => (
    <div className="border-b border-border/40 last:border-b-0 py-5 first:pt-0">
      <button
        onClick={() => toggleSection(section)}
        className={`w-full flex items-center justify-between py-2 text-sm font-semibold text-foreground hover:text-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary/40 rounded px-2 ${
          !isMobile && 'cursor-default pointer-events-none'
        }`}
        aria-expanded={expandedSections[section]}
      >
        {title}
        {isMobile && (
          <ChevronDown
            size={18}
            className={`transition-transform ${expandedSections[section] ? 'rotate-180' : ''}`}
          />
        )}
      </button>

      <AnimatePresence>
        {(expandedSections[section] || !isMobile) && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={TRANSITION.FAST}
            className="overflow-hidden"
          >
            <div className="pt-3 space-y-2">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={TRANSITION.DEFAULT}
      className="w-full"
    >
      {/* Category Filter */}
      <FilterSection title="Category" section="category">
        <div className="space-y-2">
          {CATEGORIES.map((category) => (
            <motion.label
              key={category}
              whileHover={{ x: 4 }}
              className="flex items-center gap-2 cursor-pointer group"
            >
              <input
                type="checkbox"
                checked={selectedCategory === category}
                onChange={() => handleCategoryChange(category)}
                className="w-4 h-4 accent-primary rounded"
              />
              <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                {category}
              </span>
            </motion.label>
          ))}
        </div>
      </FilterSection>

      {/* Price Filter */}
      <FilterSection title="Price" section="price">
        <div className="space-y-4">
          <div>
            <label className="text-xs text-muted-foreground block mb-2">Min Price</label>
            <input
              type="range"
              min="0"
              max="5000"
              step="50"
              value={priceRange[0]}
              onChange={(e) => handlePriceChange('min', Number(e.target.value))}
              className="w-full accent-primary"
            />
            <div className="text-xs text-foreground mt-1">${priceRange[0]}</div>
          </div>
          <div>
            <label className="text-xs text-muted-foreground block mb-2">Max Price</label>
            <input
              type="range"
              min="0"
              max="5000"
              step="50"
              value={priceRange[1]}
              onChange={(e) => handlePriceChange('max', Number(e.target.value))}
              className="w-full accent-primary"
            />
            <div className="text-xs text-foreground mt-1">${priceRange[1]}</div>
          </div>
        </div>
      </FilterSection>

      {/* Rating Filter */}
      <FilterSection title="Rating" section="rating">
        <div className="space-y-2">
          {[4, 3, 2, 1].map((rating) => (
            <motion.label
              key={rating}
              whileHover={{ x: 4 }}
              className="flex items-center gap-2 cursor-pointer group"
            >
              <input
                type="radio"
                name="rating"
                checked={minRating === rating}
                onChange={() => handleRatingChange(rating)}
                className="w-4 h-4 accent-primary"
              />
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className={`w-3 h-3 ${i < rating ? 'bg-amber-400' : 'bg-muted'} rounded-full`} />
                ))}
                <span className="text-xs text-muted-foreground group-hover:text-foreground transition-colors ml-1">
                  {rating}+ stars
                </span>
              </div>
            </motion.label>
          ))}
        </div>
      </FilterSection>

      {/* Clear Filters Button */}
      {(selectedCategory || priceRange[0] > 0 || priceRange[1] < 5000 || minRating > 0) && (
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => {
            setSelectedCategory(null)
            setPriceRange([0, 5000])
            setMinRating(0)
            onCategoryChange?.(null)
            onPriceChange?.(0, 5000)
            onRatingChange?.(0)
          }}
          className="w-full mt-4 py-2 px-3 bg-muted text-foreground rounded-lg text-sm font-medium hover:bg-muted/80 transition-colors"
        >
          Clear Filters
        </motion.button>
      )}
    </motion.div>
  )
}
