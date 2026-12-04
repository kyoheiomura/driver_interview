import type { Metadata } from "next";
import ContactBanner from "@/components/ContactBanner";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import SearchPanel from "@/components/SearchPanel";
import { Button, Photo } from "@/components/ui";

export const metadata: Metadata = {
  title: "プロフェッショナルを探す",
  description: "この人と、一緒に走りたい。職種・免許・経験・地域からトラックドライバーのプロフェッショナルを検索できます。",
};

export default function ProfessionalsPage() {
  return (
    <>
      <Header variant="solid" active="search" />
      <main className="bg-[#fafdfb]">
        {/* ヒーロー */}
        <section className="relative h-[300px] md:h-[clamp(300px,25vw,400px)] overflow-hidden bg-gradient-to-r from-[#4fb07f] via-[#a5dcbc] to-[#dcf3e5] text-white">
          <Photo
            src="/images/search-hero.webp"
            alt=""
            className="hero-zoom !absolute inset-0"
            imgClassName="object-[85%_center] md:object-[center_12%]"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#178252]/95 via-[#229a63]/60 to-[#229a63]/10 md:bg-gradient-to-r md:from-[#229a63]/75 md:via-[#6cc594]/35 md:to-transparent" />
          <div className="relative mx-auto flex h-full max-w-[1360px] flex-col justify-end px-6 pb-9 md:justify-center md:px-20 md:pb-0">
            <span className="grow-x block h-px w-14 bg-white md:w-20" />
            <h1 className="write mt-5 origin-left -skew-x-[9deg] font-serif text-[6.6vw] md:mt-7 md:text-[clamp(2rem,4.4vw,3.6rem)] font-normal tracking-[0.06em] drop-shadow-[0_1px_8px_rgba(10,80,48,0.35)]">
              プロフェッショナルを探す
            </h1>
            <p className="rise mt-3 font-serif text-[clamp(0.95rem,1.8vw,1.45rem)] md:mt-5 leading-[1.8] tracking-[0.1em] drop-shadow-[0_1px_6px_rgba(10,80,48,0.4)]">
              この人と、一緒に走りたい。
              <br />
              そんな出会いが、きっと見つかる。
            </p>
          </div>
        </section>

        <SearchPanel />

        {/* 特集導線 */}
        <section className="relative overflow-hidden bg-[#e6f3ea]">
          <Photo
            src="/images/road-morning.webp"
            alt=""
            className="parallax fade-left !absolute inset-y-0 right-0 w-full md:w-[68%]"
            position="right center"
            sizes="70vw"
          />
          <div className="absolute inset-0 bg-[#edf7f0]/85 md:bg-transparent md:bg-gradient-to-r md:from-[#edf7f0] md:via-[#edf7f0]/75 md:to-transparent" />
          <div data-reveal="stagger" className="relative mx-auto max-w-[1360px] px-6 py-12 md:px-14 md:py-14">
            <p className="font-serif text-[11px] tracking-[0.35em] text-sub">SPECIAL</p>
            <h2 className="mt-5 font-serif text-[clamp(1.5rem,2.6vw,2.1rem)] font-bold leading-[1.6] tracking-[0.08em]">
              その人の仕事に込められた想いを、
              <br className="hidden sm:block" />
              もっと深く。
            </h2>
            <p className="mt-5 text-[15px] leading-[1.9] text-ink/90">
              一人ひとりの歩みや価値観に迫るインタビュー特集。
              <br className="hidden sm:block" />
              プロフェッショナルたちの生きざまをご覧ください。
            </p>
            <Button href="/#feature" variant="outline-dark" className="mt-7 w-full sm:w-auto sm:min-w-[300px]">
              特集・インタビューを見る
            </Button>
          </div>
        </section>

        <ContactBanner boxed />
      </main>
      <Footer />
    </>
  );
}
