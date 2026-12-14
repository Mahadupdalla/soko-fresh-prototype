import type { Basket, Product } from '../types'
import { formatKES } from '../basket'
import QuantityControl from './QuantityControl'

interface Props {
  products: Product[]
  basket: Basket
  onAdd: (productId: number) => void
  onRemove: (productId: number) => void
}

function ShopScreen({ products, basket, onAdd, onRemove }: Props) {
  return (
    <section>
      <h2>Fresh today</h2>
      <p className="hint">Delivered by boda boda within Eastleigh.</p>

      <ul className="product-list">
        {products.map((product) => (
          <li key={product.id} className="product-row">
            {/* A coloured circle with the first letter stands in for a photo. */}
            <span
              className="product-icon"
              style={{ background: product.colour }}
              aria-hidden="true"
            >
              {product.name[0]}
            </span>
            <div className="product-text">
              <h3>{product.name}</h3>
              <p>
                {formatKES(product.price)} <span className="hint">/ {product.unit}</span>
              </p>
            </div>
            <QuantityControl
              productName={product.name}
              quantity={basket[product.id] ?? 0}
              onAdd={() => onAdd(product.id)}
              onRemove={() => onRemove(product.id)}
            />
          </li>
        ))}
      </ul>
    </section>
  )
}

export default ShopScreen
