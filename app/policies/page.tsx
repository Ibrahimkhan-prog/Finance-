import type { Metadata } from "next";
import { EMAIL, PHONE_DISPLAY } from "@/lib/site";

export const metadata: Metadata = {
  title: "Policies | PlansTrack",
  description: "Privacy policy, terms of service and disclosures.",
};

const SECTIONS = [
  {
    id: "privacy",
    title: "Privacy Policy",
    paragraphs: [
      "We collect the information you give us through this website: your name, phone number, email address, the coverage you are interested in and any message you write.",
      "We use it to reply to you, prepare quotes and follow up on your request. We do not sell it. We share it only with insurers or service providers when this is needed to handle your request, or when the law requires it.",
      "Form submissions are delivered through a third-party form service (Web3Forms). Some service providers may process information outside Quebec.",
      "You can ask to see, correct or delete your information, or withdraw your consent, by contacting the person responsible for privacy, Huroon Ahmed, using the details below.",
    ],
  },
  {
    id: "terms",
    title: "Terms of Service",
    paragraphs: [
      "This website gives general information. Using it or sending a form does not create an insurance contract and does not put any coverage in place.",
      "Coverage starts only when an insurer approves an application and issues a policy. The policy wording decides what is covered.",
      "We try to keep the information on this site accurate, but it can change without notice.",
    ],
  },
  {
    id: "disclosures",
    title: "Regulatory Disclosures",
    paragraphs: [
      "PlansTrack is run by Huroon Ahmed, an independent insurance advisor based in Montreal, Quebec.",
      "When a policy is issued, the advisor is usually paid a commission by the insurer. You can ask how he is paid at any time.",
      "Availability of products depends on where you live and on the licences held by the advisor.",
    ],
  },
];

export default function Policies() {
  return (
    <section className="bg-white px-4 py-20">
      <div className="mx-auto max-w-3xl">
        <h1 className="font-display text-4xl font-bold text-slate-900 sm:text-5xl">Policies</h1>
        <nav className="mt-6 flex flex-wrap gap-3">
          {SECTIONS.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="rounded-full border border-slate-200 px-4 py-2 text-sm text-slate-600 hover:border-amber-500">
              {s.title}
            </a>
          ))}
        </nav>

        {SECTIONS.map((s) => (
          <div key={s.id} id={s.id} className="mt-12 scroll-mt-28">
            <h2 className="font-display text-2xl font-bold text-slate-900">{s.title}</h2>
            {s.paragraphs.map((p) => (
              <p key={p} className="mt-4 leading-relaxed text-slate-600">{p}</p>
            ))}
          </div>
        ))}

        <div className="mt-12 rounded-2xl bg-[#FAF7F2] p-6 text-slate-600">
          <h2 className="font-semibold text-slate-900">Contact us</h2>
          <p className="mt-2 text-sm">{PHONE_DISPLAY} · {EMAIL} · Montreal, QC</p>
        </div>
      </div>
    </section>
  );
}
