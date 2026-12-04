export type RiskClassification = 'LOW' | 'MODERATE' | 'HIGH'

export function calculateRiskScore(likelihood: number, severity: number): number {
  return likelihood * severity
}

export function classifyRisk(score: number): RiskClassification {
  if (score <= 4) return 'LOW'
  if (score <= 12) return 'MODERATE'
  return 'HIGH'
}

export function recommendControls(classification: RiskClassification, hazardType: string): string[] {
  const base = ['Use appropriate PPE', 'Follow good laboratory practice', 'Routine monitoring and housekeeping']
  if (classification === 'LOW') return base
  const moderate = [...base, 'Engineering controls (fume hood / BSC)', 'Written SOP for this procedure', 'Staff training + restricted access']
  if (classification === 'MODERATE') return moderate
  return [
    ...moderate,
    'Containment: BSL-2 / BSL-3 procedures as applicable',
    'Decontamination + waste disposal protocol',
    'Incident reporting + supervisor approval required',
    'Stop work if controls cannot be applied',
    `Hazard-specific control for: ${hazardType}`,
  ]
}

export function assessRisk(likelihood: number, severity: number, hazardType: string) {
  const riskScore = calculateRiskScore(likelihood, severity)
  const classification = classifyRisk(riskScore)
  const controls = recommendControls(classification, hazardType)
  return { riskScore, classification, controls }
}
