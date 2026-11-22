import { useState } from 'react'
import { changePickupTime, cancelOrder } from '../services/orders.js'

function OrderActions({ order }) {
  const [pickupTime, setPickupTime] = useState(order.pickupTime ?? '')
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  async function handleUpdateTime(e) {
    e.preventDefault()
    if (!pickupTime.trim()) return
    setSaving(true)
    setError('')
    try {
      await changePickupTime(order.id, pickupTime.trim())
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  async function handleCancel() {
    setSaving(true)
    setError('')
    try {
      await cancelOrder(order.id)
    } catch (err) {
      setError(err.message)
      setSaving(false)
    }
  }

  return (
    <div style={{ marginTop: '0.75rem' }}>
      <form onSubmit={handleUpdateTime} style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
        <input
          type="text"
          value={pickupTime}
          onChange={(e) => setPickupTime(e.target.value)}
          aria-label="Pickup time"
          disabled={saving}
        />
        <button type="submit" className="btn" disabled={saving}>
          Update pickup
        </button>
        <button
          type="button"
          className="btn"
          style={{ color: 'var(--muted)' }}
          onClick={handleCancel}
          disabled={saving}
        >
          Cancel order
        </button>
      </form>
      {error && <p className="field-error" role="alert">{error}</p>}
    </div>
  )
}

export default OrderActions