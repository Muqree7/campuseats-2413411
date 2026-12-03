import { describe, it, expect, beforeEach } from 'vitest'
import {
  categoryStorageKey,
  filterByCategory,
  loadSavedCategory,
  saveCategory,
} from '../features.js'

const sampleItems = [
  { id: '1', name: 'Nasi Lemak Ayam', category: 'Rice', price: 7.5, available: true },
  { id: '2', name: 'Teh Tarik', category: 'Drinks', price: 2.5, available: true },
  { id: '3', name: 'Nasi Goreng Kampung', category: 'Rice', price: 8.0, available: true },
]

describe('filterByCategory', () => {
  it('returns all items when category is All or empty', () => {
    expect(filterByCategory(sampleItems, 'All')).toHaveLength(3)
    expect(filterByCategory(sampleItems, '')).toHaveLength(3)
  })

  it('filters matching items case-insensitively', () => {
    const result = filterByCategory(sampleItems, 'rice')
    expect(result.map((i) => i.id)).toEqual(['1', '3'])
  })

  it('returns an empty array when no items match', () => {
    expect(filterByCategory(sampleItems, 'Desserts')).toEqual([])
  })
})

describe('category localStorage persistence', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('uses ce-category-<uid> and isolates users', () => {
    expect(categoryStorageKey('user-123')).toBe('ce-category-user-123')
    expect(categoryStorageKey(null)).toBe('ce-category-guest')

    saveCategory('user-123', 'Drinks')
    saveCategory('user-456', 'Rice')

    expect(loadSavedCategory('user-123')).toBe('Drinks')
    expect(loadSavedCategory('user-456')).toBe('Rice')
    expect(loadSavedCategory(null)).toBe('All')
  })
})