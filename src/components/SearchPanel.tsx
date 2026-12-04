"use client";

import { useMemo, useRef, useState } from "react";
import { CATEGORIES, QUALS, professionals, type Category, type Qual } from "@/lib/professionals";
import ProfessionalCard from "./ProfessionalCard";

const YEARS = [
  { value: 0, label: "指定なし" },
  { value: 5, label: "5年以上" },
  { value: 10, label: "10年以上" },
  { value: 15, label: "15年以上" },
  { value: 20, label: "20年以上" },
];
const SORTS = [
  { value: "recommend", label: "おすすめ順" },
  { value: "years-desc", label: "経験年数が長い順" },
  { value: "years-asc", label: "経験年数が短い順" },
];
const PER_PAGE = 6;

type Filter = { categories: Category[]; quals: Qual[]; years: number; region: string };
const EMPTY: Filter = { categories: [], quals: [], years: 0, region: "" };

function toggle<T>(list: T[], v: T) {
  return list.includes(v) ? list.filter((x) => x !== v) : [...list, v];
}

function Check({ label, checked, onChange }: { label: string; checked: boolean; onChange: () => void }) {
  return (
    <label className="flex min-h-11 cursor-pointer items-center gap-3 text-[15px] text-ink lg:min-h-0 lg:py-1.5 lg:text-sm">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="h-5 w-5 shrink-0 cursor-pointer appearance-none lg:h-4 lg:w-4 rounded-[3px] border border-[#9fbfae] bg-white bg-center bg-no-repeat checked:border-forest checked:bg-forest checked:bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 16 16%22 fill=%22none%22 stroke=%22white%22 stroke-width=%222%22><path d=%22M3.5 8.5l3 3 6-7%22/></svg>')]"
      />
      {label}
    </label>
  );
}

