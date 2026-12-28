import type { Metadata } from "next";
import { Phone } from "lucide-react";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";

export const metadata: Metadata = {
  title: "Application Tracking | Huroon Ahmed",
  description: "Call to check the status of your insurance application.",
};

const HAVE_READY = [
  "Your full name",
  "The type of coverage you applied for",
  "The approximate date you applied",
];

export default function Tracking() {
  return (
    <section className="bg-[#FAF7F2] px-4 py-24">
      <div className="mx-auto max-w-2xl rounded-3xl border border-slate-100 bg-white p-8 text-center shadow-xl sm:p-12">
        <p className="text-sm font-medium uppercase tracking-[0.3em] text-slate-400">
          Application Tracking
        </p>
        <h1 className="font-display mt-4 text-3xl font-bold text-slate-900 sm:text-5xl">
          To Track Your Application, <span className="gradient-text">Call Us Now</span>
        </h1>
        <p className="mt-5 text-slate-500">
          Status updates are given by phone, so we can confirm who you are first.
        </p>
        <a href={PHONE_HREF} className="mt-8 inline-flex items-center gap-3 rounded-full bg-amber-500 px-8 py-4 text-lg font-semibold text-white hover:bg-amber-600">
          <Phone className="h-5 w-5" /> {PHONE_DISPLAY}
        </a>
        <div className="mt-10 border-t border-slate-100 pt-8 text-left">
          <h2 className="font-semibold text-slate-900">Have this ready</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-500">
            {HAVE_READY.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
