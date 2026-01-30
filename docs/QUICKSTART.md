# Quick Start – AFH Consultant Curriculum

Get the app running and use the main features in under 5 minutes.

## 1. Install and run

```bash
cd "AFHconsultant_13(auto moltbot aidesign)byCh"
npm install
npm run dev
```

Open **http://localhost:3000** in your browser.

## 2. Main sections (nav bar)

| Link | What it does |
|------|----------------|
| **Home** | Overview and links to all sections |
| **Curriculum** | 13 modules (Phase A–E): Foundations → AI Setup → Design Agent → Paperwork → Certification |
| **Design Agent** | Master prompt, input/output templates, city overlays, Inspector FAIL auto-revision loop |
| **Moltbot Scripts** | Top 10+ CLI commands for Moltbot/Clawdbot (onboard, gateway, agent, doctor, etc.) |
| **Top 100 Questions** | Full Q1–Q100 by section (Bedroom, Egress, Accessibility, Ramp, Documentation, Inspector 대응) |
| **FAIL Database** | City-specific FAIL cases (Inspector comment, root cause, corrective action) |
| **LMS & Certification** | Certification levels, Design Agent ↔ Question Bank integration, sample DesignReview |
| **Inspector Scriptbook** | Consultant response scripts for inspector Q&A |

## 3. Try the quiz

1. Go to **LMS & Certification**.
2. Click **Start practice quiz** (or go to **/lms/quiz**).
3. Answer 10 random questions from the Top 100.
4. Submit to see score and explanations.

## 4. Use Design Agent prompts (outside the app)

1. Open **Design Agent** in the app.
2. Copy the **Master System Prompt** and **Input Template**.
3. In your Moltbot setup: `moltbot agent --message "…"` with the prompt + your project data (city, dimensions, floor plan description).
4. Append the **City Overlay** for your city (Centralia, Olympia, Lacey, Tumwater, Chehalis).

## 5. APIs (for integration)

- **Import questions:** `POST /api/questionbank/import` with body `QuestionItemLMS[]`.
- **Log attempt:** `POST /api/analytics/attempt` with body `{ question_id, correct, tags? }`.

---

**Next:** [Tutorial](TUTORIAL.md) (step-by-step) · [Manual](MANUAL.md) (full reference)
