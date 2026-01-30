const scripts = [
  { cmd: 'moltbot onboard --install-daemon', desc: 'Guided setup; install Gateway (launchd/systemd)' },
  { cmd: 'moltbot onboard --yes', desc: 'Headless project init' },
  { cmd: 'moltbot gateway --port 18789 --verbose', desc: 'Run Gateway (WebSocket control plane)' },
  { cmd: 'moltbot channels login', desc: 'Pair channels (e.g. WhatsApp QR)' },
  { cmd: 'moltbot message send --to +15555550123 --message "Hello"', desc: 'Send test message' },
  { cmd: 'moltbot agent --message "Generate AFH floor plan"', desc: 'Design Agent: generate plan' },
  { cmd: 'moltbot agent --message "Run WABO AFH checklist" --thinking high', desc: 'Design Agent: run checklist' },
  { cmd: 'moltbot doctor', desc: 'Health checks' },
  { cmd: 'moltbot doctor --repair --force', desc: 'Repair common issues' },
  { cmd: 'moltbot status --all', desc: 'Gateway & agent snapshot' },
  { cmd: 'moltbot models status', desc: 'Provider auth & model availability' },
  { cmd: 'moltbot logs --follow', desc: 'Tail gateway logs' },
  { cmd: 'moltbot config', desc: 'Interactive config wizard (~/.clawdbot/moltbot.json)' },
  { cmd: 'CLAWDBOT_CONFIG_PATH=~/.clawdbot/a.json moltbot gateway --port 19001', desc: 'City-specific config (e.g. Centralia vs Lacey)' },
]

export default function MoltbotPage() {
  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold text-slate-900">Moltbot / Clawdbot Scripts</h1>
      <p className="text-slate-600">
        Top 10+ CLI commands for AFH Design Agent and paperwork automation. Prerequisite: Node ≥ 22.
        Install: <code className="rounded bg-slate-200 px-1">npm install -g moltbot@latest</code> or run from source with pnpm.
      </p>

      <section className="card">
        <h2 className="text-lg font-semibold text-sky-700">Essential Commands</h2>
        <div className="mt-4 space-y-3">
          {scripts.map(({ cmd, desc }, i) => (
            <div key={i} className="flex flex-col gap-1 rounded border border-slate-200 bg-slate-50 p-3 sm:flex-row sm:items-center sm:justify-between">
              <code className="text-sm text-slate-800 break-all">{cmd}</code>
              <span className="text-sm text-slate-600 sm:ml-4 sm:text-right">{desc}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="card">
        <h2 className="text-lg font-semibold text-sky-700">Design Agent Integration</h2>
        <ul className="mt-2 list-inside list-disc text-slate-700">
          <li>Create DesignReview: <code>moltbot agent --message &quot;Create a DesignReview for project CENT-2026-001. City=Centralia. Use attached floorplan and dimensions. Output JSON per DesignReview schema.&quot;</code></li>
          <li>Inspector simulation: <code>moltbot agent --message &quot;Act as WABO-trained reviewer. Review DesignReview and add missing FAIL items. Return updated DesignReview JSON.&quot;</code></li>
          <li>Generate questions: <code>moltbot agent --message &quot;Convert each finding in DesignReview.findings into 1–2 multiple-choice questions per QuestionItem schema. Return array of QuestionItem JSON.&quot;</code></li>
        </ul>
        <p className="mt-2 text-sm text-slate-600">
          Then POST to <code>/api/questionbank/import</code> with the QuestionItem array.
        </p>
      </section>
    </div>
  )
}
