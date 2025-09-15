import React from 'react'
import { X } from 'lucide-react'

const FilterChips = ({ selectedFilters, onFiltersChange }) => {
  const availableFilters = [
    { id: 'vegan', label: 'Vegan', type: 'dietary' },
    { id: 'gluten-free', label: 'Gluten-Free', type: 'dietary' },
    { id: 'organic', label: 'Organic', type: 'dietary' },
    { id: 'low-sugar', label: 'Low Sugar', type: 'ingredient' },
    { id: 'high-fiber', label: 'High Fiber', type: 'ingredient' },
    { id: 'low-sodium', label: 'Low Sodium', type: 'ingredient' },
  ]

  const toggleFilter = (filterId) => {
    if (selectedFilters.includes(filterId)) {
      onFiltersChange(selectedFilters.filter(f => f !== filterId))
    } else {
      onFiltersChange([...selectedFilters, filterId])
    }
  }

  const clearAllFilters = () => {
    onFiltersChange([])
  }

  return (
    <div className="bg-surface rounded-lg p-4 border border-gray-200">
      <div className="flex items-center justify-between mb-3">
        <h4 className="font-medium text-textPrimary">Filter Options</h4>
        {selectedFilters.length > 0 && (
          <button
            onClick={clearAllFilters}
            className="text-sm text-accent hover:text-accent/80"
          >
            Clear all
          </button>
        )}
      </div>

      <div className="space-y-3">
        <div>
          <h5 className="text-sm font-medium text-textSecondary mb-2">Dietary</h5>
          <div className="flex flex-wrap gap-2">
            {availableFilters.filter(f => f.type === 'dietary').map((filter) => (
              <button
                key={filter.id}
                onClick={() => toggleFilter(filter.id)}
                className={`px-3 py-1 rounded-full text-sm border transition-colors ${
                  selectedFilters.includes(filter.id)
                    ? 'bg-primary text-white border-primary'
                    : 'bg-white text-textSecondary border-gray-200 hover:border-primary'
                }`}
              >
                {filter.label}
                {selectedFilters.includes(filter.id) && (
                  <X size={14} className="inline ml-1" />
                )}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h5 className="text-sm font-medium text-textSecondary mb-2">Ingredients</h5>
          <div className="flex flex-wrap gap-2">
            {availableFilters.filter(f => f.type === 'ingredient').map((filter) => (
              <button
                key={filter.id}
                onClick={() => toggleFilter(filter.id)}
                className={`px-3 py-1 rounded-full text-sm border transition-colors ${
                  selectedFilters.includes(filter.id)
                    ? 'bg-primary text-white border-primary'
                    : 'bg-white text-textSecondary border-gray-200 hover:border-primary'
                }`}
              >
                {filter.label}
                {selectedFilters.includes(filter.id) && (
                  <X size={14} className="inline ml-1" />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default FilterChips