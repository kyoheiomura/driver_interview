import Link from "next/link";
import { NAV } from "./Header";
import { Logo, Photo } from "./ui";

export default function Footer() {
  return (
    <footer className="relative mt-auto overflow-hidden bg-forest-deep text-white">
      <Photo
        src="/images/road-green.webp"
        className="fade-left !absolute inset-y-0 right-0 w-full opacity-35 md:w-3/5"
        position="center 70%"
        sizes="60vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-forest-deep via-forest-deep/80 to-forest-deep/30" />
      <div data-reveal="stagger" className="relative mx-auto flex max-w-[1360px] flex-col gap-8 px-5 py-12 md:px-10 lg:flex-row lg:items-center lg:gap-16">
        <Logo />
        <nav className="flex flex-wrap gap-x-8 gap-y-1 lg:gap-y-3">
          {NAV.map((n) => (
            <Link
              key={n.key}
              href={n.href}
              className="py-2 text-xs tracking-wider text-white/85 transition-opacity hover:opacity-60 lg:py-0"
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <p className="text-[11px] tracking-wider text-white/80 lg:ml-auto lg:self-end">
          © Truck Professionals. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
