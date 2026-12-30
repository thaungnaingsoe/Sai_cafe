import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

function cleanEnv(value) {
  let next = String(value || '').trim()
  for (let i = 0; i < 4; i += 1) {
    if (next.endsWith(',')) next = next.slice(0, -1).trim()
    if (
      (next.startsWith('"') && next.endsWith('"')) ||
      (next.startsWith("'") && next.endsWith("'"))
    ) {
      next = next.slice(1, -1).trim()
    }
  }
  return next
}

function requiredEnv(name) {
  const value = cleanEnv(import.meta.env[name])
  if (!value) {
    throw new Error(`Missing ${name} in .env`)
  }
  return value
}

export let db = null
export let firebaseInitError = null

try {
  const firebaseConfig = {
    apiKey: requiredEnv('VITE_FIREBASE_API_KEY'),
    authDomain: requiredEnv('VITE_FIREBASE_AUTH_DOMAIN'),
    projectId: requiredEnv('VITE_FIREBASE_PROJECT_ID'),
    storageBucket: requiredEnv('VITE_FIREBASE_STORAGE_BUCKET'),
    messagingSenderId: requiredEnv('VITE_FIREBASE_MESSAGING_SENDER_ID'),
    appId: requiredEnv('VITE_FIREBASE_APP_ID'),
  }
  const firebaseApp = initializeApp(firebaseConfig)
  db = getFirestore(firebaseApp)
} catch (error) {
  firebaseInitError = error
}

export function assertFirebase() {
  if (firebaseInitError || !db) {
    throw firebaseInitError || new Error('Firebase is not ready')
  }
}
