import { failDb, failCategories, cities } from '@/data/failDb'

export default function FailDbPage() {
  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold text-slate-900">City FAIL Database</h1>
      <p className="text-slate-600">
        Real FAIL cases for education and Design Agent training. Same data can drive automatic question generation and remediation.
      </p>

      <section className="card overflow-x-auto">
        <h2 className="text-lg font-semibold text-sky-700">FAIL Cases</h2>
        <table className="mt-4 w-full min-w-[640px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50">
              <th className="p-2 text-left font-medium">City</th>
              <th className="p-2 text-left font-medium">Category</th>
              <th className="p-2 text-left font-medium">Inspector Comment</th>
              <th className="p-2 text-left font-medium">Root Cause</th>
              <th className="p-2 text-left font-medium">Corrective Action</th>
            </tr>
          </thead>
          <tbody>
            {failDb.map((row, i) => (
              <tr key={i} className="border-b border-slate-100">
                <td className="p-2">{row.city}</td>
                <td className="p-2">{row.failCategory}</td>
                <td className="p-2">{row.inspectorComment}</td>
                <td className="p-2">{row.rootCause}</td>
                <td className="p-2">{row.correctiveAction}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="card">
        <h2 className="text-lg font-semibold text-sky-700">Categories</h2>
        <p className="mt-1 text-sm text-slate-600">{failCategories.join(', ')}</p>
      </section>
      <section className="card">
        <h2 className="text-lg font-semibold text-sky-700">Cities</h2>
        <p className="mt-1 text-sm text-slate-600">{cities.join(', ')}</p>
      </section>
    </div>
  )
}
