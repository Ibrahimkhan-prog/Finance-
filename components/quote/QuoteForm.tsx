"use client";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Car, Landmark, Shield, Users } from "lucide-react";
import { PHONE_DISPLAY, PHONE_HREF, WEB3FORMS_KEY } from "@/lib/site";

const TYPES = [
  { label: "Term Life", icon: Shield },
  { label: "Permanent Life", icon: Landmark },
  { label: "Car (Demo)", icon: Car },
  { label: "Family Protection", icon: Users },
];

const FIELDS = [
  { name: "name", type: "text", placeholder: "Full name", autoComplete: "name" },
  { name: "phone", type: "tel", placeholder: "Phone number", autoComplete: "tel" },
  { name: "email", type: "email", placeholder: "Email address", autoComplete: "email" },
];

type Status = "idle" | "sending" | "sent" | "error";

export default function QuoteForm() {
  const [type, setType] = useState("");
  const [step, setStep] = useState(1);
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fields = Object.fromEntries(new FormData(e.currentTarget));
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `Quote request: ${type}`,
          insurance_type: type,
          ...fields,
        }),
      });
      const json = await res.json();
      setStatus(json.success ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  };

  return (
    <div id="quote" className="scroll-mt-24 rounded-3xl border border-slate-100 bg-white p-6 shadow-xl sm:p-8">
      <h2 className="font-display text-2xl font-bold text-slate-900">Get Your Free Quote</h2>

      {status === "sent" ? (
        <p className="mt-4 text-slate-600">
          Thank you. Your request was sent and we will contact you.
        </p>
      ) : step === 1 ? (
        <>
          <p className="mt-1 text-sm text-slate-500">Step 1 of 2: choose your coverage</p>
          <div className="mt-5 grid grid-cols-2 gap-3">
            {TYPES.map(({ label, icon: Icon }) => (
              <button
                key={label}
                type="button"
                aria-pressed={type === label}
                onClick={() => setType(label)}
                className={`flex flex-col items-center gap-2 rounded-2xl border p-4 text-sm font-medium ${
                  type === label
                    ? "border-amber-500 bg-amber-50 text-amber-700"
                    : "border-slate-200 text-slate-700 hover:border-amber-300"
                }`}
              >
                <Icon className="h-6 w-6" />
                {label}
              </button>
            ))}
          </div>
          {type === "Car (Demo)" && (
            <p className="mt-4 text-sm text-slate-500">
              Car insurance is shown as a demo only. It is not offered and no request is sent.
            </p>
          )}
          <button
            type="button"
            disabled={!type || type === "Car (Demo)"}
            onClick={() => setStep(2)}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-slate-900 py-3.5 font-semibold text-white disabled:opacity-40"
          >
            Continue <ArrowRight className="h-4 w-4" />
          </button>
        </>
      ) : (
        <form onSubmit={handleSubmit} className="mt-1 space-y-3">
          <p className="text-sm text-slate-500">Step 2 of 2: your details ({type})</p>
          {FIELDS.map((field) => (
            <input
              key={field.name}
              required
              {...field}
              aria-label={field.placeholder}
              className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          ))}
          <label className="flex gap-2 text-xs leading-relaxed text-slate-500">
            <input type="checkbox" name="consent" value="yes" required className="mt-0.5" />
            I agree to be contacted by phone or email about my request.
          </label>
          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full rounded-full bg-amber-500 py-3.5 font-semibold text-white hover:bg-amber-600 disabled:opacity-60"
          >
            {status === "sending" ? "Sending…" : "Request My Quote"}
          </button>
          {status === "error" && (
            <p role="alert" className="text-sm text-red-600">
              Your request was not sent. Please call <a className="underline" href={PHONE_HREF}>{PHONE_DISPLAY}</a>.
            </p>
          )}
          <button
            type="button"
            onClick={() => setStep(1)}
            className="flex items-center gap-1 text-sm text-slate-500"
          >
            <ArrowLeft className="h-4 w-4" /> Back
          </button>
        </form>
      )}
    </div>
  );
}
