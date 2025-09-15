import React, { useState, useEffect } from 'react'
import { X, Sliders } from 'lucide-react'

const FilterModal = ({ alternatives, originalAlternatives, userPreferences, onApplyFilters, onClose }) => {
  const [filters, setFilters] = useState({
    maxSugar: userPreferences.maxSugar,
    minFiber: userPreferences.minFiber,
    maxSodium: userPreferences.maxSodium,
    dietary: userPreferences.dietary,
    priceRange: [0, 10]
  })

  const dietaryOptions = ['Vegan', 'Gluten-Free', 'Organic', 'Non-GMO', 'Keto', 'Paleo']

  const applyFilters = () => {
    const filtered = originalAlternatives.filter(snack => {
      const { sugar, fiber, sodium } = snack.nutritionalInfo
      
      // Nutritional filters
      if (sugar > filters.maxSugar) return false
      if (fiber < filters.minFiber) return false
      if (sodium > filters.maxSodium) return false
      
      // Dietary filters
      if (filters.dietary.length > 0) {
        const hasRequiredTags = filters.dietary.some(diet => 
          snack.tags && snack.tags.includes(diet)
        )
        if (!hasRequiredTags) return false
      }
      
      return true
    })
    
    onApplyFilters(filtered)
  }

  const handleDietaryToggle = (diet) => {
    setFilters(prev => ({
      ...prev,
      dietary: prev.dietary.includes(diet)
        ? prev.dietary.filter(d => d !== diet)
        : [...prev.dietary, diet]
    }))
  }

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen p-4">
        <div className="fixed inset-0 bg-black bg-opacity-50" onClick={onClose}></div>
        
        <div className="relative bg-surface rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div className="flex items-center space-x-2">
              <Sliders className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-bold text-textPrimary">Filter Results</h3>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-textSecondary" />
            </button>
          </div>
          
          <div className="p-6 space-y-6">
            <div>
              <label className="block text-sm font-medium text-textPrimary mb-3">
                Maximum Sugar (g)
              </label>
              <input
                type="range"
                min="0"
                max="30"
                value={filters.maxSugar}
                onChange={(e) => setFilters(prev => ({ ...prev, maxSugar: parseInt(e.target.value) }))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-sm text-textSecondary mt-1">
                <span>0g</span>
                <span className="font-medium text-primary">{filters.maxSugar}g</span>
                <span>30g</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-textPrimary mb-3">
                Minimum Fiber (g)
              </label>
              <input
                type="range"
                min="0"
                max="15"
                value={filters.minFiber}
                onChange={(e) => setFilters(prev => ({ ...prev, minFiber: parseInt(e.target.value) }))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-sm text-textSecondary mt-1">
                <span>0g</span>
                <span className="font-medium text-primary">{filters.minFiber}g</span>
                <span>15g</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-textPrimary mb-3">
                Maximum Sodium (mg)
              </label>
              <input
                type="range"
                min="0"
                max="1000"
                step="50"
                value={filters.maxSodium}
                onChange={(e) => setFilters(prev => ({ ...prev, maxSodium: parseInt(e.target.value) }))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-sm text-textSecondary mt-1">
                <span>0mg</span>
                <span className="font-medium text-primary">{filters.maxSodium}mg</span>
                <span>1000mg</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-textPrimary mb-3">
                Dietary Preferences
              </label>
              <div className="grid grid-cols-2 gap-2">
                {dietaryOptions.map(diet => (
                  <button
                    key={diet}
                    onClick={() => handleDietaryToggle(diet)}
                    className={`p-2 text-sm rounded-lg border transition-all ${
                      filters.dietary.includes(diet)
                        ? 'border-primary bg-primary bg-opacity-10 text-primary'
                        : 'border-gray-200 text-textSecondary hover:border-gray-300'
                    }`}
                  >
                    {diet}
                  </button>
                ))}
              </div>
            </div>
          </div>
          
          <div className="flex space-x-3 p-6 border-t border-gray-200">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-2 text-textSecondary border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={applyFilters}
              className="flex-1 px-4 py-2 bg-primary text-white rounded-lg hover:bg-opacity-90 transition-colors"
            >
              Apply Filters
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FilterModal