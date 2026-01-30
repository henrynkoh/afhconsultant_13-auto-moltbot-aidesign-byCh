import { curriculumModules, phaseLabels } from '@/data/curriculum'

const phaseOrder = ['A', 'B', 'C', 'D', 'E'] as const

export default function CurriculumPage() {
  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold text-slate-900">Curriculum</h1>
      <p className="text-slate-600">
        AFH Permit & Initial Inspection Automation Consultant Certification. Moltbot/Clawdbot +
        Design Agent to produce WABO-ready City Permit drawings and pass Initial Inspection.
      </p>

      {phaseOrder.map((phase) => {
        const modules = curriculumModules.filter((m) => m.phase === phase)
        if (!modules.length) return null
        return (
          <section key={phase} className="card">
            <h2 className="text-lg font-semibold text-sky-700">
              Phase {phase}. {phaseLabels[phase]}
            </h2>
            <ul className="mt-4 space-y-4">
              {modules.map((m) => (
                <li key={m.id} className="border-l-2 border-slate-200 pl-4">
                  <h3 className="font-medium text-slate-900">{m.title}</h3>
                  <p className="text-sm text-slate-600">{m.shortDesc}</p>
                  <ul className="mt-2 list-inside list-disc text-sm text-slate-600">
                    {m.topics.map((t, i) => (
                      <li key={i}>{t}</li>
                    ))}
                  </ul>
                  {m.examTip && (
                    <p className="mt-2 text-sm text-amber-700">📌 {m.examTip}</p>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )
      })}
    </div>
  )
}
