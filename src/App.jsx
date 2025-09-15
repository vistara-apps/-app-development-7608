import React, { useState, useEffect } from 'react'
import AppBar from './components/AppBar'
import ScannerView from './components/ScannerView'
import SnackResults from './components/SnackResults'
import UserPreferences from './components/UserPreferences'
import { mockSnackDatabase, mockStoreDatabase } from './data/mockData'

function App() {
  const [currentView, setCurrentView] = useState('scan')
  const [scannedSnack, setScannedSnack] = useState(null)
  const [recommendations, setRecommendations] = useState([])
  const [userPreferences, setUserPreferences] = useState({
    dietary: [],
    maxSugar: 10,
    minFiber: 2,
    location: null
  })
  const [isFirstVisit, setIsFirstVisit] = useState(true)

  useEffect(() => {
    // Check if user has visited before
    const hasVisited = localStorage.getItem('snackScanrVisited')
    if (hasVisited) {
      setIsFirstVisit(false)
    }
  }, [])

  const handleScanComplete = async (barcode, imageData) => {
    // Simulate API call to identify product
    const identifiedSnack = mockSnackDatabase.find(snack => 
      snack.barcode === barcode || snack.name.toLowerCase().includes(imageData?.toLowerCase() || '')
    ) || mockSnackDatabase[0] // Default to first snack for demo

    setScannedSnack(identifiedSnack)

    // Generate recommendations based on scanned snack
    const alternatives = generateRecommendations(identifiedSnack, userPreferences)
    setRecommendations(alternatives)
    
    setCurrentView('results')
  }

  const generateRecommendations = (snack, preferences) => {
    // Filter snacks that are healthier than the scanned one
    const alternatives = mockSnackDatabase.filter(alternative => {
      if (alternative.snackId === snack.snackId) return false
      
      // Basic health criteria
      const healthierSugar = alternative.nutritionalInfo.sugar < snack.nutritionalInfo.sugar
      const healthierCalories = alternative.nutritionalInfo.calories < snack.nutritionalInfo.calories
      const higherFiber = alternative.nutritionalInfo.fiber > snack.nutritionalInfo.fiber
      
      // Dietary preferences
      const meetsDietaryReqs = preferences.dietary.length === 0 || 
        preferences.dietary.every(diet => alternative.categories.includes(diet))
      
      return (healthierSugar || healthierCalories || higherFiber) && meetsDietaryReqs
    })

    // Add store information
    return alternatives.slice(0, 5).map(alt => ({
      ...alt,
      stores: mockStoreDatabase.slice(0, 3).map(store => ({
        ...store,
        price: (Math.random() * 3 + 2).toFixed(2),
        inStock: Math.random() > 0.2
      }))
    }))
  }

  const handlePreferencesComplete = (prefs) => {
    setUserPreferences(prefs)
    setIsFirstVisit(false)
    localStorage.setItem('snackScanrVisited', 'true')
    setCurrentView('scan')
  }

  if (isFirstVisit) {
    return <UserPreferences onComplete={handlePreferencesComplete} />
  }

  return (
    <div className="min-h-screen bg-bg">
      <AppBar currentView={currentView} onViewChange={setCurrentView} />
      
      <main className="max-w-4xl mx-auto px-4 md:px-6 pb-20">
        {currentView === 'scan' && (
          <ScannerView onScanComplete={handleScanComplete} />
        )}
        
        {currentView === 'results' && scannedSnack && (
          <SnackResults 
            scannedSnack={scannedSnack}
            recommendations={recommendations}
            onBackToScan={() => setCurrentView('scan')}
          />
        )}
      </main>
    </div>
  )
}

export default App