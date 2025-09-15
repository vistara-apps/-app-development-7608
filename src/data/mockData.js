// Mock data for demonstration purposes
// In a real app, this would come from APIs like Open Food Facts, UPC Database, etc.

export const mockSnackDatabase = [
  {
    snackId: 1,
    barcode: '123456789012',
    name: 'Original Potato Chips',
    brand: 'Popular Brand',
    imageURL: '/api/placeholder/80/80',
    nutritionalInfo: {
      calories: 280,
      sugar: 2,
      fiber: 2,
      protein: 4,
      fat: 18,
      sodium: 380,
      carbs: 28
    },
    ingredients: ['potatoes', 'vegetable oil', 'salt'],
    categories: ['snacks'],
    rating: 3.2
  },
  {
    snackId: 2,
    barcode: '234567890123',
    name: 'Baked Sweet Potato Chips',
    brand: 'Healthy Choice',
    imageURL: '/api/placeholder/80/80',
    nutritionalInfo: {
      calories: 120,
      sugar: 1,
      fiber: 4,
      protein: 2,
      fat: 3,
      sodium: 160,
      carbs: 22
    },
    ingredients: ['sweet potatoes', 'sunflower oil', 'sea salt'],
    categories: ['vegan', 'gluten-free', 'organic'],
    rating: 4.5
  },
  {
    snackId: 3,
    barcode: '345678901234',
    name: 'Veggie Straws',
    brand: 'Garden Fresh',
    imageURL: '/api/placeholder/80/80',
    nutritionalInfo: {
      calories: 130,
      sugar: 1,
      fiber: 3,
      protein: 2,
      fat: 7,
      sodium: 220,
      carbs: 17
    },
    ingredients: ['potato flour', 'tomato paste', 'spinach powder', 'sunflower oil'],
    categories: ['vegan', 'gluten-free'],
    rating: 4.1
  },
  {
    snackId: 4,
    barcode: '456789012345',
    name: 'Chocolate Chip Cookies',
    brand: 'Sweet Treats',
    imageURL: '/api/placeholder/80/80',
    nutritionalInfo: {
      calories: 320,
      sugar: 18,
      fiber: 1,
      protein: 3,
      fat: 16,
      sodium: 280,
      carbs: 42
    },
    ingredients: ['wheat flour', 'sugar', 'chocolate chips', 'butter', 'eggs'],
    categories: ['vegetarian'],
    rating: 4.0
  },
  {
    snackId: 5,
    barcode: '567890123456',
    name: 'Oatmeal Raisin Cookies',
    brand: 'Wholesome Bites',
    imageURL: '/api/placeholder/80/80',
    nutritionalInfo: {
      calories: 180,
      sugar: 8,
      fiber: 3,
      protein: 4,
      fat: 6,
      sodium: 150,
      carbs: 28
    },
    ingredients: ['oats', 'raisins', 'whole wheat flour', 'honey', 'coconut oil'],
    categories: ['vegetarian', 'organic'],
    rating: 4.3
  },
  {
    snackId: 6,
    barcode: '678901234567',
    name: 'Mixed Nuts',
    brand: 'Nature\'s Best',
    imageURL: '/api/placeholder/80/80',
    nutritionalInfo: {
      calories: 170,
      sugar: 1,
      fiber: 3,
      protein: 6,
      fat: 15,
      sodium: 90,
      carbs: 6
    },
    ingredients: ['almonds', 'cashews', 'walnuts', 'sea salt'],
    categories: ['vegan', 'gluten-free', 'keto'],
    rating: 4.7
  },
  {
    snackId: 7,
    barcode: '789012345678',
    name: 'Granola Bar',
    brand: 'Energy Plus',
    imageURL: '/api/placeholder/80/80',
    nutritionalInfo: {
      calories: 140,
      sugar: 6,
      fiber: 4,
      protein: 3,
      fat: 5,
      sodium: 95,
      carbs: 22
    },
    ingredients: ['oats', 'honey', 'almonds', 'dried cranberries', 'coconut'],
    categories: ['vegetarian', 'organic'],
    rating: 4.2
  },
  {
    snackId: 8,
    barcode: '890123456789',
    name: 'Rice Cakes',
    brand: 'Light & Crispy',
    imageURL: '/api/placeholder/80/80',
    nutritionalInfo: {
      calories: 35,
      sugar: 0,
      fiber: 1,
      protein: 1,
      fat: 0,
      sodium: 25,
      carbs: 7
    },
    ingredients: ['brown rice'],
    categories: ['vegan', 'gluten-free', 'organic'],
    rating: 3.8
  }
]

export const mockStoreDatabase = [
  {
    storeId: 1,
    name: 'Whole Foods Market',
    address: '123 Health St, Wellness City, WC 12345',
    location: { lat: 40.7128, lng: -74.0060 },
    distance: '0.3 miles',
    inventory: []
  },
  {
    storeId: 2,
    name: 'Target',
    address: '456 Shopping Blvd, Retail Town, RT 67890',
    location: { lat: 40.7589, lng: -73.9851 },
    distance: '0.7 miles',
    inventory: []
  },
  {
    storeId: 3,
    name: 'Trader Joe\'s',
    address: '789 Organic Ave, Natural City, NC 13579',
    location: { lat: 40.7505, lng: -73.9934 },
    distance: '1.2 miles',
    inventory: []
  },
  {
    storeId: 4,
    name: 'Safeway',
    address: '321 Grocery Lane, Food Valley, FV 24680',
    location: { lat: 40.7282, lng: -74.0776 },
    distance: '1.8 miles',
    inventory: []
  }
]