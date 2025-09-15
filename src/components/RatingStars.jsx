import React from 'react'
import { Star } from 'lucide-react'

const RatingStars = ({ rating, size = 16, variant = 'display' }) => {
  const isInteractive = variant === 'interactive'
  
  return (
    <div className="flex items-center">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={size}
          className={`${
            star <= rating
              ? 'text-yellow-400 fill-current'
              : 'text-gray-300'
          } ${isInteractive ? 'cursor-pointer hover:text-yellow-300' : ''}`}
        />
      ))}
    </div>
  )
}

export default RatingStars