# AFH Permit & Design Automation Consultant Curriculum

Next.js app that delivers the full curriculum for training consultants/advisors who help operators prepare for **AFH (Adult Family Home) permits and Initial Inspection** in WA, using **Moltbot/Clawdbot** and **Design Agent** to automate drawings and paperwork (WAC, WABO, local cities: Centralia, Lacey, Tumwater, Olympia, Chehalis).

## Purpose

- **~70%** of the app is allocated to **Design Agent + Moltbot** for automatically producing drawings that meet local building inspector requirements (WABO-ready, www.wabo.org).
- **2D → 3D** pipeline (nano banana / Google AI or similar) for DIY permit submission when the user enters basic floor plan and dimension data—no 3rd party architect required.
- **Single complete curriculum** to teach prospective consultant/concierge: what to prepare, how to prepare, and how to use personal AI (clawdbot, moltbot) for AFH Initial Inspection Preparation Checklist and WAC/regulations.
- **Top 100 questions** for AFH admin training (WAC, REC, best practices) with logical answer selection.
- **Design Agent ↔ Question Bank** auto-integration: DesignReview findings → QuestionItem → LMS; attempt analytics → weak-tag remediation.

## Features

- **Curriculum**: 13 modules (Phase A–E): Foundations, AI System Setup, AI 도면 자동화, Paperwork, Certification.
- **Design Agent**: Master system prompt, input/output templates, city overlays (Centralia, Olympia, Lacey, Tumwater, Chehalis), Inspector FAIL auto-revision loop.
- **Moltbot scripts**: Top 10+ CLI commands (onboard, gateway, agent, doctor, status, logs, config, city-specific config).
- **Top 100 questions**: Full Q1–Q100 with sections (Bedroom, Egress, Accessibility, Ramp, Documentation, Inspector 대응), explanations, and image slots.
- **FAIL database**: City-specific FAIL cases (inspector comment, root cause, corrective action).
- **LMS & Certification**: Question bank import API, attempt analytics API, certification levels, practice quiz.
- **Inspector Scriptbook**: Consultant response scripts for dimension, accessibility, ramp, and follow-up questions.

## Documentation

- **[Quick Start](docs/QUICKSTART.md)** – Get running and use main features in under 5 minutes.
- **[Tutorial](docs/TUTORIAL.md)** – Step-by-step: run app, curriculum, Design Agent, quiz, APIs.
- **[Manual](docs/MANUAL.md)** – Full user & admin reference (sections, data locations, API, deployment).
- **Ads & marketing** – [docs/ads/](docs/ads/): Facebook, Instagram, Threads, Blogger, Naver blog, Tistory, WordPress, newsletter, email.

## Commands

- `npm install` – install dependencies
- `npm run dev` – run dev server (http://localhost:3000)
- `npm run build` – production build
- `npm run start` – run production server
- `npm run lint` – run ESLint

## API

- `POST /api/questionbank/import` – body: `QuestionItemLMS[]`; returns `{ question_ids, count }`. Used after Design Agent generates questions from DesignReview findings.
- `POST /api/analytics/attempt` – body: `{ question_id, correct, tags? }`; logs attempt for weak-tag remediation.

## References

- WABO: www.wabo.org
- WAC 388-76 (AFH)
- Moltbot/Clawdbot: `moltbot onboard`, `moltbot gateway`, `moltbot agent`, etc.
- Design Agent schemas: `src/data/schemas.ts` (DesignReview, QuestionItemLMS).
