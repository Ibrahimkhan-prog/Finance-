import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Orders & Refunds | PlansTrack" };

export default function Tracking() {
  return (
    <section className="bg-[#FAF7F2] px-4 py-24">
      <div className="mx-auto max-w-2xl rounded-3xl bg-white p-8 text-center shadow-xl sm:p-12">
        <h1 className="font-display text-3xl font-bold text-slate-900">Orders and Refunds</h1>
        <p className="mt-5 leading-relaxed text-slate-600">
          Our service is advisory only. We do not sell products, take orders or issue refunds,
          so there is nothing to track here.
        </p>
        <p className="mt-4 leading-relaxed text-slate-600">
          For an order or a refund, contact the company you paid.
        </p>
        <Link href="/" className="mt-8 inline-block rounded-full bg-slate-900 px-8 py-3 font-semibold text-white">
          Back to Home
        </Link>
      </div>
    </section>
  );
}
