import Link from "next/link";
import MobileMenu from "./MobileMenu";
import { Arrow, Logo } from "./ui";

export const NAV = [
  { key: "search", label: "プロフェッショナルを探す", href: "/professionals" },
  { key: "feature", label: "特集・インタビュー", href: "/#feature" },
  { key: "about", label: "このメディアについて", href: "/#about" },
] as const;

type Props = {
  /** overlay-dark: 暗い写真に重ねる / overlay-light: 明るい写真に重ねる / solid: 白背景バー */
  variant?: "overlay-dark" | "overlay-light" | "solid";
  active?: (typeof NAV)[number]["key"];
};

export default function Header({ variant = "solid", active }: Props) {
  const dark = variant === "overlay-dark";
  const position =
    variant === "solid"
      ? "relative bg-white/95 border-b border-line/60"
      : "absolute inset-x-0 top-0";
  const text = dark ? "text-white" : "text-forest";

  return (
    <header className={`z-40 ${position} ${text}`}>
      <div className="mx-auto flex h-[72px] max-w-[1360px] items-center justify-between px-5 md:h-[88px] md:px-10">
        <div className="head-in">
          <Logo tone={dark ? "light" : "dark"} />
        </div>

        <nav className="hidden items-center gap-9 lg:flex">
          {NAV.map((n, i) => (
            <Link
              key={n.key}
              href={n.href}
              style={{ "--wd": `${0.2 + i * 0.08}s` } as React.CSSProperties}
              className={`head-in relative py-2 text-[13px] font-medium tracking-wider transition-opacity hover:opacity-70 ${
                active === n.key
                  ? "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-current"
                  : ""
              }`}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/#contact"
            style={{ "--wd": "0.45s" } as React.CSSProperties}
            className={`head-in group hidden h-11 items-center gap-4 px-6 text-[13px] font-bold tracking-wider transition-colors sm:inline-flex ${
              dark
                ? "border border-white/30 bg-forest/80 text-white hover:bg-white hover:text-forest"
                : "bg-forest text-white hover:bg-forest-soft"
            }`}
          >
            お問い合わせ
            <Arrow className="transition-transform group-hover:translate-x-1" />
          </Link>

          <MobileMenu items={NAV} active={active} />
        </div>
      </div>
    </header>
  );
}
