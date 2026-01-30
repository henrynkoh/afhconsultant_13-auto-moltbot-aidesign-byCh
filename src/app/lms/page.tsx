import Link from 'next/link'
import { designReviewSample } from '@/data/schemas'

export default function LMSPage() {
  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold text-slate-900">LMS & Certification</h1>
      <p className="text-slate-600">
        Question bank auto-import from Design Agent findings, analytics/attempt logging, and certification levels.
      </p>

      <section className="card">
        <h2 className="text-lg font-semibold text-sky-700">Certification Levels</h2>
        <ul className="mt-2 list-inside list-disc text-slate-700">
          <li>Level 1: AFH Permit Design Assistant</li>
          <li>Level 2: AI Design Automation Consultant</li>
          <li>Level 3: Inspector Prep Specialist</li>
        </ul>
      </section>

      <section className="card">
        <h2 className="text-lg font-semibold text-sky-700">LMS Features</h2>
        <ul className="mt-2 list-inside list-disc text-slate-700">
          <li>Modules 1–13 lectures</li>
          <li>Quiz: Top 100 questions (practice / exam mode)</li>
          <li>Design Agent 실습</li>
          <li>Mock Inspection</li>
          <li>Certificate auto-issue</li>
        </ul>
        <p className="mt-2 text-sm text-slate-600">
          Pass criteria: Written 80%, Floor plan practice PASS, Mock Inspection 0 FAIL.
        </p>
      </section>

      <section className="card">
        <h2 className="text-lg font-semibold text-sky-700">Design Agent ↔ Question Bank Integration</h2>
        <p className="mt-1 text-sm text-slate-600">
          DesignReview findings → QuestionItem JSON → POST <code>/api/questionbank/import</code>.
          Attempts → POST <code>/api/analytics/attempt</code> for weak-tag remediation.
        </p>
        <p className="mt-2 text-sm text-slate-600">
          Sample DesignReview (project_id, city, findings):
        </p>
        <pre className="mt-2 max-h-48 overflow-auto rounded bg-slate-100 p-3 text-xs">
          {JSON.stringify(designReviewSample, null, 2)}
        </pre>
      </section>

      <section className="card">
        <h2 className="text-lg font-semibold text-sky-700">Quiz</h2>
        <p className="mt-1 text-slate-600">
          <Link href="/lms/quiz" className="text-sky-600 hover:underline">Start practice quiz</Link> (random subset of Top 100).
        </p>
      </section>
    </div>
  )
}
