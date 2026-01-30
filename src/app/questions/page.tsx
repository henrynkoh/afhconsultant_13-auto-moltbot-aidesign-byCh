import Link from 'next/link'
import { questions, sectionOrder } from '@/data/questions'

export default function QuestionsPage() {
  const bySection = sectionOrder.map((s) => ({
    section: s,
    items: questions.filter((q) => q.section === s),
  }))

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold text-slate-900">Top 100 AFH Admin Training Questions</h1>
      <p className="text-slate-600">
        도면·Inspector 시나리오 기반. 정답 선택: WAC → Life Safety → Resident Outcome. Practice and Exam modes in LMS.
      </p>
      <p className="text-sm text-slate-600">
        <Link href="/lms" className="text-sky-600 hover:underline">LMS & Quiz</Link> for interactive practice.
      </p>

      {bySection.map(({ section, items }) => (
        <section key={section} className="card">
          <h2 className="text-lg font-semibold text-sky-700">{section}</h2>
          <ul className="mt-4 space-y-6">
            {items.map((q) => (
              <li key={q.question_id} className="border-b border-slate-100 pb-4 last:border-0">
                <span className="text-sm font-mono text-slate-500">{q.question_id}</span>
                <p className="mt-1 font-medium text-slate-800">{q.stem}</p>
                <ul className="mt-2 list-inside list-disc text-sm text-slate-600">
                  {q.choices.map((c, i) => (
                    <li key={i}>{c}</li>
                  ))}
                </ul>
                <p className="mt-2 text-sm text-green-700">
                  ✅ {q.correct_answer}. {q.explanation}
                </p>
                {q.image_hint && (
                  <p className="mt-1 text-xs text-slate-500">🖼️ {q.image_hint}</p>
                )}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
