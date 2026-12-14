import type { Basket, Product } from './types'

export const DELIVERY_FEE = 100

const STORAGE_KEY = 'soko-fresh-basket'

/** A new basket with one more of the product. The old basket is not changed. */
export function addOne(basket: Basket, productId: number): Basket {
  return { ...basket, [productId]: (basket[productId] ?? 0) + 1 }
}

/** A new basket with one less. At zero the product is taken out completely. */
export function removeOne(basket: Basket, productId: number): Basket {
  const quantity = (basket[productId] ?? 0) - 1
  const next = { ...basket }
  if (quantity <= 0) {
    delete next[productId]
  } else {
    next[productId] = quantity
  }
  return next
}

export function countItems(basket: Basket): number {
  return Object.values(basket).reduce((sum, quantity) => sum + quantity, 0)
}

export function subtotal(basket: Basket, products: Product[]): number {
  return products.reduce(
    (sum, product) => sum + product.price * (basket[product.id] ?? 0),
    0,
  )
}

// The basket is kept in localStorage so it survives the app being closed,
// which phones do without warning. Under Capacitor this would become the
// Preferences plugin.
export function loadBasket(): Basket {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? (JSON.parse(saved) as Basket) : {}
  } catch {
    return {}
  }
}

export function saveBasket(basket: Basket): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(basket))
  } catch {
    // Storage can be full or blocked. The basket still works until the app closes.
  }
}

const kesFormat = new Intl.NumberFormat('en-KE')

/** 1250 -> "KES 1,250" */
export function formatKES(amount: number): string {
  return `KES ${kesFormat.format(amount)}`
}
