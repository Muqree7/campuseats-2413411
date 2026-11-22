import {
  collection,
  doc,
  onSnapshot,
  query,
  where,
  writeBatch,
} from 'firebase/firestore'
import { db } from '../firebase.js'

export function subscribeToVendors(onData, onError) {
  return onSnapshot(
    collection(db, 'vendors'),
    (snapshot) => onData(snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))),
    onError,
  )
}

export function subscribeToVendor(vendorId, onData, onError) {
  return onSnapshot(
    doc(db, 'vendors', vendorId),
    (snap) => onData(snap.exists() ? { id: snap.id, ...snap.data() } : null),
    onError,
  )
}

export function subscribeToMenu(vendorId, category, onData, onError) {
  const menuCol = collection(db, 'vendors', vendorId, 'menu')
  const q =
    category && category !== 'All'
      ? query(menuCol, where('category', '==', category))
      : menuCol

  return onSnapshot(
    q,
    (snapshot) =>
      onData(snapshot.docs.map((d) => ({ id: d.id, vendorId, ...d.data() }))),
    onError,
  )
}

export async function seedDemoData(vendors) {
  const batch = writeBatch(db)

  for (const v of vendors) {
    batch.set(doc(db, 'vendors', v.id), {
      name: v.name,
      location: v.location,
      openHours: v.openHours,
      isOpen: v.isOpen ?? true,
    })

    for (const m of v.menu ?? []) {
      batch.set(doc(db, 'vendors', v.id, 'menu', m.id), {
        name: m.name,
        description: m.description ?? '',
        price: m.price,
        category: m.category,
        available: m.available ?? true,
        popular: m.popular ?? false,
      })
    }
  }

  await batch.commit()
}