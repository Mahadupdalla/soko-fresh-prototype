import { useState } from 'react'
import type { FormEvent } from 'react'
import type { Coordinates } from '../types'
import { formatKES } from '../basket'

interface Props {
  total: number
  online: boolean
  onBack: () => void
  onPlaceOrder: (details: {
    customerName: string
    phone: string
    landmark: string
    coordinates?: Coordinates
  }) => void
}

type LocationState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'found'; coordinates: Coordinates }
  | { status: 'error'; message: string }

// Kenyan mobile numbers: 07xx or 01xx followed by 6 more digits (10 in total).
const KENYAN_MOBILE = /^0[17]\d{8}$/

function CheckoutScreen({ total, online, onBack, onPlaceOrder }: Props) {
  const [customerName, setCustomerName] = useState('')
  const [phone, setPhone] = useState('')
  const [landmark, setLandmark] = useState('')
  const [location, setLocation] = useState<LocationState>({ status: 'idle' })
  const [formError, setFormError] = useState('')

  // In the prototype this is the browser's own location API.
  // Under Capacitor it would be Geolocation.getCurrentPosition() from the plugin.
  function handleUseLocation() {
    if (!('geolocation' in navigator)) {
      setLocation({ status: 'error', message: 'This device cannot share its location.' })
      return
    }

    setLocation({ status: 'loading' })
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          status: 'found',
          coordinates: {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          },
        })
      },
      (error) => {
        // The customer can always say no, so the app must still work without it.
        const message =
          error.code === error.PERMISSION_DENIED
            ? 'Location permission was not given. The landmark below is enough.'
            : 'Could not get your location. The landmark below is enough.'
        setLocation({ status: 'error', message })
      },
      { timeout: 10000 },
    )
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault()

    const cleanPhone = phone.replace(/\s/g, '')
    if (customerName.trim() === '') {
      setFormError('Enter your name.')
      return
    }
    if (!KENYAN_MOBILE.test(cleanPhone)) {
      setFormError('Enter a phone number like 0712 345 678.')
      return
    }
    if (landmark.trim() === '') {
      setFormError('Enter a landmark so the rider can find you.')
      return
    }

    onPlaceOrder({
      customerName: customerName.trim(),
      phone: cleanPhone,
      landmark: landmark.trim(),
      coordinates: location.status === 'found' ? location.coordinates : undefined,
    })
  }

  return (
    <section>
      <h2>Checkout</h2>
      <p className="hint">Pay the rider by M-Pesa or cash when your order arrives.</p>

      <form className="form" onSubmit={handleSubmit} noValidate>
        <label>
          Your name
          <input
            value={customerName}
            onChange={(e) => {
              setCustomerName(e.target.value)
              // the customer is fixing the form, so the old error no longer applies
              setFormError('')
            }}
            autoComplete="name"
          />
        </label>

        <label>
          Phone number
          {/* type="tel" opens the number keypad on a phone */}
          <input
            type="tel"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value)
              // the customer is fixing the form, so the old error no longer applies
              setFormError('')
            }}
            autoComplete="tel"
            placeholder="0712 345 678"
          />
        </label>

        <label>
          Delivery landmark
          <input
            value={landmark}
            onChange={(e) => {
              setLandmark(e.target.value)
              // the customer is fixing the form, so the old error no longer applies
              setFormError('')
            }}
            placeholder="Building, street, what is nearby"
          />
        </label>

        <div className="location-box">
          <button
            type="button"
            className="button button-outline button-wide"
            onClick={handleUseLocation}
            disabled={location.status === 'loading'}
          >
            {location.status === 'loading' ? 'Finding you…' : 'Share my location (optional)'}
          </button>
          <p className="hint">
            Your phone will ask for permission. It is used once, for this delivery only.
          </p>
          {location.status === 'found' && (
            <p className="location-found" role="status">
              Location added: {location.coordinates.latitude.toFixed(4)},{' '}
              {location.coordinates.longitude.toFixed(4)}
            </p>
          )}
          {location.status === 'error' && (
            <p className="form-error" role="status">
              {location.message}
            </p>
          )}
        </div>

        {formError && (
          <p className="form-error" role="alert">
            {formError}
          </p>
        )}

        {/* An order cannot be sent without a connection, so say so instead of failing. */}
        <button type="submit" className="button button-wide" disabled={!online}>
          Place order: {formatKES(total)}
        </button>
        {!online && (
          <p className="hint">You are offline. Your details stay here until you are back online.</p>
        )}
        <button type="button" className="button button-outline button-wide" onClick={onBack}>
          Back to basket
        </button>
      </form>
    </section>
  )
}

export default CheckoutScreen
