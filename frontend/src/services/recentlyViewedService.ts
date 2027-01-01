import type { RecentlyViewedEntry } from '../types/product'

export const RECENTLY_VIEWED_LIMIT = 8
const STORAGE_KEY = 'semfa:recently-viewed:v1'

export interface KeyValueStorage {
  getItem(key: string): string | null
  setItem(key: string, value: string): void
}

function createMemoryStorage(): KeyValueStorage {
  const map = new Map<string, string>()
  return {
    getItem: (key) => map.get(key) ?? null,
    setItem: (key, value) => map.set(key, value),
  }
}

function resolveStorage(): KeyValueStorage | undefined {
  if (typeof window === 'undefined') return undefined
  try {
    const probeKey = `${STORAGE_KEY}:probe`
    window.localStorage.setItem(probeKey, '1')
    window.localStorage.removeItem(probeKey)
    return window.localStorage
  } catch {
    return createMemoryStorage()
  }
}

function isValidEntry(value: unknown): value is RecentlyViewedEntry {
  if (typeof value !== 'object' || value === null) return false
  const entry = value as Partial<RecentlyViewedEntry>
  return (
    typeof entry.slug === 'string' &&
    entry.slug.length > 0 &&
    typeof entry.name === 'string' &&
    typeof entry.price === 'string' &&
    typeof entry.image === 'string' &&
    typeof entry.imageAlt === 'string'
  )
}

export function loadRecentlyViewed(storage?: KeyValueStorage): RecentlyViewedEntry[] {
  const store = storage ?? resolveStorage()
  if (!store) return []
  try {
    const raw = store.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    const seen = new Set<string>()
    return parsed
      .filter(isValidEntry)
      .filter((entry) => {
        if (seen.has(entry.slug)) return false
        seen.add(entry.slug)
        return true
      })
      .slice(0, RECENTLY_VIEWED_LIMIT)
  } catch {
    return []
  }
}

export function persistRecentlyViewed(entries: RecentlyViewedEntry[], storage?: KeyValueStorage): void {
  const store = storage ?? resolveStorage()
  if (!store) return
  try {
    store.setItem(STORAGE_KEY, JSON.stringify(entries.slice(0, RECENTLY_VIEWED_LIMIT)))
  } catch {
    // Persistence is best-effort; malformed or full storage must never break the page.
  }
}
