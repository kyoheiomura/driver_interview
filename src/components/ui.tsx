import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

export const SITE_NAME = "Truck Professionals";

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

/** 地平線へ伸びていく道の印。走り続けるドライバーの道をそのまま形にしている */
export function RoadMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 30" className={className} fill="currentColor" aria-hidden>
      <path d="M0 30C3 14 14 3 31 0h13C27 4 17 14 14 30H0Z" />
      <path d="M19 30c2-12 8-21 19-26l-2 26h-6l1-15c-3 4-5 9-6 15h-6Z" />
    </svg>
  );
}

export function Logo({ tone = "light" }: { tone?: "light" | "dark" }) {
  const color = tone === "light" ? "text-white" : "text-forest";
  return (
    <Link href="/" aria-label={`${SITE_NAME} トラックドライバーのプロに出会うメディア`} className={`flex items-center gap-3 ${color}`}>
      <RoadMark className="h-[30px] w-11" />
      <span className="flex flex-col text-[17px] leading-[1.15] font-bold tracking-[0.04em]">
        <span>Truck</span>
        <span className="text-[14px] font-medium">Professionals</span>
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
