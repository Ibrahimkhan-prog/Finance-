import {
  BadgeCheck, ClipboardList, FileText, HandCoins, Handshake, Lock, Phone, UserSearch,
} from "lucide-react";
import QuoteForm from "@/components/quote/QuoteForm";
import { ADVISOR, PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";

const TRUST = [
  { icon: BadgeCheck, title: "Licensed Advisor", text: "Advice from a licensed insurance advisor." },
  { icon: Handshake, title: "Independent", text: "Recommendations based on your needs, not one company." },
  { icon: Lock, title: "Your Privacy", text: "Your details are used to handle your request." },
];

const REASONS = [
  { icon: UserSearch, title: "Personal Guidance", text: "You speak with a person who reviews your situation before suggesting anything." },
  { icon: HandCoins, title: "Free Consultation", text: "The first conversation costs nothing and you are free to say no." },
  { icon: ClipboardList, title: "Clear Options", text: "Each option is explained in plain language so you can compare." },
];

const STEPS = [
  { icon: ClipboardList, title: "Tell us what you need", text: "Choose a coverage type and leave your contact details." },
  { icon: Phone, title: "Talk with an advisor", text: "Go over your family, budget and goals on a short call." },
  { icon: FileText, title: "Compare and decide", text: "Review your options and choose what fits, at your own pace." },
];

function Cards({ items, numbered = false }: { items: typeof REASONS; numbered?: boolean }) {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {items.map(({ icon: Icon, title, text }, i) => (
        <div key={title} className="rounded-2xl border border-slate-100 bg-white p-8">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50">
            <Icon className="h-6 w-6 text-amber-600" />
          </div>
          {numbered && (
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-600">Step {i + 1}</p>
          )}
          <h3 className="font-display text-xl font-bold text-slate-900">{title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-500">{text}</p>
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <section className="bg-[#FAF7F2]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-amber-700">
              {ADVISOR.name}, independent insurance advisor · Serving Quebec
              {ADVISOR.licence && ` · Licence no. ${ADVISOR.licence}`}
            </p>
            <h1 className="font-display text-4xl font-bold leading-tight text-slate-900 sm:text-6xl">
              Life Insurance Quotes, <span className="gradient-text">Free</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-slate-500">
              Get honest, independent help finding coverage for your family. No fee and no pressure.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a href={PHONE_HREF} className="flex items-center justify-center gap-2 rounded-full bg-slate-900 px-8 py-4 font-semibold text-white hover:bg-slate-800">
                <Phone className="h-4 w-4" /> Call {PHONE_DISPLAY}
              </a>
              <a href="#quote" className="rounded-full border border-slate-300 px-8 py-4 text-center font-medium text-slate-700 hover:border-amber-500">
                Fill the short form
              </a>
            </div>
          </div>
          <QuoteForm />
        </div>
      </section>

      <section className="border-b border-slate-100 bg-white py-12">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
          {TRUST.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex gap-4">
              <Icon className="h-7 w-7 shrink-0 text-amber-600" />
              <div>
                <h2 className="font-semibold text-slate-900">{title}</h2>
                <p className="text-sm text-slate-500">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display mb-10 text-center text-3xl font-bold text-slate-900 sm:text-4xl">
            Why Families Choose Us
          </h2>
          <Cards items={REASONS} />
        </div>
      </section>

      <section className="bg-[#FAF7F2] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display mb-10 text-center text-3xl font-bold text-slate-900 sm:text-4xl">
            How It Works
          </h2>
          <Cards items={STEPS} numbered />
        </div>
      </section>

      <section className="bg-[#0D1B2A] py-16 text-center text-white">
        <div className="px-4">
          <h2 className="font-display text-3xl font-bold">Ready to Look at Your Options?</h2>
          <p className="mt-3 text-slate-300">Call for a free, no-obligation conversation.</p>
          <a href={PHONE_HREF} className="mt-6 inline-flex items-center gap-2 rounded-full bg-amber-500 px-8 py-4 font-semibold hover:bg-amber-600">
            <Phone className="h-4 w-4" /> {PHONE_DISPLAY}
          </a>
        </div>
      </section>
    </>
  );
}
