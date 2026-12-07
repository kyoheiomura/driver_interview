import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

export const SITE_NAME = "AXLE";
export const SITE_KANA = "アクスル";

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 10"
      className={`h-2.5 w-5 shrink-0 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      aria-hidden
    >
      <path d="M0 5h18M14 1l4 4-4 4" />
    </svg>
  );
}

/** 車軸（アクスル）の印。左右の車輪を一本の軸がつないでいる。メディア名 AXLE の由来をそのまま形にしている */
export function AxleMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 22"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden
    >
      <rect x="1.5" y="2" width="7" height="18" rx="2.5" />
      <rect x="31.500" y="2" width="7" height="18" rx="2.5" />
      <path d="M8.500 11h7.500M24 11h7.500" />
      <circle cx="20" cy="11" r="4" />
    </svg>
  );
}

export function Logo({ tone = "light" }: { tone?: "light" | "dark" }) {
  const color = tone === "light" ? "text-white" : "text-forest";
  return (
    <Link href="/" aria-label={`${SITE_NAME}（${SITE_KANA}） トラックドライバーのプロに出会うメディア`} className={`flex items-center gap-3 ${color}`}>
      <AxleMark className="h-[22px] w-10" />
      <span className="flex flex-col">
        <span className="flex items-baseline gap-2 leading-none">
          <span className="text-[21px] font-bold tracking-[0.3em]">{SITE_NAME}</span>
          {/* 「アクセル」と読まれやすいので、読みを必ず添える */}
          <span className="text-[10px] font-medium tracking-[0.14em] opacity-85">{SITE_KANA}</span>
        </span>
        <span className="mt-1.5 text-[9px] leading-none font-medium tracking-[0.16em] opacity-85">
          トラックドライバーの「軸」を伝えるメディア
        </span>
      </span>
    </Link>
  );
}

export type ButtonVariant = "forest" | "white" | "outline-light" | "outline-dark";
export type ButtonSize = "xs" | "sm" | "md" | "lg";

const variants: Record<ButtonVariant, string> = {
  forest: "bg-forest text-white hover:bg-forest-soft",
  white: "bg-white text-forest hover:bg-pill",
  "outline-light": "border border-white/80 text-white hover:bg-white hover:text-forest",
  "outline-dark": "border border-forest text-forest bg-white/60 hover:bg-forest hover:text-white",
};

const sizes: Record<ButtonSize, string> = {
  xs: "h-11 px-5 text-xs gap-3 lg:h-7 lg:px-4 lg:text-[11px]",
  sm: "h-11 px-5 text-xs gap-3 lg:h-9",
  md: "h-12 px-6 text-sm gap-4 sm:px-8 sm:gap-5",
  lg: "h-14 px-6 text-[15px] gap-4 sm:px-10 sm:gap-6",
};

/** ボタンの見た目（リンクでも開閉ボタンでも同じ見た目にするため共通化） */
export function buttonClass({
  variant = "forest",
  size = "md",
  className = "",
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}) {
  return `group inline-flex items-center justify-center whitespace-nowrap font-bold tracking-wider transition-colors duration-300 ${sizes[size]} ${variants[variant]} ${className}`;
}

export function Button({
  href,
  children,
  variant = "forest",
  size = "md",
  className = "",
  reveal = false,
}: {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  reveal?: boolean;
}) {
  return (
    <Link href={href} data-reveal={reveal ? "" : undefined} className={buttonClass({ variant, size, className })}>
      <span>{children}</span>
      <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
    </Link>
  );
}

export function Photo({
  src,
  alt = "",
  className = "",
  position,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
  imgClassName = "",
  reveal,
}: {
  src: string;
  alt?: string;
  className?: string;
  position?: string;
  sizes?: string;
  priority?: boolean;
  imgClassName?: string;
  /** スクロール演出: "wipe"=横から開く / "up"=下からふわっと */
  reveal?: "wipe" | "up";
}) {
  return (
    <div data-reveal={reveal === "up" ? "" : reveal} className={`relative overflow-hidden ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        loading={!priority && reveal === "wipe" ? "eager" : undefined}
        quality={90}
        className={`object-cover ${imgClassName}`}
        style={position ? { objectPosition: position } : undefined}
      />
    </div>
  );
}
