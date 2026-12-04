import { calculateRiskScore, classifyRisk, recommendControls } from './risk-calculator'

describe('risk calculator', () => {
  it('calculates score', () => {
    expect(calculateRiskScore(3, 4)).toBe(12)
  })
  it('classifies low / moderate / high', () => {
    expect(classifyRisk(2)).toBe('LOW')
    expect(classifyRisk(10)).toBe('MODERATE')
    expect(classifyRisk(20)).toBe('HIGH')
  })
  it('recommends more controls for high risk', () => {
    const low = recommendControls('LOW', 'Chemical')
    const high = recommendControls('HIGH', 'Biological')
    expect(high.length).toBeGreaterThan(low.length)
    expect(high.join(' ')).toMatch(/Containment/)
  })
})
