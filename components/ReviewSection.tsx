'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ThumbsUp } from 'lucide-react'
import { ProductReview } from '@/lib/products'
import { Rating } from './Rating'
import { TRANSITION } from '@/lib/constants'

interface ReviewSectionProps {
  reviews: ProductReview[]
  averageRating: number
  totalReviews: number
}

export function ReviewSection({ reviews, averageRating, totalReviews }: ReviewSectionProps) {
  const [sortBy, setSortBy] = useState<'helpful' | 'recent'>('helpful')

  const sortedReviews = [...reviews].sort((a, b) => {
    if (sortBy === 'helpful') {
      return b.helpful - a.helpful
    }
    return new Date(b.date).getTime() - new Date(a.date).getTime()
  })

  const ratingDistribution = [5, 4, 3, 2, 1].map((rating) => {
    const count = reviews.filter((r) => r.rating === rating).length
    return { rating, count, percentage: (count / reviews.length) * 100 }
  })

  return (
    <div className="w-full space-y-8">
      {/* Rating Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
        {/* Average Rating */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center justify-center p-6 bg-muted rounded-lg"
        >
          <div className="text-4xl font-bold text-foreground mb-2">{averageRating.toFixed(1)}</div>
          <Rating rating={averageRating} size="md" />
          <div className="text-sm text-muted-foreground mt-2">{totalReviews} reviews</div>
        </motion.div>

        {/* Rating Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="sm:col-span-2 space-y-3"
        >
          {ratingDistribution.map((dist, idx) => (
            <div key={dist.rating} className="flex items-center gap-2">
              <span className="text-xs font-medium w-8">{dist.rating}★</span>
              <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${dist.percentage}%` }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05, duration: 0.5 }}
                  className="h-full bg-amber-400"
                />
              </div>
              <span className="text-xs text-muted-foreground w-8 text-right">{dist.count}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Sort Options */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">Customer Reviews</h3>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as 'helpful' | 'recent')}
          className="px-3 py-2 bg-muted border border-border rounded-lg text-sm focus:outline-none focus:border-primary transition-colors"
        >
          <option value="helpful">Most Helpful</option>
          <option value="recent">Most Recent</option>
        </select>
      </div>

      {/* Reviews List */}
      <div className="space-y-4">
        {sortedReviews.map((review, idx) => (
          <motion.div
            key={review.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="p-4 border border-border/40 rounded-lg hover:border-border/80 transition-colors"
          >
            <div className="flex items-start justify-between mb-2">
              <div>
                <Rating rating={review.rating} size="sm" />
                <h4 className="font-semibold text-foreground mt-1">{review.title}</h4>
              </div>
              <span className="text-xs text-muted-foreground">{review.date}</span>
            </div>

            <p className="text-sm text-muted-foreground mb-3">{review.comment}</p>

            <p className="text-xs text-muted-foreground mb-2">By {review.author}</p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-1 px-3 py-1 text-xs text-muted-foreground hover:text-foreground hover:bg-muted rounded transition-colors"
            >
              <ThumbsUp size={14} />
              Helpful ({review.helpful})
            </motion.button>
          </motion.div>
        ))}
      </div>

      {/* Write Review Button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full py-3 px-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
      >
        Write a Review
      </motion.button>
    </div>
  )
}
