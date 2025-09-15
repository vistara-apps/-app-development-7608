import React from 'react'
import SnackCard from './SnackCard'
import StoreLocator from './StoreLocator'

const SnackResults = ({ scannedSnack, alternatives, favorites, onToggleFavorite, stores }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-textPrimary mb-4">Scan Results</h2>
        
        <div className="bg-surface rounded-lg shadow-card p-6 mb-6">
          <h3 className="font-bold text-textPrimary mb-4">Your Snack</h3>
          <SnackCard
            snack={scannedSnack}
            variant="primary"
            isFavorite={favorites.includes(scannedSnack.id)}
            onToggleFavorite={() => onToggleFavorite(scannedSnack.id)}
          />
        </div>

        <div className="bg-surface rounded-lg shadow-card p-6">
          <h3 className="font-bold text-textPrimary mb-4">
            Healthier Alternatives ({alternatives.length})
          </h3>
          {alternatives.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {alternatives.map(snack => (
                <SnackCard
                  key={snack.id}
                  snack={snack}
                  variant="alternative"
                  isFavorite={favorites.includes(snack.id)}
                  onToggleFavorite={() => onToggleFavorite(snack.id)}
                  comparedTo={scannedSnack}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <div className="text-textSecondary">No healthier alternatives found</div>
              <div className="text-sm text-textSecondary mt-1">
                Your snack is already quite healthy!
              </div>
            </div>
          )}
        </div>
      </div>

      <StoreLocator snacks={alternatives} stores={stores} />
    </div>
  )
}

export default SnackResults