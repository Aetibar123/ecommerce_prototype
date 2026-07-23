'use client'

import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { ProductCard } from '@/components/ProductCard'
import { ProductFilters } from '@/components/ProductFilters'
import { SectionHeader } from '@/components/SectionHeader'
import { PRODUCTS } from '@/lib/products'
import { PRODUCT, ANIMATION_VARIANTS, TRANSITION } from '@/lib/constants'
import { Grid3X3, List } from 'lucide-react'

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [priceRange, setPriceRange] = useState([0, 5000])
  const [minRating, setMinRating] = useState(0)
  const [sortBy, setSortBy] = useState<'newest' | 'price-low' | 'price-high' | 'rating'>('newest')
  const [viewMode, setViewMode] = useState<'grid' | 'compact'>('grid')
  const [currentPage, setCurrentPage] = useState(1)

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let filtered = PRODUCTS.filter((product) => {
      const matchesCategory = !selectedCategory || product.category === selectedCategory
      const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1]
      const matchesRating = product.rating >= minRating
      return matchesCategory && matchesPrice && matchesRating
    })

    // Sort
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price)
        break
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating)
        break
      default:
        // newest - keep original order
        break
    }

    return filtered
  }, [selectedCategory, priceRange, minRating, sortBy])

  // Pagination
  const itemsPerPage = PRODUCT.ITEMS_PER_PAGE
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage)
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage,
  )

  const gridCols = viewMode === 'grid' ? 'lg:grid-cols-3' : 'lg:grid-cols-4'

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      {/* Page Header */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="py-12 sm:py-16 bg-primary/5 border-b border-border/40"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            align="center"
            title="Our Products"
            description="Browse our complete collection of premium, curated items"
          />
        </div>
      </motion.section>

      {/* Main Content */}
      <div className="flex-1 py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Filters Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={TRANSITION.DEFAULT}
              className="lg:col-span-1"
            >
              <div className="lg:sticky lg:top-24">
                <h3 className="text-lg font-semibold text-foreground mb-4">Filters</h3>
                <ProductFilters
                  onCategoryChange={setSelectedCategory}
                  onPriceChange={(min, max) => {
                    setPriceRange([min, max])
                    setCurrentPage(1)
                  }}
                  onRatingChange={(rating) => {
                    setMinRating(rating)
                    setCurrentPage(1)
                  }}
                  isMobile={true}
                />
              </div>
            </motion.div>

            {/* Products */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={TRANSITION.DEFAULT}
              className="lg:col-span-3"
            >
              {/* Controls */}
              <div className="flex items-center justify-between mb-8 pb-6 border-b border-border/40">
                <div className="flex items-center gap-4">
                  <span className="text-sm text-muted-foreground">
                    Showing {paginatedProducts.length} of {filteredProducts.length} products
                  </span>
                  <select
                    value={sortBy}
                    onChange={(e) => {
                      setSortBy(e.target.value as any)
                      setCurrentPage(1)
                    }}
                    className="px-3 py-2 bg-muted border border-border rounded-lg text-sm focus:outline-none focus:border-primary transition-colors"
                  >
                    <option value="newest">Newest</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                  </select>
                </div>

                <div className="flex items-center gap-2">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded-lg transition-colors ${
                      viewMode === 'grid'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <Grid3X3 size={20} />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setViewMode('compact')}
                    className={`p-2 rounded-lg transition-colors ${
                      viewMode === 'compact'
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    <List size={20} />
                  </motion.button>
                </div>
              </div>

              {/* Products Grid */}
              {paginatedProducts.length > 0 ? (
                <>
                  <motion.div
                    variants={ANIMATION_VARIANTS.staggerContainer}
                    initial="initial"
                    animate="animate"
                    className={`grid grid-cols-1 sm:grid-cols-2 ${gridCols} gap-6 mb-12`}
                  >
                    {paginatedProducts.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        variant={viewMode === 'grid' ? 'default' : 'compact'}
                      />
                    ))}
                  </motion.div>

                  {/* Pagination */}
                  {totalPages > 1 && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center justify-center gap-2 pt-6"
                    >
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                        disabled={currentPage === 1}
                        className="px-4 py-2 rounded-lg border border-border hover:border-primary disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        Previous
                      </motion.button>

                      {[...Array(totalPages)].map((_, idx) => {
                        const page = idx + 1
                        return (
                          <motion.button
                            key={page}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setCurrentPage(page)}
                            className={`w-10 h-10 rounded-lg font-semibold transition-colors ${
                              page === currentPage
                                ? 'bg-primary text-primary-foreground'
                                : 'border border-border hover:border-primary'
                            }`}
                          >
                            {page}
                          </motion.button>
                        )
                      })}

                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                        disabled={currentPage === totalPages}
                        className="px-4 py-2 rounded-lg border border-border hover:border-primary disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                      >
                        Next
                      </motion.button>
                    </motion.div>
                  )}
                </>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center py-16"
                >
                  <p className="text-lg text-muted-foreground mb-4">No products found</p>
                  <p className="text-sm text-muted-foreground">Try adjusting your filters</p>
                </motion.div>
              )}
            </motion.div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
