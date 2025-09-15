import React from 'react'
import { Heart, Star, TrendingUp, TrendingDown } from 'lucide-react'
import RatingStars from './RatingStars'

const SnackCard = ({ snack, variant = 'primary' }) => {
  const isPrimary = variant === 'primary'
  
  const getHealthScore = (nutrition) => {
    // Simple health scoring algorithm
    let score = 5
    if (nutrition.sugar > 15) score -= 2
    if (nutrition.sugar > 25) score -= 1
    if (nutrition.fiber < 2) score -= 1
    if (nutrition.protein > 5) score += 1
    if (nutrition.calories < 150) score += 1
    return Math.max(1, Math.min(5, score))
  }

  const healthScore = getHealthScore(snack.nutritionalInfo)

  return (
    <div className={`bg-surface rounded-lg shadow-card p-4 mb-4 ${
      isPrimary ? 'border-l-4 border-l-accent' : 'border-l-4 border-l-primary'
    }`}>
      <div className="flex items-start gap-4">
        {/* Product Image */}
        <div className="w-20 h-20 bg-gray-100 rounded-md flex items-center justify-center text-gray-400 flex-shrink-0">
          <img
            src={snack.imageURL || '/api/placeholder/80/80'}
            alt={snack.name}
            className="w-full h-full object-cover rounded-md"
            onError={(e) => {
              e.target.style.display = 'none'
              e.target.nextSibling.style.display = 'flex'
            }}
          />
          <div className="w-full h-full bg-gray-100 rounded-md flex items-center justify-center text-gray-400 text-xs text-center" style={{display: 'none'}}>
            {snack.name.split(' ').slice(0, 2).join(' ')}
          </div>
        </div>

        {/* Product Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between mb-2">
            <div>
              <h4 className="font-bold text-textPrimary text-base leading-tight">{snack.name}</h4>
              <p className="text-sm text-textSecondary">{snack.brand}</p>
            </div>
            <button className="p-1 text-gray-400 hover:text-red-500 transition-colors">
              <Heart size={18} />
            </button>
          </div>

          {/* Health Score & Rating */}
          <div className="flex items-center gap-4 mb-3">
            <div className="flex items-center">
              <span className="text-sm font-medium text-textSecondary mr-1">Health:</span>
              <RatingStars rating={healthScore} size={16} />
            </div>
            {snack.rating && (
              <div className="flex items-center">
                <Star size={14} className="text-yellow-400 mr-1" fill="currentColor" />
                <span className="text-sm text-textSecondary">{snack.rating}</span>
              </div>
            )}
          </div>

          {/* Nutrition Highlights */}
          <div className="grid grid-cols-4 gap-2 text-xs">
            <div className="text-center">
              <div className="font-medium text-textPrimary">{snack.nutritionalInfo.calories}</div>
              <div className="text-textSecondary">cal</div>
            </div>
            <div className="text-center">
              <div className={`font-medium ${snack.nutritionalInfo.sugar <= 10 ? 'text-primary' : 'text-red-500'}`}>
                {snack.nutritionalInfo.sugar}g
              </div>
              <div className="text-textSecondary">sugar</div>
            </div>
            <div className="text-center">
              <div className={`font-medium ${snack.nutritionalInfo.fiber >= 3 ? 'text-primary' : 'text-textSecondary'}`}>
                {snack.nutritionalInfo.fiber}g
              </div>
              <div className="text-textSecondary">fiber</div>
            </div>
            <div className="text-center">
              <div className="font-medium text-textPrimary">{snack.nutritionalInfo.protein}g</div>
              <div className="text-textSecondary">protein</div>
            </div>
          </div>

          {/* Categories */}
          {snack.categories && snack.categories.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-3">
              {snack.categories.slice(0, 3).map((category) => (
                <span
                  key={category}
                  className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-sm font-medium"
                >
                  {category}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default SnackCard