import React, { useState, useEffect } from 'react'
import AppBar from './components/AppBar'
import ScannerView from './components/ScannerView'
import SnackResults from './components/SnackResults'
import FilterModal from './components/FilterModal'
import UserPreferences from './components/UserPreferences'
import { mockSnackDatabase, mockStores } from './data/mockData'

function App() {
  const [currentView, setCurrentView] = useState('scanner')
  const [scannedSnack, setScannedSnack] = useState(null)
  const [alternatives, setAlternatives] = useState([])
  const [userPreferences, setUserPreferences] = useState({
    dietary: [],
    maxSugar: 15,
    minFiber: 2,
    maxSodium: 300
  })
  const [showFilters, setShowFilters] = useState(false)
  const [showPreferences, setShowPreferences] = useState(false)
  const [favorites, setFavorites] = useState([])
  const [scanHistory, setScanHistory] = useState([])

  const handleScan = (barcode) => {
    // Simulate API call to identify snack
    const snack = mockSnackDatabase.find(s => s.barcode === barcode) || 
                  mockSnackDatabase[Math.floor(Math.random() * mockSnackDatabase.length)]
    
    setScannedSnack(snack)
    
    // Find healthier alternatives
    const healthierOptions = mockSnackDatabase.filter(s => 
      s.id !== snack.id &&
      s.nutritionalInfo.sugar < snack.nutritionalInfo.sugar &&
      s.nutritionalInfo.fiber >= snack.nutritionalInfo.fiber
    ).slice(0, 6)
    
    setAlternatives(healthierOptions)
    
    // Add to scan history
    setScanHistory(prev => [{
      id: Date.now(),
      snack,
      timestamp: new Date(),
      alternatives: healthierOptions
    }, ...prev.slice(0, 9)])
    
    setCurrentView('results')
  }

  const handleNewScan = () => {
    setCurrentView('scanner')
    setScannedSnack(null)
    setAlternatives([])
  }

  const toggleFavorite = (snackId) => {
    setFavorites(prev => 
      prev.includes(snackId) 
        ? prev.filter(id => id !== snackId)
        : [...prev, snackId]
    )
  }

  const applyFilters = (filteredAlternatives) => {
    setAlternatives(filteredAlternatives)
    setShowFilters(false)
  }

  const updatePreferences = (newPreferences) => {
    setUserPreferences(newPreferences)
    setShowPreferences(false)
  }

  return (
    <div className="min-h-screen bg-bg">
      <AppBar 
        onShowPreferences={() => setShowPreferences(true)}
        onShowFilters={() => setShowFilters(true)}
        currentView={currentView}
        onNewScan={handleNewScan}
      />
      
      <main className="pb-20">
        {currentView === 'scanner' && (
          <ScannerView onScan={handleScan} />
        )}
        
        {currentView === 'results' && scannedSnack && (
          <SnackResults
            scannedSnack={scannedSnack}
            alternatives={alternatives}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
            stores={mockStores}
          />
        )}
      </main>

      {showFilters && (
        <FilterModal
          alternatives={alternatives}
          originalAlternatives={alternatives}
          userPreferences={userPreferences}
          onApplyFilters={applyFilters}
          onClose={() => setShowFilters(false)}
        />
      )}

      {showPreferences && (
        <UserPreferences
          preferences={userPreferences}
          onUpdatePreferences={updatePreferences}
          onClose={() => setShowPreferences(false)}
        />
      )}
    </div>
  )
}

export default App