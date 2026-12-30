"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { PAGES, PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const linkClass = (href: string) =>
    `text-sm font-medium ${
      pathname === href ? "text-amber-600" : "text-slate-600 hover:text-slate-900"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-amber-500 to-amber-700">
            <span className="font-display text-sm font-bold text-white">D</span>
          </div>
          <div>
            <div className="font-display text-lg font-semibold leading-none text-slate-900">
              DemoDrive
            </div>
            <div className="mt-0.5 text-xs leading-none text-slate-500">Demo Site</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {PAGES.map((page) => (
            <Link key={page.href} href={page.href} className={linkClass(page.href)}>
              {page.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={PHONE_HREF}
            aria-label={`Call ${PHONE_DISPLAY}`}
            className="flex items-center gap-2 whitespace-nowrap rounded-full bg-amber-500 px-3 sm:px-4 py-2.5 text-sm font-semibold text-white hover:bg-amber-600"
          >
            <Phone className="hidden h-4 w-4 sm:block" />
            <span>{PHONE_DISPLAY}</span>
          </a>
          <button
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            className="rounded-lg p-2 text-slate-700 hover:bg-slate-100 lg:hidden"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="flex flex-col gap-4 border-t border-slate-100 bg-white px-6 py-5 lg:hidden">
          {PAGES.map((page) => (
            <Link
              key={page.href}
              href={page.href}
              onClick={() => setOpen(false)}
              className={linkClass(page.href)}
            >
              {page.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
