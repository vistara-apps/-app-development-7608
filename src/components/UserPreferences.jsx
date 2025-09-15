import React, { useState } from 'react'
import { Check, MapPin, Utensils, Target } from 'lucide-react'

const UserPreferences = ({ onComplete }) => {
  const [step, setStep] = useState(1)
  const [preferences, setPreferences] = useState({
    dietary: [],
    maxSugar: 15,
    minFiber: 2,
    location: null
  })

  const dietaryOptions = [
    { id: 'vegan', label: 'Vegan', icon: '🌱' },
    { id: 'vegetarian', label: 'Vegetarian', icon: '🥬' },
    { id: 'gluten-free', label: 'Gluten-Free', icon: '🌾' },
    { id: 'dairy-free', label: 'Dairy-Free', icon: '🥛' },
    { id: 'keto', label: 'Keto', icon: '🥑' },
    { id: 'organic', label: 'Organic', icon: '🌿' },
  ]

  const toggleDietary = (option) => {
    setPreferences(prev => ({
      ...prev,
      dietary: prev.dietary.includes(option)
        ? prev.dietary.filter(d => d !== option)
        : [...prev.dietary, option]
    }))
  }

  const requestLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setPreferences(prev => ({
            ...prev,
            location: {
              lat: position.coords.latitude,
              lng: position.coords.longitude
            }
          }))
          setStep(3)
        },
        () => {
          setStep(3) // Continue even if location denied
        }
      )
    } else {
      setStep(3)
    }
  }

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="text-center">
            <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
              <Utensils size={40} className="text-white" />
            </div>
            <h2 className="text-3xl font-semibold text-textPrimary mb-4">
              Welcome to SnackScanr
            </h2>
            <p className="text-base leading-7 text-textSecondary mb-8 max-w-md mx-auto">
              Let's personalize your experience to find the best healthier snack alternatives for you.
            </p>
            <button
              onClick={() => setStep(2)}
              className="bg-primary text-white px-8 py-3 rounded-md font-bold text-lg hover:bg-primary/90 transition-colors"
            >
              Get Started
            </button>
          </div>
        )

      case 2:
        return (
          <div>
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <Target size={32} className="text-white" />
              </div>
              <h2 className="text-2xl font-semibold text-textPrimary mb-2">
                Dietary Preferences
              </h2>
              <p className="text-textSecondary">
                Select any dietary restrictions or preferences (optional)
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-8">
              {dietaryOptions.map((option) => (
                <button
                  key={option.id}
                  onClick={() => toggleDietary(option.id)}
                  className={`p-4 rounded-lg border-2 transition-all text-left ${
                    preferences.dietary.includes(option.id)
                      ? 'border-primary bg-primary/10'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center">
                    <span className="text-2xl mr-3">{option.icon}</span>
                    <div>
                      <div className="font-medium">{option.label}</div>
                      {preferences.dietary.includes(option.id) && (
                        <Check size={16} className="text-primary mt-1" />
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setStep(1)}
                className="flex-1 border border-gray-300 text-textPrimary py-3 px-6 rounded-md font-medium hover:bg-gray-50 transition-colors"
              >
                Back
              </button>
              <button
                onClick={requestLocation}
                className="flex-1 bg-primary text-white py-3 px-6 rounded-md font-medium hover:bg-primary/90 transition-colors"
              >
                Continue
              </button>
            </div>
          </div>
        )

      case 3:
        return (
          <div>
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin size={32} className="text-white" />
              </div>
              <h2 className="text-2xl font-semibold text-textPrimary mb-2">
                Location Access
              </h2>
              <p className="text-textSecondary">
                Allow location access to find nearby stores with your healthier alternatives
              </p>
            </div>

            {!preferences.location ? (
              <div className="bg-surface rounded-lg p-6 mb-6 border border-gray-200">
                <div className="text-center">
                  <MapPin size={48} className="text-gray-400 mx-auto mb-4" />
                  <h3 className="font-medium text-textPrimary mb-2">Enable Location</h3>
                  <p className="text-sm text-textSecondary mb-4">
                    We'll use your location to find nearby stores with healthier snack options
                  </p>
                  <button
                    onClick={requestLocation}
                    className="bg-accent text-white px-6 py-2 rounded-md font-medium hover:bg-accent/90 transition-colors"
                  >
                    Enable Location
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-primary/10 border border-primary rounded-lg p-6 mb-6">
                <div className="flex items-center text-primary">
                  <Check size={20} className="mr-2" />
                  <span className="font-medium">Location access granted</span>
                </div>
              </div>
            )}

            <div className="flex gap-3">
              <button
                onClick={() => setStep(2)}
                className="flex-1 border border-gray-300 text-textPrimary py-3 px-6 rounded-md font-medium hover:bg-gray-50 transition-colors"
              >
                Back
              </button>
              <button
                onClick={() => onComplete(preferences)}
                className="flex-1 bg-primary text-white py-3 px-6 rounded-md font-medium hover:bg-primary/90 transition-colors"
              >
                Start Scanning
              </button>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-bg flex items-center justify-center p-4">
      <div className="bg-surface rounded-lg shadow-card p-8 w-full max-w-md">
        {/* Progress indicator */}
        <div className="flex justify-center mb-8">
          <div className="flex space-x-2">
            {[1, 2, 3].map((stepNum) => (
              <div
                key={stepNum}
                className={`w-3 h-3 rounded-full ${
                  stepNum <= step ? 'bg-primary' : 'bg-gray-200'
                }`}
              />
            ))}
          </div>
        </div>

        {renderStep()}
      </div>
    </div>
  )
}

export default UserPreferences