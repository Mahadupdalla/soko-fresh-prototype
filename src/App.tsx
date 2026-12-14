import { useEffect, useState } from 'react'
import type { Basket, Screen } from './types'
import { products } from './products'
import { addOne, countItems, loadBasket, removeOne, saveBasket } from './basket'
import ShopScreen from './components/ShopScreen'
import BasketScreen from './components/BasketScreen'
import BottomNav from './components/BottomNav'

function App() {
  const [screen, setScreen] = useState<Screen>('shop')
  // loadBasket runs once, on the first render
  const [basket, setBasket] = useState<Basket>(loadBasket)

  // Save after every change, so nothing is lost if the phone kills the app.
  useEffect(() => {
    saveBasket(basket)
  }, [basket])

  const handleAdd = (productId: number) => setBasket(addOne(basket, productId))
  const handleRemove = (productId: number) => setBasket(removeOne(basket, productId))

  return (
    <div className="app">
      <header className="app-header">
        <h1>Soko Fresh</h1>
      </header>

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
        {screen === 'checkout' && <p>Checkout comes next.</p>}
        {screen === 'order' && <p>No order yet.</p>}
      </main>

      <BottomNav current={screen} basketCount={countItems(basket)} onChange={setScreen} />
    </div>
  )
}

export default App
