"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Arrow } from "./ui";

type Item = { key: string; label: string; href: string };

export default function MobileMenu({ items, active }: { items: readonly Item[]; active?: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="メニューを開く"
        aria-expanded={open}
        className="-mr-2 flex h-12 w-12 cursor-pointer flex-col items-center justify-center gap-[7px]"
      >
        <span className="h-px w-7 bg-current" />
        <span className="h-px w-7 bg-current" />
        <span className="h-px w-7 bg-current" />
      </button>

      <div
        className={`fixed inset-0 z-50 bg-forest-deep text-white transition-[opacity,visibility] duration-300 ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="メニュー"
      >
        <div className="flex h-[72px] items-center justify-end px-5 md:h-[88px] md:px-10">
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="メニューを閉じる"
            className="relative -mr-2 h-12 w-12 cursor-pointer"
          >
            <span className="absolute left-1/2 top-1/2 h-px w-7 -translate-x-1/2 rotate-45 bg-white" />
            <span className="absolute left-1/2 top-1/2 h-px w-7 -translate-x-1/2 -rotate-45 bg-white" />
          </button>
        </div>
        <nav className="mx-auto max-w-xl px-7 pt-2">
          {items.map((n) => (
            <Link
              key={n.key}
              href={n.href}
              onClick={() => setOpen(false)}
              aria-current={active === n.key ? "page" : undefined}
              className="flex min-h-16 items-center justify-between border-b border-white/15 font-serif text-lg tracking-[0.1em]"
            >
              {n.label}
              <Arrow className="text-white/70" />
            </Link>
          ))}
          <Link
            href="/#contact"
            onClick={() => setOpen(false)}
            className="mt-10 flex h-14 items-center justify-center gap-5 bg-white text-[15px] font-bold tracking-wider text-forest"
          >
            お問い合わせ
            <Arrow />
          </Link>
        </nav>
      </div>
    </div>
  );
}
