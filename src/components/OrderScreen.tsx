import type { Order } from '../types'
import { formatKES } from '../basket'

interface Props {
  order: Order | null
  onGoToShop: () => void
}

const steps = ['Order received', 'Being packed', 'Rider on the way', 'Delivered']

function OrderScreen({ order, onGoToShop }: Props) {
  if (order === null) {
    return (
      <section>
        <h2>My order</h2>
        <p>You have not placed an order yet.</p>
        <button type="button" className="button" onClick={onGoToShop}>
          Go to the shop
        </button>
      </section>
    )
  }

  return (
    <section>
      <h2>Thank you, {order.customerName}!</h2>
      <p>
        Order <strong>{order.number}</strong>, total <strong>{formatKES(order.total)}</strong>.
      </p>

      {/* The prototype has no server, so the order always stays on step 1. */}
      <ol className="steps">
        {steps.map((step, index) => (
          <li key={step} className={index === 0 ? 'step step-done' : 'step'}>
            {step}
            {index === 0 && <span className="visually-hidden"> (done)</span>}
          </li>
        ))}
      </ol>

      <dl className="totals">
        <div>
          <dt>Deliver to</dt>
          <dd>{order.landmark}</dd>
        </div>
        <div>
          <dt>Phone</dt>
          <dd>{order.phone}</dd>
        </div>
        <div>
          <dt>Location pin</dt>
          <dd>
            {order.coordinates
              ? `${order.coordinates.latitude.toFixed(4)}, ${order.coordinates.longitude.toFixed(4)}`
              : 'Not shared'}
          </dd>
        </div>
      </dl>

      <p className="hint">
        In the finished app a notification tells you when the rider sets off. This
        prototype does not send the order anywhere.
      </p>

      <button type="button" className="button button-wide" onClick={onGoToShop}>
        Back to the shop
      </button>
    </section>
  )
}

export default OrderScreen
