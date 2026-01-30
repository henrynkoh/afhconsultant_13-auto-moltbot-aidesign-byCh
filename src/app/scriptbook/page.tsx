const scripts = [
  {
    topic: '치수 질문',
    script:
      'This dimension is shown here, measured on site, and complies with WAC minimum requirements.',
  },
  {
    topic: '애매한 영역 지적',
    script: 'To avoid ambiguity, we added this clarification note.',
  },
  {
    topic: '접근성 질문',
    script: 'We assumed potential wheelchair use and designed conservatively.',
  },
  {
    topic: 'Ramp 질문',
    script: 'The slope is calculated at 1:12 with a ___ inch rise.',
  },
  {
    topic: '추가 요청 대응',
    script: 'We can revise this sheet without changing the overall layout.',
  },
]

export default function ScriptbookPage() {
  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold text-slate-900">Inspector Question Response Scriptbook</h1>
      <p className="text-slate-600">
        Consultant scripts for answering inspector questions calmly and by reference to the plan and WAC. Consultant role = explainer, not defender.
      </p>

      <section className="card">
        <h2 className="text-lg font-semibold text-sky-700">Scripts</h2>
        <ul className="mt-4 space-y-4">
          {scripts.map(({ topic, script }, i) => (
            <li key={i} className="rounded border border-slate-200 bg-slate-50 p-4">
              <h3 className="font-medium text-slate-800">{topic}</h3>
              <p className="mt-2 text-slate-700">&quot;{script}&quot;</p>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-slate-600">
          컨설턴트는 ‘설명자’이지 ‘방어자’가 아니다.
        </p>
      </section>
    </div>
  )
}
