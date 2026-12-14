export interface Product {
  id: number
  name: string
  /** What one unit is, for example "1 kg" or "bunch" */
  unit: string
  /** Price of one unit in Kenyan shillings */
  price: number
  /** Background colour of the round icon */
  colour: string
}

/** Product id -> how many units are in the basket */
export type Basket = Record<number, number>

export interface Coordinates {
  latitude: number
  longitude: number
}

export interface Order {
  number: string
  customerName: string
  phone: string
  landmark: string
  /** Only set if the customer shared their position */
  coordinates?: Coordinates
  total: number
}

export type Screen = 'shop' | 'basket' | 'checkout' | 'order'
