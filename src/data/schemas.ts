/**
 * Design Agent ↔ LMS Question Bank integration schemas.
 * DesignReview = output from Design Agent; QuestionItem = LMS question bank entry.
 */

export interface DesignReviewFinding {
  finding_id: string
  category: string
  severity: 'FAIL' | 'RISK'
  title: string
  inspector_view: string
  evidence?: { sheet?: string; location_hint?: string }
  recommended_fix: string
  tags: string[]
}

export interface DesignReview {
  project: {
    project_id: string
    city: string
    zoning: string
    address?: string
  }
  inputs: {
    floorplan_files: string[]
    measured_dimensions: Record<string, number>
  }
  review_summary: {
    status: 'PASS' | 'FAIL'
    fail_count: number
    risk_count: number
  }
  findings: DesignReviewFinding[]
  revision_actions?: Array<{
    action_id: string
    linked_finding_id: string
    change_description: string
    verification_prompt: string
  }>
}

export interface QuestionItemLMS {
  question_id: string
  city?: string[]
  section: string
  difficulty: 'Easy' | 'Medium' | 'Hard'
  stem: string
  choices: string[]
  correct_answer: string
  explanation: string
  source?: {
    type: 'design_review_finding'
    project_id: string
    finding_id: string
  }
  tags: string[]
  image_slot?: {
    required: boolean
    asset_type: string
    hint?: string
    asset_id?: string
  }
}

export const designReviewSample: DesignReview = {
  project: {
    project_id: 'CENT-2026-001',
    city: 'Centralia',
    zoning: 'R-1',
    address: 'REDACTED',
  },
  inputs: {
    floorplan_files: ['existing_plan.pdf'],
    measured_dimensions: {
      hallway_in: 36,
      door_clear_in: 32,
      bath_turning_in: 60,
      ramp_rise_in: 50,
    },
  },
  review_summary: {
    status: 'FAIL',
    fail_count: 5,
    risk_count: 7,
  },
  findings: [
    {
      finding_id: 'F-001',
      category: 'Egress',
      severity: 'FAIL',
      title: 'Egress path not explicitly marked from Bedroom 2',
      inspector_view: 'Reviewer cannot verify travel path quickly',
      evidence: { sheet: 'A1', location_hint: 'Bedroom 2 → hallway' },
      recommended_fix: 'Add egress arrows starting inside Bedroom 2 and label primary/secondary exits',
      tags: ['egress', 'documentation', 'first_review_risk'],
    },
  ],
}
