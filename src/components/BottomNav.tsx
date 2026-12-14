import type { Screen } from '../types'

interface Props {
  current: Screen
  basketCount: number
  onChange: (screen: Screen) => void
}

/** The tab bar at the bottom, where a thumb reaches it easily. */
function BottomNav({ current, basketCount, onChange }: Props) {
  const tabs: { screen: Screen; label: string }[] = [
    { screen: 'shop', label: 'Shop' },
    { screen: 'basket', label: basketCount > 0 ? `Basket (${basketCount})` : 'Basket' },
    { screen: 'order', label: 'My order' },
  ]

  return (
    <nav className="bottom-nav" aria-label="Main">
      {tabs.map((tab) => {
        // Checkout belongs to the basket tab.
        const active =
          current === tab.screen || (current === 'checkout' && tab.screen === 'basket')
        return (
          <button
            key={tab.screen}
            type="button"
            className={active ? 'nav-tab nav-tab-active' : 'nav-tab'}
            aria-current={active ? 'page' : undefined}
            onClick={() => onChange(tab.screen)}
          >
            {tab.label}
          </button>
        )
      })}
    </nav>
  )
}

export default BottomNav
