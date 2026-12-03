const STORAGE_PREFIX = 'ce-category-'

export function categoryStorageKey(uid) {
  return `${STORAGE_PREFIX}${uid || 'guest'}`
}

export function loadSavedCategory(uid) {
  try {
    const raw = localStorage.getItem(categoryStorageKey(uid))
    return raw || 'All'
  } catch {
    return 'All'
  }
}

export function saveCategory(uid, category) {
  try {
    localStorage.setItem(categoryStorageKey(uid), category || 'All')
  } catch {
  }
}

export function filterByCategory(items, category) {
  if (!Array.isArray(items)) return []
  const selected = (category || 'All').trim()
  if (!selected || selected.toLowerCase() === 'all') {
    return items
  }
  const target = selected.toLowerCase()
  return items.filter(
    (item) => typeof item?.category === 'string' && item.category.trim().toLowerCase() === target
  )
}