"use client";
import { useState } from "react";
import { Car, ShieldCheck, Truck, Bike } from "lucide-react";

const TYPES = [
  { label: "Sedan", icon: Car },
  { label: "Truck or SUV", icon: Truck },
  { label: "Motorcycle", icon: Bike },
  { label: "Full Coverage", icon: ShieldCheck },
];

export default function QuoteForm() {
  const [type, setType] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <div id="quote" className="scroll-mt-24 rounded-3xl border border-slate-100 bg-white p-6 shadow-xl sm:p-8">
      <h2 className="font-display text-2xl font-bold text-slate-900">Get a Sample Quote</h2>
      {sent ? (
        <p className="mt-4 text-slate-600">This is a demo, so nothing was sent or saved.</p>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
          className="mt-5 space-y-4"
        >
          <div className="grid grid-cols-2 gap-3">
            {TYPES.map(({ label, icon: Icon }) => (
              <button
                key={label}
                type="button"
                aria-pressed={type === label}
                onClick={() => setType(label)}
                className={`flex flex-col items-center gap-2 rounded-2xl border p-4 text-sm font-medium ${
                  type === label ? "border-amber-500 bg-amber-50 text-amber-700" : "border-slate-200 text-slate-700"
                }`}
              >
                <Icon className="h-6 w-6" />
                {label}
              </button>
            ))}
          </div>
          <input
            required
            placeholder="Sample name"
            aria-label="Sample name"
            className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900"
          />
          <button
            type="submit"
            disabled={!type}
            className="w-full rounded-full bg-slate-900 py-3.5 font-semibold text-white disabled:opacity-40"
          >
            Show Demo Result
          </button>
        </form>
      )}
    </div>
  );
}
