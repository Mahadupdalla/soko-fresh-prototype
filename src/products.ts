import type { Product } from './types'

// Sample data with made-up prices. The real app would load this from a server.
export const products: Product[] = [
  { id: 1, name: 'Tomatoes', unit: '1 kg', price: 120, colour: '#b3261e' },
  { id: 2, name: 'Red onions', unit: '1 kg', price: 100, colour: '#7b2d5b' },
  { id: 3, name: 'Sukuma wiki', unit: 'bunch', price: 20, colour: '#1f6f43' },
  { id: 4, name: 'Spinach', unit: 'bunch', price: 30, colour: '#2e7d32' },
  { id: 5, name: 'Potatoes', unit: '2 kg', price: 180, colour: '#7a5a2b' },
  { id: 6, name: 'Carrots', unit: '1 kg', price: 90, colour: '#b85c00' },
  { id: 7, name: 'Ripe bananas', unit: 'bunch of 6', price: 80, colour: '#8a6d00' },
  { id: 8, name: 'Avocados', unit: '3 pieces', price: 100, colour: '#3f6b2a' },
]
