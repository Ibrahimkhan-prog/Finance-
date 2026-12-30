import { Car, LifeBuoy, ShieldCheck } from "lucide-react";
import QuoteForm from "@/components/quote/QuoteForm";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";

const COVERAGE = [
  { icon: Car, title: "Liability", text: "Helps pay for damage or injury you cause to others." },
  { icon: ShieldCheck, title: "Collision and Comprehensive", text: "Covers your own car after a crash, theft or weather damage." },
  { icon: LifeBuoy, title: "Roadside Assistance", text: "Help with towing, flat tires and dead batteries." },
];

const FAQ = [
  { q: "What affects the price of car insurance?", a: "Usually your driving record, vehicle, location, mileage and chosen deductible." },
  { q: "What is a deductible?", a: "The part of a claim you pay yourself before the insurer pays the rest." },
  { q: "Can I change my coverage later?", a: "Most policies can be changed during the term. The price may change too." },
];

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
        <h2 className="font-display mb-10 text-center text-3xl font-bold text-slate-900">Coverage Options</h2>
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
          {COVERAGE.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-2xl border border-slate-100 p-8 shadow-sm">
              <Icon className="h-8 w-8 text-amber-600" />
              <h3 className="font-display mt-4 text-xl font-bold text-slate-900">{title}</h3>
              <p className="mt-2 text-sm text-slate-500">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#FAF7F2] px-4 py-20">
        <h2 className="font-display mb-10 text-center text-3xl font-bold text-slate-900">How It Works</h2>
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
          {STEPS.map((step, i) => (
            <div key={step.title} className="rounded-2xl border border-slate-100 bg-white p-8">
              <p className="text-xs font-semibold uppercase tracking-widest text-amber-600">Step {i + 1}</p>
              <h2 className="font-display mt-2 text-xl font-bold text-slate-900">{step.title}</h2>
              <p className="mt-2 text-sm text-slate-500">{step.text}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="bg-white px-4 py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-display mb-8 text-center text-3xl font-bold text-slate-900">Common Questions</h2>
          {FAQ.map((item) => (
            <details key={item.q} className="border-b border-slate-200 py-4">
              <summary className="cursor-pointer font-semibold text-slate-900">{item.q}</summary>
              <p className="mt-2 text-slate-600">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="bg-[#0D1B2A] px-4 py-16 text-center text-white">
        <h2 className="font-display text-3xl font-bold">Ready to See Your Options?</h2>
        <a href={PHONE_HREF} className="mt-6 inline-block rounded-full bg-amber-500 px-8 py-4 font-semibold">
          Call {PHONE_DISPLAY}
        </a>
      </section>
    </>
  );
}
