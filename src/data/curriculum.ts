export type Phase = 'A' | 'B' | 'C' | 'D' | 'E'

export interface ModuleItem {
  id: string
  phase: Phase
  phaseLabel: string
  title: string
  shortDesc: string
  topics: string[]
  examTip?: string
}

export const curriculumModules: ModuleItem[] = [
  {
    id: 'm1',
    phase: 'A',
    phaseLabel: 'Foundations (이해)',
    title: 'AFH 규제 구조 한눈에 보기',
    shortDesc: 'WAC 388-76, RCS vs City vs Building Official vs WABO',
    topics: [
      'WAC 388-76 구조',
      'RCS vs City vs Building Official vs WABO',
      '"Permit 합격"과 "Initial Inspection 합격"의 차이',
    ],
    examTip: 'Q: WABO inspector가 보는 핵심은? → 정답: 구조 안전 + 생명 안전 + 피난 동선',
  },
  {
    id: 'm2',
    phase: 'A',
    phaseLabel: 'Foundations (이해)',
    title: 'AFH Initial Inspection Preparation Checklist 완전 해부',
    shortDesc: '구조 / Fire-Life-Safety / Accessibility / Room Standard',
    topics: [
      '구조 / Fire-Life-Safety / Accessibility / Room Standard',
      'Inspector 실제 질문 패턴',
      '"서류 OK, 현장 FAIL" 사례 분석',
    ],
  },
  {
    id: 'm3',
    phase: 'B',
    phaseLabel: 'AI System Setup (핵심 70%)',
    title: 'Moltbot / Clawdbot 아키텍처 이해',
    shortDesc: 'Gateway, Agent / Channel / Model',
    topics: [
      'Gateway 구조',
      'Agent / Channel / Model 역할',
      '왜 디자인 자동화에 Moltbot이 적합한가',
    ],
  },
  {
    id: 'm4',
    phase: 'B',
    phaseLabel: 'AI System Setup (핵심 70%)',
    title: '필수 Moltbot 환경 세팅 (실습)',
    shortDesc: 'onboard, gateway, models status, doctor',
    topics: [
      'moltbot onboard --install-daemon',
      'moltbot gateway --port 18789',
      'moltbot models status, moltbot doctor --deep',
      'Centralia / Lacey / Olympia / Tumwater / Chehalis 템플릿화',
    ],
  },
  {
    id: 'm5',
    phase: 'B',
    phaseLabel: 'AI System Setup (핵심 70%)',
    title: 'Top 10 Moltbot / Clawdbot 실전 스크립트 (필수 암기)',
    shortDesc: '프로젝트 초기화, 설계 Agent, 체크리스트, doctor, logs',
    topics: [
      'moltbot onboard --yes',
      'moltbot agent --message "Generate AFH floor plan"',
      'moltbot agent --message "Run WABO AFH checklist"',
      'moltbot doctor --repair, moltbot logs --follow',
      'moltbot models status, moltbot status --all',
      'CLAWDBOT_CONFIG_PATH 도시별 분리',
    ],
  },
  {
    id: 'm6',
    phase: 'C',
    phaseLabel: 'AI 도면 자동화 (본 과정의 핵심)',
    title: 'Design Agent 설계 원리',
    shortDesc: '입력: 2D floor plan, 실측 dimension, Lot/zoning → 출력: AFH compliant plan',
    topics: [
      '입력: 기존 2D floor plan, 실측 dimension, Lot/zoning',
      '출력: AFH compliant floor plan, Egress/Ramp/Door/Bedroom clearances',
      'City Permit 제출용 PDF',
    ],
  },
  {
    id: 'm7',
    phase: 'C',
    phaseLabel: 'AI 도면 자동화 (본 과정의 핵심)',
    title: '2D → 3D 자동 변환 파이프라인',
    shortDesc: 'nano banana / Google AI — 규정 검증용, 제출용 아님',
    topics: [
      'nano banana (Google AI 계열) 또는 유사 도구',
      '목적: 미적 렌더링 ❌ / 규정 충족 ⭕',
      'City는 3D 예쁨이 아니라 치수·동선·규정을 본다',
    ],
  },
  {
    id: 'm8',
    phase: 'C',
    phaseLabel: 'AI 도면 자동화 (본 과정의 핵심)',
    title: 'WABO 기준 자동 검증 로직',
    shortDesc: '침실 최소 면적, 화재 경로, Ramp slope 1:12, Bathroom 접근성',
    topics: [
      '침실 최소 면적',
      '화재 경로, Egress',
      'Ramp slope (1:12)',
      'Bathroom 접근성',
      'Moltbot이 FAIL 항목만 리포트',
    ],
  },
  {
    id: 'm9',
    phase: 'D',
    phaseLabel: 'Paperwork Automation',
    title: 'Permit 서류 자동 생성',
    shortDesc: 'Floor plan, Site plan, AFH Narrative, Code justification memo',
    topics: ['Floor plan', 'Site plan', 'AFH Narrative', 'Code justification memo'],
  },
  {
    id: 'm10',
    phase: 'D',
    phaseLabel: 'Paperwork Automation',
    title: 'Initial Inspection Binder 자동화',
    shortDesc: 'Checklist, Label list, Mock Q&A, Photo checklist',
    topics: ['Checklist', 'Label list', 'Mock Q&A', 'Photo checklist'],
  },
  {
    id: 'm11',
    phase: 'E',
    phaseLabel: 'Consultant Training & Certification',
    title: 'Inspector 질문 유형 분석',
    shortDesc: '규정 직접 질문, 시나리오 질문, 함정 질문',
    topics: [
      '규정 직접 질문',
      '시나리오 질문',
      '함정 질문',
      '정답 선택: WAC → Life Safety → Resident Outcome',
    ],
  },
  {
    id: 'm12',
    phase: 'E',
    phaseLabel: 'Consultant Training & Certification',
    title: 'Top 100 AFH Admin Training Questions (구조)',
    shortDesc: 'AFH 구조·도면 25, Fire & Egress 20, Accessibility 15, Permit 20, Inspection 20',
    topics: [
      'AFH 구조·도면 25문항',
      'Fire & Egress 20문항',
      'Accessibility 15문항',
      'Permit 서류 20문항',
      'Inspection 대응 20문항',
    ],
  },
  {
    id: 'm13',
    phase: 'E',
    phaseLabel: 'Consultant Training & Certification',
    title: '실전 Mock Inspection 시뮬레이션',
    shortDesc: 'AI Inspector 역할, FAIL 시 재설계 자동 반복, 첫 Inspection PASS 목표',
    topics: [
      'AI Inspector 역할 수행',
      'FAIL 시 재설계 자동 반복',
      '"첫 Inspection PASS" 목표',
    ],
  },
]

export const phaseLabels: Record<Phase, string> = {
  A: 'Foundations (이해)',
  B: 'AI System Setup (핵심 70%)',
  C: 'AI 도면 자동화 (본 과정의 핵심)',
  D: 'Paperwork Automation',
  E: 'Consultant Training & Certification',
}
