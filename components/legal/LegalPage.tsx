import { PHONE_DISPLAY, EMAIL } from "@/lib/site";

export default function LegalPage({ title, paragraphs }: { title: string; paragraphs: string[] }) {
  return (
    <section className="bg-white px-4 py-20">
      <div className="mx-auto max-w-3xl">
        <h1 className="font-display text-4xl font-bold text-slate-900">{title}</h1>
        {paragraphs.map((p) => (
          <p key={p} className="mt-5 leading-relaxed text-slate-600">{p}</p>
        ))}
        <p className="mt-10 rounded-2xl bg-[#FAF7F2] p-6 text-sm text-slate-600">
          Questions: {PHONE_DISPLAY} · {EMAIL}
        </p>
      </div>
    </section>
  );
}
