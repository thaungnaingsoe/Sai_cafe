import {
  collection,
  doc,
  getDocs,
  setDoc,
  writeBatch,
} from 'firebase/firestore'
import { MENU_ITEMS } from '../data/menu'
import { assertFirebase, db } from './firebase'

function sortMenu(items) {
  const order = MENU_ITEMS.map((item) => item.id)
  return [...items].sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id))
}

export async function loadMenu() {
  assertFirebase()
  const snapshot = await getDocs(collection(db, 'menu'))

  if (snapshot.empty) {
    const batch = writeBatch(db)
    for (const item of MENU_ITEMS) {
      batch.set(doc(db, 'menu', item.id), item)
    }
    await batch.commit()
    return MENU_ITEMS
  }

  return sortMenu(
    snapshot.docs.map((menuDoc) => ({
      id: menuDoc.id,
      ...menuDoc.data(),
    })),
  )
}

export async function loadOrders() {
  assertFirebase()
  const snapshot = await getDocs(collection(db, 'orders'))
  return snapshot.docs
    .map((orderDoc) => ({
      id: orderDoc.id,
      ...orderDoc.data(),
    }))
    .sort((a, b) => String(b.datetime || '').localeCompare(String(a.datetime || '')))
}

export async function saveOrder(order, nextItems) {
  assertFirebase()
  await setDoc(doc(db, 'orders', order.id), order)

  const batch = writeBatch(db)
  for (const item of nextItems) {
    batch.update(doc(db, 'menu', item.id), { stock: item.stock })
  }
  await batch.commit()
}
