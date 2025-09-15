import React, { useState } from 'react'
import { MapPin, Clock, Phone, ExternalLink } from 'lucide-react'

const StoreLocator = ({ snacks, stores }) => {
  const [selectedStore, setSelectedStore] = useState(null)

  // Mock store inventory and pricing
  const getStoreData = (store, snack) => {
    const basePrice = 3.99
    const priceVariation = Math.random() * 2 - 1 // -1 to +1
    const price = Math.max(1.99, basePrice + priceVariation)
    const inStock = Math.random() > 0.2 // 80% chance in stock
    
    return {
      price: price.toFixed(2),
      inStock,
      distance: store.distance
    }
  }

  return (
    <div className="bg-surface rounded-lg shadow-card p-6">
      <h3 className="font-bold text-textPrimary mb-4">Where to Buy</h3>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          {stores.map(store => {
            const availableSnacks = snacks.filter(() => Math.random() > 0.3) // 70% availability
            
            return (
              <div
                key={store.id}
                className={`border rounded-lg p-4 cursor-pointer transition-all ${
                  selectedStore?.id === store.id
                    ? 'border-primary bg-primary bg-opacity-5'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => setSelectedStore(store)}
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className="font-medium text-textPrimary">{store.name}</h4>
                    <div className="flex items-center text-sm text-textSecondary mt-1">
                      <MapPin className="w-4 h-4 mr-1" />
                      {store.distance} mi • {store.address}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-primary">
                      {availableSnacks.length} items
                    </div>
                    <div className="text-xs text-textSecondary">available</div>
                  </div>
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center text-textSecondary">
                    <Clock className="w-4 h-4 mr-1" />
                    {store.hours}
                  </div>
                  <div className="flex items-center space-x-2">
                    {store.phone && (
                      <Phone className="w-4 h-4 text-textSecondary" />
                    )}
                    <ExternalLink className="w-4 h-4 text-accent" />
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div>
          {selectedStore ? (
            <div className="sticky top-24">
              <h4 className="font-medium text-textPrimary mb-4">
                Available at {selectedStore.name}
              </h4>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {snacks.slice(0, 4).map(snack => {
                  const storeData = getStoreData(selectedStore, snack)
                  
                  return (
                    <div
                      key={snack.id}
                      className="flex items-center justify-between p-3 border border-gray-200 rounded-lg"
                    >
                      <div className="flex items-center space-x-3">
                        <img
                          src={snack.imageURL}
                          alt={snack.name}
                          className="w-12 h-12 object-cover rounded"
                          onError={(e) => {
                            e.target.src = `data:image/svg+xml;base64,${btoa(`
                              <svg width="48" height="48" xmlns="http://www.w3.org/2000/svg">
                                <rect width="100%" height="100%" fill="#f3f4f6"/>
                                <text x="50%" y="50%" text-anchor="middle" dy=".3em" fill="#9ca3af" font-family="Arial, sans-serif" font-size="8">
                                  ${snack.name.slice(0, 10)}
                                </text>
                              </svg>
                            `)}`
                          }}
                        />
                        <div>
                          <div className="font-medium text-textPrimary text-sm">
                            {snack.name}
                          </div>
                          <div className="text-xs text-textSecondary">
                            {snack.brand}
                          </div>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <div className="font-medium text-textPrimary">
                          ${storeData.price}
                        </div>
                        <div className={`text-xs ${
                          storeData.inStock ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {storeData.inStock ? 'In Stock' : 'Out of Stock'}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
              
              <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                <div className="text-sm text-textSecondary mb-2">Store Information</div>
                <div className="space-y-1 text-sm">
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-2 text-textSecondary" />
                    {selectedStore.address}
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-2 text-textSecondary" />
                    {selectedStore.hours}
                  </div>
                  {selectedStore.phone && (
                    <div className="flex items-center">
                      <Phone className="w-4 h-4 mr-2 text-textSecondary" />
                      {selectedStore.phone}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-12 text-textSecondary">
              <MapPin className="w-12 h-12 mx-auto mb-3 text-gray-300" />
              <div>Select a store to see available products</div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default StoreLocator