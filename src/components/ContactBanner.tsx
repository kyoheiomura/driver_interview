import { Button, Photo } from "./ui";

export default function ContactBanner({ boxed = false }: { boxed?: boolean }) {
  return (
    <section id="contact" className={boxed ? "px-4 py-8 md:px-6" : "py-8"}>
      <div
        className={`relative overflow-hidden bg-gradient-to-r from-[#e4f2e9] to-pale ${
          boxed ? "mx-auto max-w-[1320px] rounded-md shadow-[0_2px_14px_rgba(11,70,45,0.08)]" : ""
        }`}
      >
        <Photo
          src="/images/handshake.webp"
          className="fade-right !absolute inset-y-0 left-0 hidden w-[34%] md:block"
          position="left center"
          sizes="34vw"
          reveal="wipe"
        />
        <div className="relative mx-auto flex max-w-[1360px] flex-col gap-6 px-6 py-10 md:py-12 md:pl-[36%] md:pr-10 lg:flex-row lg:items-center lg:justify-between">
          <div data-reveal="stagger">
            <p className="font-serif text-[11px] tracking-[0.35em] text-sub">CONTACT</p>
            <h2 className="mt-2 font-serif text-[21px] font-bold tracking-wide text-ink md:text-[28px] md:tracking-wider">
              プロフェッショナルに興味を持った企業様へ
            </h2>
            <p className="mt-3 text-[13px] text-sub">
              採用・業務委託・協力会社としての提携など、お気軽にお問い合わせください。
            </p>
          </div>
          <Button href="mailto:contact@example.com" className="w-full shrink-0 sm:w-auto" reveal>
            お問い合わせに進む
          </Button>
        </div>
      </div>
    </section>
  );
}
