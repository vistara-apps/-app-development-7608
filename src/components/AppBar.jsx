import React from 'react'
import { Search, Settings, Heart } from 'lucide-react'

const AppBar = ({ currentView, onViewChange }) => {
  return (
    <header className="bg-surface shadow-card sticky top-0 z-50">
      <div className="max-w-4xl mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
              <span className="text-white font-bold text-sm">S</span>
            </div>
            <h1 className="text-xl font-bold text-textPrimary">SnackScanr</h1>
          </div>
          
          <nav className="flex items-center space-x-4">
            <button
              onClick={() => onViewChange('scan')}
              className={`p-2 rounded-md transition-colors ${
                currentView === 'scan' 
                  ? 'bg-primary text-white' 
                  : 'text-textSecondary hover:text-textPrimary hover:bg-gray-100'
              }`}
            >
              <Search size={20} />
            </button>
            <button className="p-2 rounded-md text-textSecondary hover:text-textPrimary hover:bg-gray-100">
              <Heart size={20} />
            </button>
            <button className="p-2 rounded-md text-textSecondary hover:text-textPrimary hover:bg-gray-100">
              <Settings size={20} />
            </button>
          </nav>
        </div>
      </div>
    </header>
  )
}

export default AppBar