import { Star } from 'lucide-react'

interface RatingProps {
  rating: number
  reviewCount?: number
  size?: 'sm' | 'md' | 'lg'
  showReviewCount?: boolean
}

const sizeMap = {
  sm: { star: 14, text: 'text-xs' },
  md: { star: 16, text: 'text-sm' },
  lg: { star: 20, text: 'text-base' },
}

export function Rating({
  rating,
  reviewCount,
  size = 'md',
  showReviewCount = false,
}: RatingProps) {
  const { star, text } = sizeMap[size]
  const fullStars = Math.floor(rating)
  const hasHalfStar = rating % 1 >= 0.5

  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-0.5">
        {[...Array(5)].map((_, i) => {
          const isFilled = i < fullStars
          const isHalf = i === fullStars && hasHalfStar

          return (
            <div key={i} className="relative">
              <Star
                size={star}
                className="text-muted-foreground/30"
                fill="currentColor"
              />
              <div
                className={`absolute top-0 left-0 overflow-hidden ${isHalf ? 'w-1/2' : isFilled ? 'w-full' : 'w-0'}`}
              >
                <Star
                  size={star}
                  className="text-amber-400"
                  fill="currentColor"
                />
              </div>
            </div>
          )
        })}
      </div>
      <span className={`${text} font-medium text-foreground`}>{rating.toFixed(1)}</span>
      {showReviewCount && reviewCount !== undefined && (
        <span className={`${text} text-muted-foreground`}>({reviewCount})</span>
      )}
    </div>
  )
}
