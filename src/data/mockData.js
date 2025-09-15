export const mockSnackDatabase = [
  {
    id: 1,
    barcode: '1234567890123',
    name: 'Classic Potato Chips',
    brand: 'Popular Brand',
    imageURL: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=300&h=300&fit=crop',
    nutritionalInfo: {
      calories: 160,
      sugar: 2,
      fiber: 2,
      sodium: 180,
      protein: 2,
      fat: 10
    },
    ingredients: ['Potatoes', 'Vegetable Oil', 'Salt'],
    tags: []
  },
  {
    id: 2,
    name: 'Baked Sweet Potato Chips',
    brand: 'Healthy Choice',
    imageURL: 'https://images.unsplash.com/photo-1613919113640-25732ec5e61f?w=300&h=300&fit=crop',
    nutritionalInfo: {
      calories: 140,
      sugar: 1,
      fiber: 4,
      sodium: 80,
      protein: 2,
      fat: 7
    },
    ingredients: ['Sweet Potatoes', 'Expeller Pressed Oil', 'Sea Salt'],
    tags: ['Organic', 'Gluten-Free']
  },
  {
    id: 3,
    name: 'Veggie Straws',
    brand: 'Garden Fresh',
    imageURL: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=300&h=300&fit=crop',
    nutritionalInfo: {
      calories: 130,
      sugar: 1,
      fiber: 3,
      sodium: 160,
      protein: 2,
      fat: 7
    },
    ingredients: ['Potato Starch', 'Spinach Powder', 'Tomato Paste'],
    tags: ['Vegan', 'Non-GMO']
  },
  {
    id: 4,
    name: 'Roasted Chickpeas',
    brand: 'Protein Plus',
    imageURL: 'https://images.unsplash.com/photo-1587735243615-c03f25aadb1c?w=300&h=300&fit=crop',
    nutritionalInfo: {
      calories: 120,
      sugar: 1,
      fiber: 5,
      sodium: 120,
      protein: 6,
      fat: 2
    },
    ingredients: ['Chickpeas', 'Sea Salt', 'Spices'],
    tags: ['Vegan', 'Gluten-Free', 'Organic']
  },
  {
    id: 5,
    name: 'Kale Chips',
    brand: 'Green Goodness',
    imageURL: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=300&h=300&fit=crop',
    nutritionalInfo: {
      calories: 50,
      sugar: 0,
      fiber: 2,
      sodium: 90,
      protein: 3,
      fat: 3
    },
    ingredients: ['Kale', 'Cashews', 'Nutritional Yeast'],
    tags: ['Vegan', 'Organic', 'Keto']
  },
  {
    id: 6,
    name: 'Mixed Nuts',
    brand: 'Nature\'s Best',
    imageURL: 'https://images.unsplash.com/photo-1599599810726-9f379d1e82fe?w=300&h=300&fit=crop',
    nutritionalInfo: {
      calories: 170,
      sugar: 1,
      fiber: 3,
      sodium: 5,
      protein: 6,
      fat: 15
    },
    ingredients: ['Almonds', 'Walnuts', 'Cashews', 'Sea Salt'],
    tags: ['Vegan', 'Paleo', 'Keto']
  },
  {
    id: 7,
    name: 'Rice Cakes',
    brand: 'Light Bites',
    imageURL: 'https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=300&h=300&fit=crop',
    nutritionalInfo: {
      calories: 35,
      sugar: 0,
      fiber: 1,
      sodium: 20,
      protein: 1,
      fat: 0
    },
    ingredients: ['Brown Rice', 'Salt'],
    tags: ['Gluten-Free', 'Vegan']
  },
  {
    id: 8,
    name: 'Fruit Leather',
    brand: 'Pure Fruit',
    imageURL: 'https://images.unsplash.com/photo-1571740519099-7a1b4e3a6a0f?w=300&h=300&fit=crop',
    nutritionalInfo: {
      calories: 60,
      sugar: 11,
      fiber: 2,
      sodium: 0,
      protein: 0,
      fat: 0
    },
    ingredients: ['Organic Strawberries', 'Organic Apples'],
    tags: ['Organic', 'Vegan', 'Gluten-Free']
  }
]

export const mockStores = [
  {
    id: 1,
    name: 'Whole Foods Market',
    address: '123 Health Street, Downtown',
    distance: 0.3,
    hours: 'Open until 10 PM',
    phone: '(555) 123-4567'
  },
  {
    id: 2,
    name: 'Fresh Market Co.',
    address: '456 Organic Ave, Midtown',
    distance: 0.7,
    hours: 'Open until 9 PM',
    phone: '(555) 234-5678'
  },
  {
    id: 3,
    name: 'Corner Grocery',
    address: '789 Main St, Uptown',
    distance: 1.2,
    hours: 'Open 24 hours',
    phone: '(555) 345-6789'
  },
  {
    id: 4,
    name: 'Natural Foods Plus',
    address: '321 Green Blvd, Westside',
    distance: 1.5,
    hours: 'Open until 8 PM',
    phone: '(555) 456-7890'
  },
  {
    id: 5,
    name: 'Quick Stop Market',
    address: '654 Express Lane, Eastside',
    distance: 2.1,
    hours: 'Open until 11 PM',
    phone: '(555) 567-8901'
  }
]