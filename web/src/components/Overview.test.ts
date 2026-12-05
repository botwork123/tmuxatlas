import { describe, expect, it } from 'vitest'
import { formatMetric } from './Overview'

describe('Overview metric formatting', () => {
  it('renders missing or invalid telemetry without throwing', () => {
    expect(formatMetric(undefined, 1)).toBe('—')
    expect(formatMetric(null, 1)).toBe('—')
    expect(formatMetric(Number.NaN, 1)).toBe('—')
    expect(formatMetric(12.345, 1)).toBe('12.3')
  })
})
