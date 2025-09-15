import React, { useState } from 'react'
import { Camera, ScanLine, Upload } from 'lucide-react'

const ScannerView = ({ onScan }) => {
  const [scanMode, setScanMode] = useState('barcode')
  const [isScanning, setIsScanning] = useState(false)

  const handleScan = () => {
    setIsScanning(true)
    
    // Simulate scanning delay
    setTimeout(() => {
      const mockBarcode = '1234567890123'
      onScan(mockBarcode)
      setIsScanning(false)
    }, 2000)
  }

  const handleFileUpload = (event) => {
    const file = event.target.files[0]
    if (file) {
      setIsScanning(true)
      // Simulate processing delay
      setTimeout(() => {
        const mockBarcode = '1234567890123'
        onScan(mockBarcode)
        setIsScanning(false)
      }, 3000)
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-semibold text-textPrimary mb-4">
          Find Healthier Snacks
        </h2>
        <p className="text-textSecondary text-lg leading-7">
          Scan any snack to discover healthier alternatives nearby
        </p>
      </div>

      <div className="bg-surface rounded-lg shadow-card p-6 mb-8">
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <button
            onClick={() => setScanMode('barcode')}
            className={`flex-1 p-4 rounded-lg border-2 transition-all ${
              scanMode === 'barcode'
                ? 'border-primary bg-primary bg-opacity-10'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <ScanLine className="w-8 h-8 mx-auto mb-2 text-primary" />
            <div className="font-medium text-textPrimary">Scan Barcode</div>
            <div className="text-sm text-textSecondary">Quick and accurate</div>
          </button>
          
          <button
            onClick={() => setScanMode('photo')}
            className={`flex-1 p-4 rounded-lg border-2 transition-all ${
              scanMode === 'photo'
                ? 'border-primary bg-primary bg-opacity-10'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <Camera className="w-8 h-8 mx-auto mb-2 text-primary" />
            <div className="font-medium text-textPrimary">Take Photo</div>
            <div className="text-sm text-textSecondary">Snap the package</div>
          </button>
        </div>

        <div className="text-center">
          {scanMode === 'barcode' ? (
            <div>
              <div className="w-full max-w-sm mx-auto mb-6">
                <div className="aspect-square bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center">
                  {isScanning ? (
                    <div className="text-center">
                      <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-2"></div>
                      <div className="text-textSecondary">Scanning...</div>
                    </div>
                  ) : (
                    <div className="text-center">
                      <ScanLine className="w-16 h-16 text-gray-400 mx-auto mb-2" />
                      <div className="text-textSecondary">Point camera at barcode</div>
                    </div>
                  )}
                </div>
              </div>
              <button
                onClick={handleScan}
                disabled={isScanning}
                className="bg-primary text-white px-8 py-3 rounded-lg font-medium hover:bg-opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                {isScanning ? 'Scanning...' : 'Start Scan'}
              </button>
            </div>
          ) : (
            <div>
              <div className="w-full max-w-sm mx-auto mb-6">
                <label className="block">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                  <div className="aspect-square bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center cursor-pointer hover:border-primary hover:bg-primary hover:bg-opacity-5 transition-all">
                    {isScanning ? (
                      <div className="text-center">
                        <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-2"></div>
                        <div className="text-textSecondary">Processing...</div>
                      </div>
                    ) : (
                      <div className="text-center">
                        <Upload className="w-16 h-16 text-gray-400 mx-auto mb-2" />
                        <div className="text-textSecondary">Tap to upload photo</div>
                      </div>
                    )}
                  </div>
                </label>
              </div>
              <p className="text-sm text-textSecondary">
                Take a clear photo of the snack package
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="bg-surface rounded-lg shadow-card p-6">
        <h3 className="font-bold text-textPrimary mb-4">How it works</h3>
        <div className="space-y-4">
          <div className="flex items-start space-x-3">
            <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-white text-sm font-medium">1</span>
            </div>
            <div>
              <div className="font-medium text-textPrimary">Scan or photograph</div>
              <div className="text-sm text-textSecondary">We identify your snack instantly</div>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-white text-sm font-medium">2</span>
            </div>
            <div>
              <div className="font-medium text-textPrimary">Get alternatives</div>
              <div className="text-sm text-textSecondary">See healthier options with detailed comparisons</div>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-white text-sm font-medium">3</span>
            </div>
            <div>
              <div className="font-medium text-textPrimary">Find nearby</div>
              <div className="text-sm text-textSecondary">Locate stores with pricing and availability</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ScannerView