import React, { useState } from 'react'
import SnackCard from './SnackCard'
import StoreLocator from './StoreLocator'
import FilterChips from './FilterChips'
import { ArrowLeft, Filter } from 'lucide-react'

const SnackResults = ({ scannedSnack, recommendations, onBackToScan }) => {
  const [showFilters, setShowFilters] = useState(false)
  const [selectedFilters, setSelectedFilters] = useState([])

  const filteredRecommendations = recommendations.filter(rec => {
    if (selectedFilters.length === 0) return true
    return selectedFilters.every(filter => rec.categories.includes(filter))
  })

  return (
    <div className="py-6">
      {/* Header */}
      <div className="flex items-center mb-6">
        <button
          onClick={onBackToScan}
          className="p-2 -ml-2 rounded-md hover:bg-gray-100 mr-3"
        >
          <ArrowLeft size={20} />
        </button>
        <h2 className="text-xl font-bold text-textPrimary">Healthier Alternatives</h2>
      </div>

      {/* Scanned Snack */}
      <div className="mb-6">
        <h3 className="font-bold text-textPrimary mb-3">Your Snack</h3>
        <SnackCard snack={scannedSnack} variant="primary" />
      </div>

      {/* Filters */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-textPrimary">
          Better Options ({filteredRecommendations.length})
        </h3>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center px-3 py-2 border border-gray-200 rounded-md hover:border-primary transition-colors"
        >
          <Filter size={16} className="mr-2" />
          Filters
        </button>
      </div>

      {showFilters && (
        <div className="mb-6">
          <FilterChips
            selectedFilters={selectedFilters}
            onFiltersChange={setSelectedFilters}
          />
        </div>
      )}

      {/* Recommendations */}
      <div className="space-y-4 mb-8">
        {filteredRecommendations.length > 0 ? (
          filteredRecommendations.map((recommendation) => (
            <div key={recommendation.snackId}>
              <SnackCard snack={recommendation} variant="alternative" />
              <StoreLocator stores={recommendation.stores} />
            </div>
          ))
        ) : (
          <div className="text-center py-8 text-textSecondary">
            No alternatives found with current filters.
            <button
              onClick={() => setSelectedFilters([])}
              className="block mx-auto mt-2 text-primary hover:underline"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default SnackResults