import {
  masterSystemPrompt,
  inputTemplate,
  outputInstruction,
  cityOverlays,
  inspectorSimulationPrompt,
  targetedRevisionPrompt,
  reVerifyPrompt,
  failCategories,
} from '@/data/designAgent'

export default function DesignAgentPage() {
  const cities = Object.keys(cityOverlays)
  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold text-slate-900">Design Agent</h1>
      <p className="text-slate-600">
        Module 6–7: Design Agent master prompt, input/output templates, city-specific overlays,
        and Inspector FAIL auto-revision loop. Use with Moltbot: moltbot agent --message &quot;...&quot;
      </p>

      <section className="card">
        <h2 className="text-lg font-semibold text-sky-700">Master System Prompt</h2>
        <pre className="mt-2 max-h-64 overflow-auto rounded bg-slate-100 p-4 text-sm whitespace-pre-wrap">
          {masterSystemPrompt}
        </pre>
      </section>

      <section className="card">
        <h2 className="text-lg font-semibold text-sky-700">Input Template (AFH Design Data Packet)</h2>
        <pre className="mt-2 max-h-80 overflow-auto rounded bg-slate-100 p-4 text-sm whitespace-pre-wrap">
          {inputTemplate}
        </pre>
      </section>

      <section className="card">
        <h2 className="text-lg font-semibold text-sky-700">Output Instruction</h2>
        <pre className="mt-2 max-h-64 overflow-auto rounded bg-slate-100 p-4 text-sm whitespace-pre-wrap">
          {outputInstruction}
        </pre>
      </section>

      <section className="card">
        <h2 className="text-lg font-semibold text-sky-700">City Overlays</h2>
        <p className="mt-1 text-sm text-slate-600">
          Append to Master Prompt for city-specific review tendencies.
        </p>
        <div className="mt-4 space-y-4">
          {cities.map((city) => (
            <div key={city} className="rounded border border-slate-200 bg-slate-50 p-3">
              <h3 className="font-medium text-slate-900">{city}</h3>
              <pre className="mt-1 text-sm whitespace-pre-wrap text-slate-700">
                {cityOverlays[city]}
              </pre>
            </div>
          ))}
        </div>
      </section>

      <section className="card">
        <h2 className="text-lg font-semibold text-sky-700">Inspector FAIL Auto-Revision Loop</h2>
        <ul className="mt-2 list-inside list-decimal text-slate-700">
          <li>Initial Design Output → Inspector Simulation → FAIL Item Extraction</li>
          <li>Targeted Revision Prompt → Revised Design → Re-Simulation → PASS or Iterate</li>
        </ul>
        <div className="mt-4 space-y-4">
          <div>
            <h3 className="font-medium text-slate-800">1. Inspector Simulation Prompt</h3>
            <pre className="mt-1 rounded bg-slate-100 p-3 text-sm whitespace-pre-wrap">
              {inspectorSimulationPrompt}
            </pre>
          </div>
          <div>
            <h3 className="font-medium text-slate-800">2. Targeted Revision Prompt</h3>
            <pre className="mt-1 rounded bg-slate-100 p-3 text-sm whitespace-pre-wrap">
              {targetedRevisionPrompt}
            </pre>
          </div>
          <div>
            <h3 className="font-medium text-slate-800">3. Re-Verify Prompt</h3>
            <pre className="mt-1 rounded bg-slate-100 p-3 text-sm whitespace-pre-wrap">
              {reVerifyPrompt}
            </pre>
          </div>
        </div>
        <p className="mt-2 text-sm text-slate-600">
          FAIL categories: {failCategories.join(', ')}
        </p>
      </section>
    </div>
  )
}
