"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Phone, X } from "lucide-react";
import { PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";

export default function CallPopup() {
  const [open, setOpen] = useState(true);

  const pathname = usePathname();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  if (!open || pathname === "/tracking") return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-4"
      onClick={() => setOpen(false)}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="call-popup-title"
        className="relative w-full max-w-sm rounded-3xl bg-[#FAF7F2] p-8 text-center shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={() => setOpen(false)}
          aria-label="Close"
          className="absolute right-4 top-4 rounded-full p-2 text-slate-500 hover:bg-slate-200"
        >
          <X className="h-5 w-5" />
        </button>
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-amber-500 text-white">
          <Phone className="h-6 w-6" />
        </div>
        <h2 id="call-popup-title" className="font-display text-2xl font-bold text-slate-900">
          Call Us
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          Questions about your coverage? The consultation is free.
        </p>
        <p className="mt-4 text-2xl font-bold text-slate-900">{PHONE_DISPLAY}</p>
        <a
          href={PHONE_HREF}
          className="mt-5 block rounded-full bg-amber-500 py-3.5 font-semibold text-white hover:bg-amber-600"
        >
          Call Now
        </a>
      </div>
    </div>
  );
}