function Select({
  value,
  onChange,
  children,
  className = "",
  label,
}: {
  value: string | number;
  onChange: (v: string) => void;
  children: React.ReactNode;
  className?: string;
  label: string;
}) {
  return (
    <div className={`relative ${className}`}>
      <select
        aria-label={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-12 w-full cursor-pointer appearance-none rounded border border-[#c3d8cc] bg-white pl-3.5 pr-9 text-base lg:h-10 lg:text-[13px] text-ink outline-none focus:border-forest"
      >
        {children}
      </select>
      <svg
        viewBox="0 0 12 8"
        className="pointer-events-none absolute right-3.5 top-1/2 h-2 w-3 -translate-y-1/2 text-forest"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        aria-hidden
      >
        <path d="M1 1.5l5 5 5-5" />
      </svg>
    </div>
  );
}

export default function SearchPanel() {
  const [draft, setDraft] = useState<Filter>(EMPTY);
  const [applied, setApplied] = useState<Filter>(EMPTY);
  const [sort, setSort] = useState("recommend");
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState(false);
  const resultsRef = useRef<HTMLDivElement>(null);
  const activeCount =
    applied.categories.length + applied.quals.length + (applied.years ? 1 : 0) + (applied.region ? 1 : 0);

  const regions = useMemo(() => [...new Set(professionals.map((p) => p.region))], []);

  const results = useMemo(() => {
    const list = professionals.filter(
      (p) =>
        (applied.categories.length === 0 || applied.categories.includes(p.category)) &&
        applied.quals.every((q) => p.quals.includes(q)) &&
        p.years >= applied.years &&
        (applied.region === "" || p.region === applied.region),
    );
    if (sort === "years-desc") list.sort((a, b) => b.years - a.years);
    if (sort === "years-asc") list.sort((a, b) => a.years - b.years);
    return list;
  }, [applied, sort]);

  const pages = Math.max(1, Math.ceil(results.length / PER_PAGE));
  const current = Math.min(page, pages);
  const shown = results.slice((current - 1) * PER_PAGE, current * PER_PAGE);

  return (
    <div className="mx-auto grid max-w-[1360px] gap-6 px-5 py-7 md:px-10 md:py-10 lg:gap-7 lg:grid-cols-[250px_minmax(0,1fr)]">
      {/* 絞り込み */}
      <aside data-reveal="" className="h-fit rounded-md bg-pale shadow-[0_1px_8px_rgba(11,70,45,0.08)] lg:p-5">
        {/* モバイル: 開閉トグル */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="filter-body"
          className="flex h-14 w-full cursor-pointer items-center gap-3 px-5 font-serif text-base font-bold tracking-[0.1em] lg:hidden"
        >
          <svg viewBox="0 0 22 20" className="h-5 w-5 text-forest" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
            <path d="M1 3h20M5 3v14M12 10h9M1 10h5M16 10v8M1 17h2M9 17h12" />
          </svg>
          絞り込み検索
          {activeCount > 0 && (
            <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-accent px-1.5 font-sans text-xs text-white">
              {activeCount}
            </span>
          )}
          <svg
            viewBox="0 0 12 8"
            className={`ml-auto h-2 w-3 text-forest transition-transform ${open ? "rotate-180" : ""}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden
          >
            <path d="M1 1.5l5 5 5-5" />
          </svg>
        </button>

        <div id="filter-body" className={`${open ? "block" : "hidden"} border-t border-line px-5 pb-5 lg:block lg:border-0 lg:p-0`}>
        <h2 className="hidden items-center gap-3 border-b border-line pb-4 font-serif text-base font-bold tracking-[0.1em] lg:flex">
          <svg viewBox="0 0 22 20" className="h-5 w-5 text-forest" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
            <path d="M1 3h20M5 3v14M12 10h9M1 10h5M16 10v8M1 17h2M9 17h12" />
          </svg>
          絞り込み検索
        </h2>

        <div role="group" aria-label="職種" className="border-b border-line py-5">
          <p className="mb-2 font-serif text-sm font-bold tracking-wider">職種</p>
          {CATEGORIES.map((c) => (
            <Check
              key={c}
              label={`${c}ドライバー`}
              checked={draft.categories.includes(c)}
              onChange={() => setDraft({ ...draft, categories: toggle(draft.categories, c) })}
            />
          ))}
        </div>

        <div role="group" aria-label="保有免許・資格" className="py-5">
          <p className="mb-2 font-serif text-sm font-bold tracking-wider">保有免許・資格</p>
          {QUALS.map((g) => (
            <Check
              key={g.value}
              label={g.label}
              checked={draft.quals.includes(g.value)}
              onChange={() => setDraft({ ...draft, quals: toggle(draft.quals, g.value) })}
            />
          ))}
        </div>

        <p className="mb-2 font-serif text-sm font-bold tracking-wider">経験年数</p>
        <Select label="経験年数" value={draft.years} onChange={(v) => setDraft({ ...draft, years: Number(v) })}>
          {YEARS.map((y) => (
            <option key={y.value} value={y.value}>
              {y.label}
            </option>
          ))}
        </Select>

        <p className="mb-2 mt-6 font-serif text-sm font-bold tracking-wider">拠点エリア</p>
        <Select label="拠点エリア" value={draft.region} onChange={(v) => setDraft({ ...draft, region: v })}>
          <option value="">指定なし</option>
          {regions.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </Select>

        <button
          type="button"
          onClick={() => {
            setApplied(draft);
            setPage(1);
            setOpen(false);
            if (window.matchMedia("(max-width: 1023px)").matches) {
              requestAnimationFrame(() => resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
            }
          }}
          className="mt-8 flex h-14 w-full cursor-pointer items-center justify-center gap-3 rounded bg-forest text-[15px] font-bold tracking-[0.15em] text-white transition-colors hover:bg-forest-soft"
        >
          <svg viewBox="0 0 20 20" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
            <circle cx="8.5" cy="8.5" r="6" />
            <path d="M13 13l5.5 5.5" />
          </svg>
          検索する
        </button>
        {activeCount > 0 && (
          <button
            type="button"
            onClick={() => {
              setDraft(EMPTY);
              setApplied(EMPTY);
              setPage(1);
            }}
            className="mt-2 h-11 w-full cursor-pointer text-[13px] text-sub underline underline-offset-4"
          >
            条件をクリア
          </button>
        )}
        </div>
      </aside>

      {/* 結果 */}
      <div ref={resultsRef} className="-mx-4 scroll-mt-4 overflow-x-clip px-4">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium tracking-wider text-ink">
            検索結果{" "}
            <span className="mx-1 text-[28px] font-medium leading-none text-accent">{results.length}</span> 件
          </p>
          <Select label="並び順" value={sort} onChange={setSort} className="w-44 lg:w-40">
            {SORTS.map((s) => (
              <option key={s.value} value={s.value}>
                {s.label}
              </option>
            ))}
          </Select>
        </div>

        {shown.length > 0 ? (
          <div className="mt-5 grid gap-x-5 gap-y-6 sm:grid-cols-2 xl:grid-cols-3">
            {shown.map((p) => (
              <ProfessionalCard key={p.id} p={p} />
            ))}
          </div>
        ) : (
          <p className="mt-5 rounded-md bg-pale px-6 py-16 text-center text-sm text-sub">
            条件に合うプロフェッショナルが見つかりませんでした。条件を変えて再度お試しください。
          </p>
        )}

        <nav className="mt-10 flex items-center justify-center gap-2.5" aria-label="ページ送り">
          {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setPage(n)}
              aria-current={n === current ? "page" : undefined}
              className={`flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-sm transition-colors lg:h-8 lg:w-8 ${
                n === current ? "bg-forest text-white" : "border border-line bg-white text-ink hover:border-forest"
              }`}
            >
              {n}
            </button>
          ))}
          {current < pages && (
            <button
              type="button"
              onClick={() => setPage(current + 1)}
              aria-label="次のページ"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-forest lg:h-8 lg:w-8 text-forest transition-colors hover:bg-forest hover:text-white"
            >
              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                <path d="M2 8h12M9.5 3.5 14 8l-4.5 4.5" />
              </svg>
            </button>
          )}
        </nav>
      </div>
    </div>
  );
}
