import { useEffect, useState } from 'react'
import { subscribeToMyOrders } from '../services/orders.js'
import { useAuth } from './useAuth.js'

export function useMyOrders() {
  const { user } = useAuth()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const uid = user?.uid

  useEffect(() => {
    if (!uid) {
      setOrders([])
      setLoading(false)
      return
    }
    setLoading(true)
    const unsubscribe = subscribeToMyOrders(
      uid,
      (data) => {
        setOrders(data)
        setLoading(false)
      },
      (err) => {
        setError(err.message)
        setLoading(false)
      },
    )
    return unsubscribe
  }, [uid])

  return { orders, loading, error }
}