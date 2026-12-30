import Link from "next/link";
import { LEGAL_PAGES } from "@/lib/legal";
import { PAGES } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-slate-950 px-4 py-10 text-center text-sm text-slate-400">
      <div className="flex flex-wrap justify-center gap-5">
        {[...PAGES, ...LEGAL_PAGES].map((page) => (
          <Link key={page.href} href={page.href} className="hover:text-amber-400">
            {page.label}
          </Link>
        ))}
      </div>
      <p className="mt-5 text-xs">DemoDrive is a demo website, not a real company.</p>
    </footer>
  );
}
