import { describe, it, expect } from 'vitest'
import { formatBytes, formatDate } from '@/utils/formatters'

describe('formatters', () => {
  it('formats bytes', () => {
    expect(formatBytes(1024)).toBe('1 KB')
  })
  it('formats invalid date gracefully', () => {
    expect(formatDate('nope')).toBe('nope')
  })
})
