import Link from "next/link";
import { CATEGORY_COLOR, metaLine, type Professional } from "@/lib/professionals";
import { Photo } from "./ui";

export default function ProfessionalCard({ p }: { p: Professional }) {
  return (
    <Link
      href={`/professionals/${p.id}`}
      data-slide=""
      className="group flex flex-col overflow-hidden rounded-md bg-white shadow-[0_2px_12px_rgba(11,70,45,0.12)] transition-[box-shadow,translate] duration-300 hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(11,70,45,0.2)]"
    >
      <div className="relative">
        <Photo
          src={p.image}
          alt={p.name}
          className="aspect-[5/3] w-full bg-gradient-to-br from-[#e0f2e7] to-[#a9dcbf]"
          imgClassName="transition-transform duration-700 group-hover:scale-105"
          position={p.imagePosition ?? "center 12%"}
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
        />
        <span
          className={`absolute left-2.5 top-2.5 rounded-full px-3.5 py-0.5 text-xs font-bold tracking-widest text-white shadow-[0_1px_4px_rgba(11,70,45,0.25)] ${CATEGORY_COLOR[p.category]}`}
        >
          {p.category}
        </span>
      </div>
      <div className="flex flex-1 flex-col px-4 pb-4 pt-4">
        <p className="flex min-h-[3.4em] items-center font-serif text-[17px] font-bold leading-[1.7] tracking-[0.06em]">
          <span>
            {p.cardCatch.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </span>
        </p>
        <div className="mt-2 flex items-end justify-between gap-2">
          <div className="min-w-0">
            <p className="font-serif text-[15px] font-bold tracking-[0.08em]">{p.name}</p>
            <p className="mt-1 text-[11px] tracking-normal text-sub">{metaLine(p)}</p>
          </div>
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-forest text-forest transition-colors group-hover:bg-forest group-hover:text-white">
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
              <path d="M2 8h12M9.5 3.5 14 8l-4.5 4.5" />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  );
}
