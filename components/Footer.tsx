import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { LEGAL_PAGES } from "@/lib/legal";
import { EMAIL, PAGES, PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 border-b border-white/5 py-14 md:grid-cols-3">
          <div>
            <div className="font-display text-lg font-semibold text-white">PlansTrack</div>
            <p className="mt-3 text-sm leading-relaxed">
              Independent insurance advisor helping Canadian families protect what matters most.
            </p>
          </div>

          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Pages</p>
            <ul className="space-y-3">
              {[...PAGES, ...LEGAL_PAGES].map((page) => (
                <li key={page.href}>
                  <Link href={page.href} className="text-sm hover:text-amber-400">
                    {page.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">Contact</p>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-3">
                <Phone className="h-4 w-4 text-amber-500" />
                <a href={PHONE_HREF} className="hover:text-amber-400">{PHONE_DISPLAY}</a>
              </li>
              <li className="flex gap-3">
                <Mail className="h-4 w-4 text-amber-500" />
                <a href={`mailto:${EMAIL}`} className="hover:text-amber-400">{EMAIL}</a>
              </li>
              <li className="flex gap-3">
                <MapPin className="h-4 w-4 text-amber-500" />
                <span>Montreal, QC</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="space-y-3 py-6 text-xs leading-relaxed text-slate-500">
          <p>
            The information on this website is general and is not financial, tax or legal advice.
            Coverage, rates and eligibility depend on the insurer and on underwriting.
          </p>
          <p>© 2026 PlansTrack. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
