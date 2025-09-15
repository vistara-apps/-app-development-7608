import React from 'react'
import { Settings, Filter, ScanLine } from 'lucide-react'

const AppBar = ({ onShowPreferences, onShowFilters, currentView, onNewScan }) => {
  return (
    <header className="bg-surface shadow-card sticky top-0 z-40">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <ScanLine className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold text-textPrimary">SnackScanr</h1>
          </div>
          
          <div className="flex items-center space-x-3">
            {currentView === 'results' && (
              <>
                <button
                  onClick={onShowFilters}
                  className="p-2 text-textSecondary hover:text-textPrimary hover:bg-gray-100 rounded-lg transition-colors"
                  aria-label="Filter results"
                >
                  <Filter className="w-5 h-5" />
                </button>
                <button
                  onClick={onNewScan}
                  className="bg-primary text-white px-4 py-2 rounded-lg font-medium hover:bg-opacity-90 transition-colors"
                >
                  New Scan
                </button>
              </>
            )}
            <button
              onClick={onShowPreferences}
              className="p-2 text-textSecondary hover:text-textPrimary hover:bg-gray-100 rounded-lg transition-colors"
              aria-label="User preferences"
            >
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default AppBar