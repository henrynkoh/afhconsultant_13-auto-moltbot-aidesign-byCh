# User & Admin Manual – AFH Consultant Curriculum

Full reference for using and maintaining the AFH Permit & Design Automation Consultant curriculum app.

---

## 1. Overview

- **Product:** Next.js web app for AFH (Adult Family Home) permit and Initial Inspection preparation in WA.
- **Audience:** Prospective consultants/advisors/concierges who guide operators through AFH compliance (WAC, WABO, local cities: Centralia, Lacey, Tumwater, Olympia, Chehalis).
- **Core idea:** Use Design Agent + Moltbot to automate ~70% of drawing and paperwork so operators can aim for first-round permit approval and pass Initial Inspection.

---

## 2. Installation & environment

### Requirements

- Node.js 18+ (20+ recommended)
- npm (or pnpm/yarn)

### Install

```bash
npm install
```

### Run

| Command | Purpose |
|--------|--------|
| `npm run dev` | Development server at http://localhost:3000 |
| `npm run build` | Production build |
| `npm run start` | Run production server (after `npm run build`) |
| `npm run lint` | Run ESLint |

### Project layout (important paths)

- `src/app/` – Pages and API routes (App Router)
- `src/data/` – Curriculum, Design Agent prompts, questions, FAIL DB, schemas
- `src/components/` – Shared UI (e.g. Nav)
- `docs/` – Manual, Tutorial, Quick Start, ads

---

## 3. User guide by section

### 3.1 Home

- Entry point; short description and links to Curriculum, Design Agent, Moltbot, Top 100 Questions, FAIL Database, LMS, Inspector Scriptbook.

### 3.2 Curriculum

- **13 modules** in 5 phases:
  - **Phase A:** AFH 규제 구조, Initial Inspection Checklist
  - **Phase B:** Moltbot/Clawdbot 아키텍처, 환경 세팅, Top 10 스크립트
  - **Phase C:** Design Agent 설계, 2D→3D 파이프라인, WABO 검증
  - **Phase D:** Permit 서류, Inspection Binder 자동화
  - **Phase E:** Inspector 질문 유형, Top 100, Mock Inspection
- Data: `src/data/curriculum.ts`. Edit `curriculumModules` and `phaseLabels` to change content.

### 3.3 Design Agent

- **Master System Prompt** – Role and priorities (Life Safety, Egress, Accessibility, etc.).
- **Input Template** – Project type, city, zoning, dimensions, structural limits, AFH intent.
- **Output Instruction** – Deliverables (floor plan, Life Safety sheet, Accessibility, Code summary).
- **City Overlays** – Centralia, Olympia, Lacey, Tumwater, Chehalis (append to master prompt).
- **Inspector FAIL auto-revision loop** – Simulation → FAIL extraction → Targeted revision → Re-verify.
- Data: `src/data/designAgent.ts`. Edit prompts and `cityOverlays` as needed.

### 3.4 Moltbot Scripts

- Top 10+ CLI commands: onboard, gateway, channels login, message send, agent, doctor, status, models status, logs, config, city-specific config.
- Design Agent integration examples (DesignReview creation, Inspector simulation, question generation).
- Content is static in `src/app/moltbot/page.tsx`; edit that file to update.

### 3.5 Top 100 Questions

- **Sections:** Bedroom/Space (20), Egress/Fire (20), Accessibility (15), Ramp/Exterior (15), Documentation (15), Inspector 대응 (15).
- Each item: stem, choices, correct_answer, explanation, difficulty, optional image_slot/hint.
- Data: `src/data/questions.ts`. Edit `buildQuestions()` (arrays s1–s6) to add/change questions.

### 3.6 FAIL Database

- Table: City, Category, Inspector Comment, Root Cause, Corrective Action.
- Categories: Life Safety, Egress, Accessibility, Dimensional, Documentation.
- Data: `src/data/failDb.ts`. Edit `failDb` array to add/change cases.

### 3.7 LMS & Certification

- **Certification levels:** 1 (AFH Permit Design Assistant), 2 (AI Design Automation Consultant), 3 (Inspector Prep Specialist).
- **Design Agent ↔ Question Bank:** DesignReview findings → QuestionItem JSON → `POST /api/questionbank/import`. Sample DesignReview in `src/data/schemas.ts`.
- **Practice quiz:** Link to `/lms/quiz` (10 random questions from Top 100).

### 3.8 Inspector Scriptbook

- Short consultant scripts for: 치수 질문, 애매한 영역 지적, 접근성 질문, Ramp 질문, 추가 요청 대응.
- Content: `src/app/scriptbook/page.tsx`. Edit the `scripts` array to change.

### 3.9 Practice quiz (/lms/quiz)

- Random 10 questions from Top 100.
- Submit to see score and per-question explanation.
- No login; state is in-memory (refresh = new quiz).

---

## 4. API reference (admin/integration)

### POST /api/questionbank/import

- **Body:** JSON array of `QuestionItemLMS` (or `{ items: QuestionItemLMS[] }`).
- **Response:** `{ question_ids: string[], count: number }`.
- **Use:** After Design Agent (or external tool) generates questions from DesignReview findings; import into your question bank.

### POST /api/analytics/attempt

- **Body:** `{ question_id: string, correct: boolean, tags?: string[], user_id?: string }`.
- **Response:** `{ received: true, question_id, correct, tags }`.
- **Use:** Log quiz/exam attempts for analytics and weak-tag remediation (implement persistence and remediation logic as needed).

---

## 5. Admin: changing content

| What | Where |
|------|--------|
| Curriculum modules | `src/data/curriculum.ts` |
| Design Agent prompts & city overlays | `src/data/designAgent.ts` |
| Top 100 questions | `src/data/questions.ts` (buildQuestions) |
| FAIL cases | `src/data/failDb.ts` |
| DesignReview/QuestionItemLMS schemas | `src/data/schemas.ts` |
| Moltbot command list | `src/app/moltbot/page.tsx` |
| Inspector scriptbook | `src/app/scriptbook/page.tsx` |
| Nav links | `src/components/Nav.tsx` |

---

## 6. Deployment

- Build: `npm run build`.
- Run: `npm run start` (or use a process manager / hosting that runs `next start`).
- Set `NODE_ENV=production` in production.
- For static export (if needed later), configure `output: 'export'` in `next.config.js` and run `next build` (some dynamic routes may need adjustment).

---

## 7. References

- WABO: www.wabo.org  
- WAC 388-76 (AFH)  
- Moltbot/Clawdbot: `moltbot onboard`, `moltbot gateway`, `moltbot agent`, etc.  
- Design Agent schemas: `src/data/schemas.ts` (DesignReview, QuestionItemLMS).
