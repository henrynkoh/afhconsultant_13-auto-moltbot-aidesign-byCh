export interface FailCase {
  city: string
  failCategory: string
  inspectorComment: string
  rootCause: string
  correctiveAction: string
}

export const failCategories = [
  'Life Safety',
  'Egress',
  'Accessibility',
  'Dimensional',
  'Documentation',
] as const

export const cities = ['Centralia', 'Olympia', 'Lacey', 'Tumwater', 'Chehalis'] as const

export const failDb: FailCase[] = [
  {
    city: 'Centralia',
    failCategory: 'Egress',
    inspectorComment: 'Exit path unclear',
    rootCause: '화살표 없음',
    correctiveAction: 'Egress 재표시',
  },
  {
    city: 'Olympia',
    failCategory: 'Accessibility',
    inspectorComment: 'Bathroom clearance questionable',
    rootCause: '치수 미표기',
    correctiveAction: '회전반경 수치 추가',
  },
  {
    city: 'Lacey',
    failCategory: 'Documentation',
    inspectorComment: 'Door width not labeled',
    rootCause: '가정치 사용',
    correctiveAction: '실측치 표기',
  },
  {
    city: 'Centralia',
    failCategory: 'Dimensional',
    inspectorComment: 'Bedroom area not calculated',
    rootCause: '면적 계산식 없음',
    correctiveAction: '면적 계산식 추가',
  },
  {
    city: 'Centralia',
    failCategory: 'Egress',
    inspectorComment: 'Ramp slope not shown',
    rootCause: 'Ramp slope 수치 미표기',
    correctiveAction: '1:12 계산식 및 rise/run 명시',
  },
  {
    city: 'Olympia',
    failCategory: 'Accessibility',
    inspectorComment: 'Door clear width marginal',
    rootCause: 'Nominal만 표기, clear width 미표기',
    correctiveAction: 'Clear width 실측 후 명시',
  },
  {
    city: 'Olympia',
    failCategory: 'Documentation',
    inspectorComment: 'Intent understood but not clearly documented',
    rootCause: '의도는 이해하나 명확하지 않음',
    correctiveAction: '넉넉하게 + 설명 추가',
  },
  {
    city: 'Lacey',
    failCategory: 'Documentation',
    inspectorComment: 'Sheet layout confusing',
    rootCause: 'Sheet 구성 복잡',
    correctiveAction: '깔끔·단순·직접 구성',
  },
  {
    city: 'Lacey',
    failCategory: 'Documentation',
    inspectorComment: 'Note missing on detail',
    rootCause: 'Note 누락',
    correctiveAction: '필요 Note 추가',
  },
  {
    city: 'Tumwater',
    failCategory: 'Egress',
    inspectorComment: 'Secondary exit path not labeled',
    rootCause: '제2 출구 경로 미표시',
    correctiveAction: 'Primary/secondary 구분 표시',
  },
  {
    city: 'Chehalis',
    failCategory: 'Life Safety',
    inspectorComment: 'Travel distance to exit excessive',
    rootCause: '출구까지 거리 초과',
    correctiveAction: '경로 단축 또는 추가 출구 검토',
  },
]

export function getFailCasesByCity(city: string): FailCase[] {
  return failDb.filter((f) => f.city === city)
}

export function getFailCasesByCategory(category: string): FailCase[] {
  return failDb.filter((f) => f.failCategory === category)
}
