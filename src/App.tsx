import { useEffect, useState } from 'react'
import type { Basket, Order, Screen } from './types'
import { products } from './products'
import {
  DELIVERY_FEE,
  addOne,
  countItems,
  loadBasket,
  removeOne,
  saveBasket,
  subtotal,
} from './basket'
import ShopScreen from './components/ShopScreen'
import BasketScreen from './components/BasketScreen'
import CheckoutScreen from './components/CheckoutScreen'
import OrderScreen from './components/OrderScreen'
import BottomNav from './components/BottomNav'
import { useOnline } from './hooks/useOnline'

function App() {
  const [screen, setScreen] = useState<Screen>('shop')
  // loadBasket runs once, on the first render
  const [basket, setBasket] = useState<Basket>(loadBasket)
  const [order, setOrder] = useState<Order | null>(null)
  const online = useOnline()

  // Save after every change, so nothing is lost if the phone kills the app.
  useEffect(() => {
    saveBasket(basket)
  }, [basket])

  const handleAdd = (productId: number) => setBasket(addOne(basket, productId))
  const handleRemove = (productId: number) => setBasket(removeOne(basket, productId))

  const total = subtotal(basket, products) + DELIVERY_FEE

  function handlePlaceOrder(details: Omit<Order, 'number' | 'total'>) {
    // A made-up order number. A real server would create it.
    const number = `SF-${String(Date.now()).slice(-5)}`
    setOrder({ ...details, number, total })
    setBasket({})
    setScreen('order')
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Soko Fresh</h1>
      </header>

      {/* Shown as soon as the network is lost, and removed when it is back. */}
      {!online && (
        <p className="offline-banner" role="status">
          You are offline. You can still fill your basket. Placing an order needs
          a connection.
        </p>
      )}

      <main className="app-main">
        {screen === 'shop' && (
          <ShopScreen
            products={products}
            basket={basket}
            onAdd={handleAdd}
            onRemove={handleRemove}
          />
        )}
        {screen === 'basket' && (
          <BasketScreen
            products={products}
            basket={basket}
            onAdd={handleAdd}
            onRemove={handleRemove}
            onGoToShop={() => setScreen('shop')}
            onCheckout={() => setScreen('checkout')}
          />
        )}
        {screen === 'checkout' && (
          <CheckoutScreen
            total={total}
            online={online}
            onBack={() => setScreen('basket')}
            onPlaceOrder={handlePlaceOrder}
          />
        )}
        {screen === 'order' && (
          <OrderScreen order={order} onGoToShop={() => setScreen('shop')} />
        )}
      </main>

      <BottomNav current={screen} basketCount={countItems(basket)} onChange={setScreen} />
    </div>
  )
}

export default App
