import type { Basket, Product } from '../types'
import { DELIVERY_FEE, formatKES, subtotal } from '../basket'
import QuantityControl from './QuantityControl'

interface Props {
  products: Product[]
  basket: Basket
  onAdd: (productId: number) => void
  onRemove: (productId: number) => void
  onGoToShop: () => void
  onCheckout: () => void
}

function BasketScreen({ products, basket, onAdd, onRemove, onGoToShop, onCheckout }: Props) {
  const chosen = products.filter((product) => (basket[product.id] ?? 0) > 0)
  const itemsTotal = subtotal(basket, products)

  if (chosen.length === 0) {
    return (
      <section>
        <h2>Your basket</h2>
        <p>Your basket is empty.</p>
        <button type="button" className="button" onClick={onGoToShop}>
          Go to the shop
        </button>
      </section>
    )
  }

  return (
    <section>
      <h2>Your basket</h2>

      <ul className="product-list">
        {chosen.map((product) => (
          <li key={product.id} className="product-row">
            <div className="product-text">
              <h3>{product.name}</h3>
              <p>
                {basket[product.id]} × {formatKES(product.price)} ={' '}
                <strong>{formatKES(product.price * basket[product.id])}</strong>
              </p>
            </div>
            <QuantityControl
              productName={product.name}
              quantity={basket[product.id]}
              onAdd={() => onAdd(product.id)}
              onRemove={() => onRemove(product.id)}
            />
          </li>
        ))}
      </ul>

      <dl className="totals">
        <div>
          <dt>Items</dt>
          <dd>{formatKES(itemsTotal)}</dd>
        </div>
        <div>
          <dt>Delivery</dt>
          <dd>{formatKES(DELIVERY_FEE)}</dd>
        </div>
        <div className="totals-final">
          <dt>Total</dt>
          <dd>{formatKES(itemsTotal + DELIVERY_FEE)}</dd>
        </div>
      </dl>

      <button type="button" className="button button-wide" onClick={onCheckout}>
        Go to checkout
      </button>
    </section>
  )
}

export default BasketScreen
