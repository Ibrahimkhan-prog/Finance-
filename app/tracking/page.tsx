const STATUS = [
  { label: "Application received", done: true },
  { label: "Under review", done: true },
  { label: "Policy issued", done: false },
];

export default function Tracking() {
  return (
    <section className="bg-[#FAF7F2] px-4 py-24">
      <div className="mx-auto max-w-xl rounded-3xl bg-white p-8 shadow-xl">
        <h1 className="font-display text-3xl font-bold text-slate-900">Track Application</h1>
        <p className="mt-3 text-slate-500">Sample application DEMO-1001. This is not real data.</p>
        <ul className="mt-6 space-y-4">
          {STATUS.map((s) => (
            <li key={s.label} className="flex items-center gap-3 text-slate-700">
              <span className={`h-4 w-4 rounded-full ${s.done ? "bg-amber-500" : "bg-slate-200"}`} />
              {s.label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
