import React, { useState } from 'react'
import { X, User } from 'lucide-react'

const UserPreferences = ({ preferences, onUpdatePreferences, onClose }) => {
  const [localPreferences, setLocalPreferences] = useState(preferences)

  const dietaryOptions = ['Vegan', 'Vegetarian', 'Gluten-Free', 'Dairy-Free', 'Organic', 'Non-GMO', 'Keto', 'Paleo']

  const handleDietaryToggle = (diet) => {
    setLocalPreferences(prev => ({
      ...prev,
      dietary: prev.dietary.includes(diet)
        ? prev.dietary.filter(d => d !== diet)
        : [...prev.dietary, diet]
    }))
  }

  const handleSave = () => {
    onUpdatePreferences(localPreferences)
  }

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen p-4">
        <div className="fixed inset-0 bg-black bg-opacity-50" onClick={onClose}></div>
        
        <div className="relative bg-surface rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div className="flex items-center space-x-2">
              <User className="w-5 h-5 text-primary" />
              <h3 className="text-lg font-bold text-textPrimary">Your Preferences</h3>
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
                Dietary Restrictions & Preferences
              </label>
              <div className="grid grid-cols-2 gap-2">
                {dietaryOptions.map(diet => (
                  <button
                    key={diet}
                    onClick={() => handleDietaryToggle(diet)}
                    className={`p-3 text-sm rounded-lg border transition-all ${
                      localPreferences.dietary.includes(diet)
                        ? 'border-primary bg-primary bg-opacity-10 text-primary'
                        : 'border-gray-200 text-textSecondary hover:border-gray-300'
                    }`}
                  >
                    {diet}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-textPrimary mb-3">
                Maximum Sugar per serving (g)
              </label>
              <input
                type="range"
                min="0"
                max="30"
                value={localPreferences.maxSugar}
                onChange={(e) => setLocalPreferences(prev => ({ 
                  ...prev, 
                  maxSugar: parseInt(e.target.value) 
                }))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-sm text-textSecondary mt-1">
                <span>0g</span>
                <span className="font-medium text-primary">{localPreferences.maxSugar}g</span>
                <span>30g</span>
              </div>
              <p className="text-xs text-textSecondary mt-2">
                WHO recommends less than 25g of added sugar per day
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-textPrimary mb-3">
                Minimum Fiber per serving (g)
              </label>
              <input
                type="range"
                min="0"
                max="15"
                value={localPreferences.minFiber}
                onChange={(e) => setLocalPreferences(prev => ({ 
                  ...prev, 
                  minFiber: parseInt(e.target.value) 
                }))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-sm text-textSecondary mt-1">
                <span>0g</span>
                <span className="font-medium text-primary">{localPreferences.minFiber}g</span>
                <span>15g</span>
              </div>
              <p className="text-xs text-textSecondary mt-2">
                Adults need 25-35g of fiber per day
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-textPrimary mb-3">
                Maximum Sodium per serving (mg)
              </label>
              <input
                type="range"
                min="0"
                max="1000"
                step="50"
                value={localPreferences.maxSodium}
                onChange={(e) => setLocalPreferences(prev => ({ 
                  ...prev, 
                  maxSodium: parseInt(e.target.value) 
                }))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-sm text-textSecondary mt-1">
                <span>0mg</span>
                <span className="font-medium text-primary">{localPreferences.maxSodium}mg</span>
                <span>1000mg</span>
              </div>
              <p className="text-xs text-textSecondary mt-2">
                Daily limit is 2300mg, less is better
              </p>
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
              onClick={handleSave}
              className="flex-1 px-4 py-2 bg-primary text-white rounded-lg hover:bg-opacity-90 transition-colors"
            >
              Save Preferences
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UserPreferences