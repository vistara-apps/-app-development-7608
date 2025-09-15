import React, { useState } from 'react'
import { MapPin, Clock, CheckCircle, XCircle, Navigation } from 'lucide-react'

const StoreLocator = ({ stores }) => {
  const [viewMode, setViewMode] = useState('list')

  if (!stores || stores.length === 0) {
    return null
  }

  return (
    <div className="bg-gray-50 rounded-md p-4 ml-24 -mt-2 mb-4">
      <div className="flex items-center justify-between mb-3">
        <h5 className="font-medium text-textPrimary text-sm">Available at</h5>
        <div className="flex bg-white rounded-sm border overflow-hidden">
          <button
            onClick={() => setViewMode('list')}
            className={`px-3 py-1 text-xs ${
              viewMode === 'list' ? 'bg-primary text-white' : 'text-textSecondary'
            }`}
          >
            List
          </button>
          <button
            onClick={() => setViewMode('map')}
            className={`px-3 py-1 text-xs ${
              viewMode === 'map' ? 'bg-primary text-white' : 'text-textSecondary'
            }`}
          >
            Map
          </button>
        </div>
      </div>

      {viewMode === 'list' ? (
        <div className="space-y-2">
          {stores.slice(0, 3).map((store) => (
            <div key={store.storeId} className="flex items-center justify-between bg-white rounded-sm p-3">
              <div className="flex items-center flex-1">
                <MapPin size={14} className="text-textSecondary mr-2 flex-shrink-0" />
                <div className="min-w-0 flex-1">
                  <div className="font-medium text-sm text-textPrimary truncate">{store.name}</div>
                  <div className="text-xs text-textSecondary truncate">{store.address}</div>
                </div>
              </div>
              
              <div className="flex items-center gap-3 ml-3">
                <div className="text-right">
                  <div className="font-bold text-sm text-textPrimary">${store.price}</div>
                  <div className="flex items-center text-xs">
                    {store.inStock ? (
                      <>
                        <CheckCircle size={12} className="text-primary mr-1" />
                        <span className="text-primary">In stock</span>
                      </>
                    ) : (
                      <>
                        <XCircle size={12} className="text-red-500 mr-1" />
                        <span className="text-red-500">Out of stock</span>
                      </>
                    )}
                  </div>
                </div>
                
                <button className="p-1 text-accent hover:text-accent/80 transition-colors">
                  <Navigation size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-sm h-32 flex items-center justify-center text-textSecondary">
          <div className="text-center">
            <MapPin size={24} className="mx-auto mb-2 opacity-50" />
            <div className="text-sm">Map view coming soon</div>
          </div>
        </div>
      )}
    </div>
  )
}

export default StoreLocator