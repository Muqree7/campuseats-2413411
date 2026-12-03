import {
  collection,
  doc,
  onSnapshot,
  query,
  where,
  addDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  writeBatch,
  serverTimestamp,
} from 'firebase/firestore'
import { db } from '../firebase.js'

const list = (s) => s.docs.map((d) => ({ id: d.id, ...d.data() }))

// Students only see approved stalls (and the rules only allow that query).
export function subscribeToVendors(onData, onError) {
  const q = query(collection(db, 'vendors'), where('approved', '==', true))
  return onSnapshot(q, (s) => onData(list(s)), onError)
}

export function subscribeToVendor(vendorId, onData, onError) {
  return onSnapshot(
    doc(db, 'vendors', vendorId),
    (snap) => onData(snap.exists() ? { id: snap.id, ...snap.data() } : null),
    onError,
  )
}

export function subscribeToMyVendor(uid, onData, onError) {
  const q = query(collection(db, 'vendors'), where('ownerUid', '==', uid))
  return onSnapshot(q, (s) => onData(list(s)[0] ?? null), onError)
}

export function subscribeToPendingVendors(onData, onError) {
  const q = query(collection(db, 'vendors'), where('approved', '==', false))
  return onSnapshot(q, (s) => onData(list(s)), onError)
}

export function applyAsVendor(user, { name, location, openHours }) {
  return addDoc(collection(db, 'vendors'), {
    name,
    location,
    openHours,
    isOpen: false,
    approved: false,
    ownerUid: user.uid,
    createdAt: serverTimestamp(),
  })
}

// Approve the stall AND make its owner a vendor: both or neither.
export async function approveVendor(vendor) {
  const batch = writeBatch(db)
  batch.update(doc(db, 'vendors', vendor.id), { approved: true })
  batch.update(doc(db, 'users', vendor.ownerUid), { role: 'vendor' })
  await batch.commit()
}

export const setVendorOpen = (vendorId, isOpen) =>
  updateDoc(doc(db, 'vendors', vendorId), { isOpen })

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

export async function addMenuItem(vendorId, item) {
  const ref = doc(collection(db, 'vendors', vendorId, 'menu'))
  await setDoc(ref, {
    ...item,
    photoUrl: item.photoUrl || null,
    available: true,
    popular: item.popular ?? false,
  })
}

export const setItemAvailable = (vendorId, itemId, available) =>
  updateDoc(doc(db, 'vendors', vendorId, 'menu', itemId), { available })

export const deleteMenuItem = (vendorId, itemId) =>
  deleteDoc(doc(db, 'vendors', vendorId, 'menu', itemId))

export async function seedDemoData(vendors) {
  const batch = writeBatch(db)

  for (const v of vendors) {
    batch.set(doc(db, 'vendors', v.id), {
      name: v.name,
      location: v.location,
      openHours: v.openHours,
      isOpen: v.isOpen ?? true,
      approved: true,
      ownerUid: v.ownerUid ?? null,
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