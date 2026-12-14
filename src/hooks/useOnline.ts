import { useSyncExternalStore } from 'react'

// Tell React to look again whenever the browser reports a change.
function subscribe(onChange: () => void) {
  window.addEventListener('online', onChange)
  window.addEventListener('offline', onChange)
  return () => {
    window.removeEventListener('online', onChange)
    window.removeEventListener('offline', onChange)
  }
}

/**
  true while the phone has a network connection.
  In the prototype this reads the browser's navigator.onLine.
  Under Capacitor it would use the Network plugin instead.
  Note: "online" only means connected to a network, not that the
  internet is fast or that our server can be reached.
*/
export function useOnline(): boolean {
  return useSyncExternalStore(subscribe, () => navigator.onLine)
}
