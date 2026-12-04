"use client";

import { createContext, useContext, useId, useState } from "react";
import type { ReactNode } from "react";
import { buttonClass } from "./ui";
import type { ButtonSize, ButtonVariant } from "./ui";

/**
 * その場で開閉する「詳しく見る」。ページを増やさず、同じページ内で続きを読めるようにする。
 * <Disclosure> の中に、開閉ボタン <DisclosureButton> と、開く中身 <DisclosurePanel> を置く。
 */
const Ctx = createContext<{
  open: boolean;
  toggle: () => void;
  id: string;
} | null>(null);

function useDisclosure() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("Disclosure の中で使ってください");
  return ctx;
}

export function Disclosure({ children, className, id }: { children: ReactNode; className?: string; id?: string }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  return (
    <Ctx.Provider value={{ open, toggle: () => setOpen((v) => !v), id: panelId }}>
      <section id={id} className={className}>
        {children}
      </section>
    </Ctx.Provider>
  );
}

export function DisclosureButton({
  children,
  variant = "outline-dark",
  size = "xs",
  className = "",
}: {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}) {
  const { open, toggle, id } = useDisclosure();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-expanded={open}
      aria-controls={id}
      className={`cursor-pointer ${buttonClass({ variant, size, className })}`}
    >
      <span>{open ? "閉じる" : children}</span>
      <svg
        viewBox="0 0 12 8"
        className={`h-2 w-3 shrink-0 transition-transform duration-500 ${open ? "rotate-180" : "group-hover:translate-y-0.5"}`}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
        aria-hidden
      >
        <path d="M1 1.5l5 5 5-5" />
      </svg>
    </button>
  );
}

export function DisclosurePanel({ children, className = "" }: { children: ReactNode; className?: string }) {
  const { open, id } = useDisclosure();
  return (
    <div
      id={id}
      inert={!open}
      className={`grid transition-[grid-template-rows,opacity] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
        open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
      }`}
    >
      <div className="min-h-0 overflow-hidden">
        <div className={`mt-5 border-t-2 border-forest bg-pale px-5 py-6 sm:px-7 ${className}`}>{children}</div>
      </div>
    </div>
  );
}
