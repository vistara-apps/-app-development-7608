import React from 'react'
import { Heart, Star, TrendingUp, TrendingDown, Minus } from 'lucide-react'

const SnackCard = ({ snack, variant = 'primary', isFavorite, onToggleFavorite, comparedTo }) => {
  const getComparisonIcon = (current, original, better = 'lower') => {
    if (!comparedTo) return null
    
    const currentVal = current
    const originalVal = original
    
    if (better === 'lower') {
      if (currentVal < originalVal) return <TrendingDown className="w-4 h-4 text-green-500" />
      if (currentVal > originalVal) return <TrendingUp className="w-4 h-4 text-red-500" />
    } else {
      if (currentVal > originalVal) return <TrendingUp className="w-4 h-4 text-green-500" />
      if (currentVal < originalVal) return <TrendingDown className="w-4 h-4 text-red-500" />
    }
    
    return <Minus className="w-4 h-4 text-gray-400" />
  }

  const getHealthScore = (nutritionalInfo) => {
    const { sugar, fiber, sodium, protein } = nutritionalInfo
    let score = 100
    
    // Penalties
    if (sugar > 15) score -= (sugar - 15) * 2
    if (sodium > 300) score -= (sodium - 300) / 10
    
    // Bonuses
    if (fiber > 3) score += (fiber - 3) * 5
    if (protein > 5) score += (protein - 5) * 2
    
    return Math.max(0, Math.min(100, Math.round(score)))
  }

  const healthScore = getHealthScore(snack.nutritionalInfo)
  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-500'
    if (score >= 60) return 'text-yellow-500'
    return 'text-red-500'
  }

  return (
    <div className={`bg-surface rounded-lg shadow-card overflow-hidden ${
      variant === 'primary' ? 'border-2 border-accent' : 'hover:shadow-lg transition-shadow'
    }`}>
      <div className="aspect-square bg-gray-100 relative">
        <img
          src={snack.imageURL}
          alt={snack.name}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.src = `data:image/svg+xml;base64,${btoa(`
              <svg width="300" height="300" xmlns="http://www.w3.org/2000/svg">
                <rect width="100%" height="100%" fill="#f3f4f6"/>
                <text x="50%" y="50%" text-anchor="middle" dy=".3em" fill="#9ca3af" font-family="Arial, sans-serif" font-size="16">
                  ${snack.name}
                </text>
              </svg>
            `)}`
          }}
        />
        <button
          onClick={onToggleFavorite}
          className="absolute top-2 right-2 p-2 bg-white bg-opacity-90 rounded-full hover:bg-opacity-100 transition-all"
        >
          <Heart
            className={`w-4 h-4 ${
              isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-400'
            }`}
          />
        </button>
        {variant === 'primary' && (
          <div className="absolute top-2 left-2 bg-accent text-white px-2 py-1 rounded text-sm font-medium">
            Scanned
          </div>
        )}
      </div>
      
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h4 className="font-medium text-textPrimary line-clamp-2">{snack.name}</h4>
            <p className="text-sm text-textSecondary">{snack.brand}</p>
          </div>
          <div className="flex items-center space-x-1 ml-2">
            <Star className={`w-4 h-4 ${getScoreColor(healthScore)}`} />
            <span className={`text-sm font-medium ${getScoreColor(healthScore)}`}>
              {healthScore}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-textSecondary">Sugar</span>
            <div className="flex items-center space-x-1">
              <span className="font-medium">{snack.nutritionalInfo.sugar}g</span>
              {getComparisonIcon(
                snack.nutritionalInfo.sugar,
                comparedTo?.nutritionalInfo.sugar,
                'lower'
              )}
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-textSecondary">Fiber</span>
            <div className="flex items-center space-x-1">
              <span className="font-medium">{snack.nutritionalInfo.fiber}g</span>
              {getComparisonIcon(
                snack.nutritionalInfo.fiber,
                comparedTo?.nutritionalInfo.fiber,
                'higher'
              )}
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-textSecondary">Sodium</span>
            <div className="flex items-center space-x-1">
              <span className="font-medium">{snack.nutritionalInfo.sodium}mg</span>
              {getComparisonIcon(
                snack.nutritionalInfo.sodium,
                comparedTo?.nutritionalInfo.sodium,
                'lower'
              )}
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-textSecondary">Protein</span>
            <div className="flex items-center space-x-1">
              <span className="font-medium">{snack.nutritionalInfo.protein}g</span>
              {getComparisonIcon(
                snack.nutritionalInfo.protein,
                comparedTo?.nutritionalInfo.protein,
                'higher'
              )}
            </div>
          </div>
        </div>

        {snack.tags && snack.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-3">
            {snack.tags.slice(0, 3).map(tag => (
              <span
                key={tag}
                className="px-2 py-1 bg-primary bg-opacity-10 text-primary text-xs rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default SnackCard