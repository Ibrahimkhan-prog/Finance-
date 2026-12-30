import QuoteForm from "@/components/quote/QuoteForm";

const STEPS = [
  { title: "Pick your vehicle", text: "Choose the type of vehicle you want to cover." },
  { title: "Review options", text: "A real service would show coverage options here." },
  { title: "Apply and track", text: "Follow the sample application on the tracking page." },
];

export default function Home() {
  return (
    <>
      <section className="bg-[#FAF7F2]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 lg:grid-cols-2 lg:px-8">
          <div>
            <h1 className="font-display text-4xl font-bold leading-tight text-slate-900 sm:text-6xl">
              Car Insurance, <span className="gradient-text">Made Simple</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg text-slate-500">
              A sample car insurance website showing how a quote and application flow could work.
            </p>
          </div>
          <QuoteForm />
        </div>
      </section>

      <section className="bg-white px-4 py-20">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
          {STEPS.map((step, i) => (
            <div key={step.title} className="rounded-2xl border border-slate-100 p-8">
              <p className="text-xs font-semibold uppercase tracking-widest text-amber-600">Step {i + 1}</p>
              <h2 className="font-display mt-2 text-xl font-bold text-slate-900">{step.title}</h2>
              <p className="mt-2 text-sm text-slate-500">{step.text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
