# Tutorial – AFH Consultant Curriculum

Step-by-step walkthrough: run the app, study the curriculum, use Design Agent prompts, take the quiz, and (optionally) call the APIs.

---

## Step 1: Run the app (2 min)

1. Open a terminal in the project folder.
2. Run:
   ```bash
   npm install
   npm run dev
   ```
3. In your browser go to **http://localhost:3000**.
4. You should see the home page and the top navigation (Curriculum, Design Agent, Moltbot, etc.).

---

## Step 2: Go through the curriculum (10 min)

1. Click **Curriculum** in the nav.
2. Read **Phase A (Foundations):**
   - Module 1: AFH 규제 구조 (WAC 388-76, RCS vs City vs WABO).
   - Module 2: Initial Inspection Preparation Checklist (구조, Fire-Life-Safety, Accessibility, Room Standard).
3. Read **Phase B (AI System Setup):**
   - Modules 3–5: Moltbot/Clawdbot 아키텍처, 환경 세팅, Top 10 스크립트.
4. Skim **Phase C (AI 도면 자동화):** Design Agent, 2D→3D, WABO 검증.
5. Skim **Phase D (Paperwork)** and **Phase E (Certification).**

**Goal:** Understand that the course trains consultants to use Design Agent + Moltbot so operators can prepare WABO-ready drawings and pass Initial Inspection.

---

## Step 3: Copy and use Design Agent prompts (5 min)

1. Click **Design Agent** in the nav.
2. **Copy** the **Master System Prompt** (the long text at the top).
3. **Copy** the **Input Template** (project type, city, zoning, dimensions, etc.).
4. **Copy** the **City Overlay** for one city (e.g. Centralia or Olympia).
5. In your own workflow (e.g. Moltbot CLI or another AI tool):
   - Paste Master System Prompt + Input Template.
   - Fill in real or sample data (city, dimensions, bedroom counts).
   - Append the City Overlay.
   - Send as the “system” or “user” message to get an AFH-focused plan/review.

**Goal:** See how the app gives you ready-made prompts for city-specific, WABO-oriented design review.

---

## Step 4: Take the practice quiz (5 min)

1. Click **LMS & Certification** in the nav.
2. Click **Start practice quiz** (or go directly to **/lms/quiz**).
3. Answer the 10 questions (click one choice per question to advance).
4. After the last question, you’ll see:
   - Your score (e.g. 7/10).
   - For each question: your answer, correct answer, and explanation.
5. Click **Try again** to get a new random set of 10 questions.

**Goal:** Experience the Top 100 question bank and how explanations tie to WAC/Inspector logic.

---

## Step 5: Browse Top 100 and FAIL Database (5 min)

1. Click **Top 100 Questions** in the nav.
2. Scroll by section: Bedroom/Space, Egress/Fire, Accessibility, Ramp/Exterior, Documentation, Inspector 대응.
3. Click **FAIL Database** in the nav.
4. Look at the table: City, Category, Inspector Comment, Root Cause, Corrective Action.

**Goal:** Use the questions as study material and the FAIL DB as a “what went wrong and how to fix it” reference.

---

## Step 6: Use Moltbot scripts (optional, 5 min)

1. Click **Moltbot Scripts** in the nav.
2. If you have Moltbot installed (`npm install -g moltbot@latest` or from source):
   - Run `moltbot onboard --yes` (or `moltbot onboard --install-daemon`).
   - Run `moltbot gateway --port 18789 --verbose` in one terminal.
   - In another terminal, run `moltbot agent --message "Generate AFH floor plan for Centralia, 3 bedrooms"`.
3. If you don’t have Moltbot: just read the commands and the Design Agent integration examples on the page.

**Goal:** Connect the app’s Design Agent instructions with real Moltbot commands.

---

## Step 7: Call the APIs (optional, 5 min)

1. **Import questions** (e.g. from a REST client or `curl`):
   ```bash
   curl -X POST http://localhost:3000/api/questionbank/import \
     -H "Content-Type: application/json" \
     -d '[{"question_id":"Q-TEST-1","section":"Bedroom","difficulty":"Medium","stem":"Test?","choices":["A. Yes","B. No"],"correct_answer":"A","explanation":"Test.","tags":[]}]'
   ```
   You should get something like: `{"question_ids":["Q-TEST-1"],"count":1}`.

2. **Log an attempt:**
   ```bash
   curl -X POST http://localhost:3000/api/analytics/attempt \
     -H "Content-Type: application/json" \
     -d '{"question_id":"Q1","correct":true,"tags":["egress"]}'
   ```
   You should get: `{"received":true,"question_id":"Q1","correct":true,"tags":["egress"]}`.

**Goal:** Verify that the question bank import and attempt logging endpoints work for future LMS or Design Agent integration.

---

## Done

You’ve:

- Run the app and opened all main sections.
- Walked the curriculum (Phase A–E).
- Used Design Agent prompts (copy/paste + optional Moltbot).
- Taken the practice quiz and reviewed Top 100 + FAIL DB.
- Optionally run Moltbot commands and called the APIs.

**Next:** Keep the app as a reference; use [Manual](MANUAL.md) for editing content and APIs, and [QUICKSTART](QUICKSTART.md) for a short runbook.
