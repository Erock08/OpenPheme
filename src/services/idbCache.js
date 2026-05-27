// Minimaler IndexedDB-Cache für GDELT-Antworten.
//
// Strategie: In-Memory-Cache (gdelt.js) bleibt die Wahrheit für die TTL-Logik.
// IDB hydratisiert den Memory-Cache beim App-Start (einmaliger async Job)
// und persistiert jeden cacheSet im Hintergrund. Reload-Cache trifft also
// sofort: Daten landen synchron im Memory, bevor die erste Suche feuert.

const DB_NAME = 'openpheme'
// v2 (2026-05-27): wirft den Cache komplett weg, damit Nutzer mit zuvor
// gespeicherten leeren Treffer-Listen aus dem Rate-Limit-Bug eine frische
// Basis bekommen.
const DB_VERSION = 2
const STORE = 'gdelt-cache'

let dbPromise = null

function openDb() {
  if (dbPromise) return dbPromise
  dbPromise = new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB not available'))
      return
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION)
    req.onupgradeneeded = () => {
      const db = req.result
      // Bei jedem Versions-Upgrade alten Store wegwerfen und neu anlegen —
      // einfacher als Migrations-Logik und für einen Cache völlig ok.
      if (db.objectStoreNames.contains(STORE)) {
        db.deleteObjectStore(STORE)
      }
      db.createObjectStore(STORE, { keyPath: 'key' })
    }
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
  return dbPromise
}

// Liefert alle nicht-abgelaufenen Einträge aus IDB.
// Wird einmal beim App-Start aufgerufen, danach lebt der Cache im Speicher.
export async function loadAllFromIdb() {
  try {
    const db = await openDb()
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, 'readonly')
      const store = tx.objectStore(STORE)
      const req = store.getAll()
      req.onsuccess = () => resolve(req.result || [])
      req.onerror = () => reject(req.error)
    })
  } catch {
    return [] // IDB nicht verfügbar (Privatmodus etc.) — silent fallback.
  }
}

// Schreibt einen Eintrag fire-and-forget. Schlägt es fehl, ignorieren wir's.
export async function saveToIdb(key, value, expires) {
  try {
    const db = await openDb()
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, 'readwrite')
      tx.objectStore(STORE).put({ key, value, expires })
      tx.oncomplete = resolve
      tx.onerror = () => reject(tx.error)
    })
  } catch {
    // Storage voll oder IDB nicht erlaubt — kein Drama.
  }
}

// Löscht einen abgelaufenen Eintrag.
export async function deleteFromIdb(key) {
  try {
    const db = await openDb()
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, 'readwrite')
      tx.objectStore(STORE).delete(key)
      tx.oncomplete = resolve
      tx.onerror = () => reject(tx.error)
    })
  } catch {
    // Kein Drama.
  }
}

// Räumt alle Einträge ab — wird vom Reset-Button in Tweaks o. Ä. verwendet.
export async function clearIdb() {
  try {
    const db = await openDb()
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, 'readwrite')
      tx.objectStore(STORE).clear()
      tx.oncomplete = resolve
      tx.onerror = () => reject(tx.error)
    })
  } catch {
    // ignore
  }
}
