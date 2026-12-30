"use client";
import { useState } from "react";
import { Phone, X } from "lucide-react";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";

export default function CallPopup() {
  const [open, setOpen] = useState(true);
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-4">
      <div role="dialog" aria-modal="true" className="relative w-full max-w-sm rounded-3xl bg-[#FAF7F2] p-8 text-center shadow-2xl">
        <button onClick={() => setOpen(false)} aria-label="Close" className="absolute right-4 top-4 p-2 text-slate-500">
          <X className="h-5 w-5" />
        </button>
        <h2 className="font-display text-2xl font-bold text-slate-900">Call Us</h2>
        <p className="mt-2 text-sm text-slate-500">Demo popup. This number does not work.</p>
        <p className="mt-4 text-2xl font-bold text-slate-900">{PHONE_DISPLAY}</p>
        <a href={PHONE_HREF} className="mt-5 flex items-center justify-center gap-2 rounded-full bg-amber-500 py-3.5 font-semibold text-white">
          <Phone className="h-4 w-4" /> Call Now
        </a>
      </div>
    </div>
  );
}
