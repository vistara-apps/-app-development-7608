import React, { useState, useRef } from 'react'
import { Camera, Scan, Upload, Zap } from 'lucide-react'

const ScannerView = ({ onScanComplete }) => {
  const [scanMode, setScanMode] = useState('barcode')
  const [isScanning, setIsScanning] = useState(false)
  const fileInputRef = useRef()

  const handleBarcodeScan = () => {
    setIsScanning(true)
    
    // Simulate barcode scanning
    setTimeout(() => {
      const mockBarcode = '123456789012'
      setIsScanning(false)
      onScanComplete(mockBarcode, null)
    }, 2000)
  }

  const handlePhotoUpload = (event) => {
    const file = event.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        // Simulate OCR processing
        setTimeout(() => {
          onScanComplete(null, 'chips')
        }, 1500)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleQuickScan = (productName) => {
    onScanComplete(null, productName)
  }

  return (
    <div className="py-6">
      {/* Hero Section */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-semibold text-textPrimary mb-4">
          Find Healthier Snacks
        </h2>
        <p className="text-base leading-7 text-textSecondary max-w-md mx-auto">
          Scan any snack to discover healthier alternatives available near you
        </p>
      </div>

      {/* Scan Mode Selector */}
      <div className="bg-surface rounded-lg shadow-card p-6 mb-6">
        <div className="flex gap-4 mb-6">
          <button
            onClick={() => setScanMode('barcode')}
            className={`flex-1 p-4 rounded-md border-2 transition-all ${
              scanMode === 'barcode'
                ? 'border-primary bg-primary/10 text-primary'
                : 'border-gray-200 text-textSecondary hover:border-gray-300'
            }`}
          >
            <Scan className="mx-auto mb-2" size={32} />
            <div className="font-bold">Scan Barcode</div>
            <div className="text-sm text-textSecondary">Quick & accurate</div>
          </button>
          
          <button
            onClick={() => setScanMode('photo')}
            className={`flex-1 p-4 rounded-md border-2 transition-all ${
              scanMode === 'photo'
                ? 'border-primary bg-primary/10 text-primary'
                : 'border-gray-200 text-textSecondary hover:border-gray-300'
            }`}
          >
            <Camera className="mx-auto mb-2" size={32} />
            <div className="font-bold">Take Photo</div>
            <div className="text-sm text-textSecondary">Package recognition</div>
          </button>
        </div>

        {/* Scan Actions */}
        {scanMode === 'barcode' ? (
          <button
            onClick={handleBarcodeScan}
            disabled={isScanning}
            className="w-full bg-primary text-white py-4 px-6 rounded-md font-bold text-lg hover:bg-primary/90 disabled:opacity-50 transition-colors"
          >
            {isScanning ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                Scanning...
              </div>
            ) : (
              'Start Barcode Scan'
            )}
          </button>
        ) : (
          <div>
            <input
              type="file"
              accept="image/*"
              onChange={handlePhotoUpload}
              ref={fileInputRef}
              className="hidden"
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              className="w-full bg-primary text-white py-4 px-6 rounded-md font-bold text-lg hover:bg-primary/90 transition-colors"
            >
              <Upload className="inline mr-2" size={20} />
              Choose Photo
            </button>
          </div>
        )}
      </div>

      {/* Quick Scan Options */}
      <div className="bg-surface rounded-lg shadow-card p-6">
        <div className="flex items-center mb-4">
          <Zap className="text-accent mr-2" size={20} />
          <h3 className="font-bold text-textPrimary">Quick Scan</h3>
        </div>
        <p className="text-sm text-textSecondary mb-4">
          Try these popular snacks for demo
        </p>
        
        <div className="grid grid-cols-2 gap-3">
          {['Chips', 'Cookies', 'Candy Bar', 'Crackers'].map((snack) => (
            <button
              key={snack}
              onClick={() => handleQuickScan(snack.toLowerCase())}
              className="p-3 border border-gray-200 rounded-md text-center hover:border-primary hover:text-primary transition-colors"
            >
              {snack}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ScannerView