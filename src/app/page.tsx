import type React from "react";
import Image from "next/image";
import Link from "next/link";
import ContactBanner from "@/components/ContactBanner";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { Button, Photo } from "@/components/ui";
import { topLettering } from "@/lib/professionals";

const FEATURES = [
  { href: "/professionals/takahashi", image: "/images/portrait-takahashi.webp", copy: ["この道一筋。", "それが、俺の生き方。"] },
  { href: "/professionals/nakamura", image: "/images/portrait-nakamura.webp", copy: ["まだ見ぬ景色を、", "この手で見に行く。"] },
  { href: "/professionals/ito", image: "/images/portrait-ito.webp", copy: ["支える人がいる。", "だから、走り続ける。"] },
];

export default function Home() {
  const lt = topLettering;
  const [l, r] = lt.split;
  return (
    <>
      <Header variant="overlay-dark" />
      <main>
        {/* ヒーロー */}
        <section className="relative h-[min(86svh,620px)] md:h-[clamp(560px,48vw,780px)] overflow-hidden bg-gradient-to-br from-[#16935a] via-[#5cc088] to-[#c4ecd2] text-white">
          <Photo
            src="/images/hero-top.webp"
            alt="新緑を背に、空を見上げるトラックドライバー"
            className="hero-zoom !absolute inset-0"
            imgClassName="object-[82%_center] md:object-[center_15%]"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c7a4b]/95 via-[#17965c]/55 to-[#17965c]/5 md:bg-gradient-to-r md:from-[#0f8751]/85 md:via-[#2fa86c]/40 md:to-transparent" />
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#0a6a43]/55 to-transparent" />
          <div className="relative mx-auto flex h-full max-w-[1360px] flex-col justify-end px-6 pb-14 md:justify-center md:px-14 md:pb-0 md:pt-16">
            {/* 見出しは筆ペンの書き文字（画像）。読み上げ・検索用にテキストも持たせる */}
            <h1
              className="relative w-[min(86vw,calc(var(--ar)*200px))] md:w-[min(50vw,calc(var(--ar)*clamp(210px,21vw,320px)))]"
              style={{ "--ar": (lt.width / lt.height).toFixed(3) } as React.CSSProperties}
            >
              <span className="sr-only">走る誇り、運ぶ未来。</span>
              {/* 同じ画像を2枚重ね、行の間を通る斜めの線で上の行・下の行に切り分けて順番に書き出す */}
              {[
                { clip: `polygon(0 0, 100% 0, 100% ${r}%, 0 ${l}%)`, delay: "0.3s", pos: "" },
                { clip: `polygon(0 ${l}%, 100% ${r}%, 100% 100%, 0 100%)`, delay: "1.35s", pos: "absolute inset-0" },
              ].map((line, i) => (
                <span key={i} className={`block ${line.pos}`} style={{ clipPath: line.clip }}>
                  <Image
                    src={lt.src}
                    alt=""
                    width={lt.width}
                    height={lt.height}
                    priority
                    quality={90}
                    sizes="(min-width: 768px) 50vw, 86vw"
                    className="write-img h-auto w-full drop-shadow-[0_2px_14px_rgba(3,40,24,0.5)]"
                    style={{ "--wd": line.delay } as React.CSSProperties}
                  />
                </span>
              ))}
            </h1>
            <p
              className="rise mt-[clamp(1.5rem,3vw,2.75rem)] font-serif text-[clamp(1rem,1.9vw,1.6rem)] leading-[1.9] tracking-[0.12em] drop-shadow-[0_1px_8px_rgba(3,40,24,0.45)]"
              style={{ "--wd": "2.6s" } as React.CSSProperties}
            >
              その先にある、暮らしと未来を運ぶ。
              <br />
              トラック運転手という仕事に、誇りを。
            </p>
          </div>
          <div
            className="grow-x absolute bottom-[17%] left-0 hidden h-px w-40 bg-gradient-to-r from-white/70 to-transparent md:block"
            style={{ "--wd": "2.9s" } as React.CSSProperties}
          />
          <div
            className="rise absolute bottom-0 left-6 hidden flex-col md:flex gap-2 text-[10px] tracking-[0.2em] md:left-14"
            style={{ "--wd": "3.1s" } as React.CSSProperties}
          >
            <span>SCROLL</span>
            <span className="scroll-line block h-10 w-px bg-white" />
          </div>
        </section>

        {/* この仕事に、人生をかける。 */}
        <section className="relative overflow-hidden bg-[#084a31] text-white">
          <div className="absolute inset-0 bg-gradient-to-r from-[#07432c] via-[#0b5a3b] to-[#157349]" />
          <div className="relative mx-auto grid max-w-[1560px] lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]">
            <div className="px-6 py-16 md:px-14 lg:py-20">
              <h2 data-reveal="" className="font-serif text-[clamp(1.6rem,2.6vw,2.2rem)] font-bold leading-[1.6] tracking-[0.1em]">
                この仕事に、
                <br />
                人生をかける。
              </h2>
              <p data-reveal="" className="mt-8 font-serif text-[15px] leading-[2] tracking-[0.1em] text-white/90">
                長距離を走る人も、地域を支える人も。
                <br />
                それぞれの道で、挑戦を続ける
                <br />
                トラック運転手たちがいる。
              </p>
              <p data-reveal="" className="mt-5 font-serif text-[15px] leading-[2] tracking-[0.08em] text-white/90">
                免許や経歴だけではわからない、
                <br className="hidden xl:block" />
                その人の想いと仕事ぶりを伝えます。
              </p>
              <Button href="/#feature" variant="outline-light" className="mt-9 w-full sm:w-auto" reveal>
                特集・インタビューを見る
              </Button>
            </div>
            <div className="relative flex h-[300px] sm:h-[380px] lg:h-auto lg:min-h-[460px]">
              <Photo
                src="/images/portrait-yamamoto.webp"
                alt=""
                className="slant -mr-[9%] h-full flex-1"
                reveal="up"
                position="62% 25%"
                sizes="30vw"
              />
              <Photo
                src="/images/portrait-takahashi.webp"
                alt=""
                className="slant -mr-[9%] h-full flex-1"
                reveal="up"
                position="62% 20%"
                sizes="30vw"
              />
              <Photo
                src="/images/road-morning.webp"
                alt=""
                className="slant-last h-full flex-1"
                reveal="up"
                position="78% center"
                sizes="30vw"
              />
            </div>
          </div>
        </section>

        {/* このメディアについて */}
        <section id="about" className="scroll-mt-6 bg-gradient-to-b from-white to-pale">
          <div className="mx-auto max-w-[1360px] px-6 py-16 md:px-14 lg:py-20">
            <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,6fr)_minmax(0,7fr)] lg:items-center">
              <div data-reveal="stagger">
                <p className="font-serif text-[11px] tracking-[0.35em] text-sub">ABOUT</p>
                <h2 className="mt-5 font-serif text-[clamp(1.6rem,2.5vw,2.1rem)] font-bold leading-[1.6] tracking-[0.08em]">
                  運ぶ人を知れば、
                  <br />
                  任せたい理由が見つかる。
                </h2>
                <p className="mt-7 text-[15px] leading-[2.1] text-ink/85">
                  店に並ぶ食品も、工場に届く部品も、玄関先の荷物も。
                  私たちの暮らしにあるモノのほとんどは、誰かがトラックで運んでいます。
                  つくる人と受け取る人のあいだには、いつもドライバーがいます。
                </p>
                <p className="mt-4 text-[15px] leading-[2.1] text-ink/85">
                  同じ荷物、同じ道でも、誰が運ぶかで仕事は変わります。
                  Truck Professionals は、ハンドルを握る一人ひとりの歩みと想いを伝え、
                  企業との新しい出会いをつくるメディアです。
                </p>
              </div>

              {/* 道の図: つくる人と受け取る人のあいだを、運ぶ人がつなぐ。凡例は離さず、図に直接書き込む */}
              <figure data-reveal="">
                <svg
                  viewBox="0 0 520 240"
                  className="h-auto w-full"
                  fill="none"
                  role="img"
                  aria-label="道の図。つくる人と受け取る人のあいだを、運ぶ人であるトラックドライバーがつないでいる。"
                >
                  <path d="M60 120h400" className="stroke-forest" strokeWidth="14" strokeLinecap="round" />
                  <path d="M76 120h368" className="stroke-white" strokeWidth="2" strokeDasharray="14 12" />
                  {/* 引き出し線 */}
                  <path d="M260 146v34" className="stroke-sub" strokeWidth="1" />
                  {[60, 460].map((x) => (
                    <circle key={x} cx={x} cy="120" r="13" className="fill-white stroke-forest" strokeWidth="3" />
                  ))}
                  <circle cx="260" cy="120" r="26" className="fill-accent stroke-white" strokeWidth="4" />
                  {/* トラック */}
                  <path
                    d="M246 111h16v15h-16zM262 115h6l5 5v6h-11zM251 129a2.500 2.500 0 1 0 0 .01M267 129a2.500 2.500 0 1 0 0 .01"
                    className="fill-white"
                  />
                  <text x="60" y="84" textAnchor="middle" fontSize="16" letterSpacing="1.2" className="fill-forest font-bold">
                    つくる人
                  </text>
                  <text x="460" y="84" textAnchor="middle" fontSize="16" letterSpacing="1.2" className="fill-forest font-bold">
                    受け取る人
                  </text>
                  <text x="260" y="204" textAnchor="middle" fontSize="16" letterSpacing="1.2" className="fill-accent font-bold">
                    運ぶ人 ＝ トラックドライバー
                  </text>
                </svg>
              </figure>
            </div>

            <div data-reveal="stagger" className="mt-14 grid gap-x-12 gap-y-9 border-t border-line pt-10 md:grid-cols-2 lg:mt-16">
              {[
                {
                  en: "PRIDE",
                  ja: "走る誇り",
                  text: "無事に届けて当たり前。その当たり前を、毎日積み重ねている人たちがいます。語られることの少ない仕事へのこだわりと誇りを、一人ずつ紹介します。",
                },
                {
                  en: "FUTURE",
                  ja: "運ぶ未来",
                  text: "免許や経歴だけでは見えない人柄や想いまで伝えることで、企業と、信頼して任せられるドライバーとの出会いをつくります。その出会いが、物流のこれからを支えます。",
                },
              ].map((m) => (
                <div key={m.en}>
                  <p className="flex items-baseline gap-4">
                    <span className="text-[22px] font-bold leading-none tracking-[0.3em] text-forest">{m.en}</span>
                    <span className="font-serif text-[15px] font-bold tracking-[0.1em] text-accent">{m.ja}</span>
                  </p>
                  <p className="mt-4 text-sm leading-[2] text-ink/85">{m.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 探す導線 */}
        <section className="relative overflow-hidden bg-forest-deep">
          <Photo
            src="/images/road-green.webp"
            className="parallax !absolute inset-0 opacity-70"
            position="center 60%"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a7a50]/50 to-[#063826]/60" />
          <div className="relative mx-auto max-w-[1200px] px-5 py-10 md:py-12">
            <div data-reveal="" className="flex flex-col gap-6 bg-[#0a5a3a]/85 px-6 py-8 md:px-12 lg:flex-row lg:items-center lg:justify-between">
              <div data-reveal="stagger" className="text-white">
                <h2 className="font-serif text-[clamp(1.4rem,2.3vw,1.9rem)] font-bold tracking-[0.1em]">
                  トラック運転手の
                  <br className="sm:hidden" />
                  プロフェッショナルを探す
                </h2>
                <p className="mt-2 text-[13px] tracking-wide text-white/85 sm:text-sm sm:tracking-wider">
                  職種・免許・経験・地域などから検索できます
                </p>
              </div>
              <Button href="/professionals" variant="white" size="lg" className="w-full shrink-0 md:w-auto md:min-w-[320px]" reveal>
                プロフェッショナルを探す
              </Button>
            </div>
          </div>
        </section>

        {/* 特集 */}
        <section id="feature" className="bg-gradient-to-b from-pale to-white">
          <div className="mx-auto grid max-w-[1360px] gap-10 px-6 py-12 md:px-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,11fr)] lg:items-center lg:py-10">
            <div data-reveal="stagger">
              <p className="font-serif text-[11px] tracking-[0.35em] text-sub">FEATURE</p>
              <h2 className="mt-5 font-serif text-[clamp(1.6rem,2.5vw,2.1rem)] font-bold leading-[1.6] tracking-[0.08em]">
                トラック運転手の、
                <br />
                生きざまに迫る。
              </h2>
              <p className="mt-6 text-[15px] leading-[2] text-ink/85">
                仕事に懸ける想い、乗り越えてきた道、そしてこれからの夢。
                <br />
                プロフェッショナルたちのストーリーをお届けします。
              </p>
              <Button href="/professionals" variant="outline-dark" className="mt-8 w-full sm:w-auto">
                特集・インタビューをもっと見る
              </Button>
            </div>
            <div className="no-scrollbar -mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-5 sm:overflow-visible sm:px-0">
              {FEATURES.map((f) => (
                <Link key={f.image} href={f.href} data-slide="" className="group relative block aspect-[8/9] w-[72%] shrink-0 snap-center overflow-hidden sm:w-auto">
                  <Photo
                    src={f.image}
                    className="!absolute inset-0"
                    imgClassName="transition-transform duration-700 group-hover:scale-105"
                    position="62% 20%"
                    sizes="(min-width: 640px) 25vw, 72vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#063826]/85 via-transparent to-transparent" />
                  <p className="absolute inset-x-5 bottom-4 font-serif text-[17px] leading-[1.7] sm:max-lg:inset-x-3 sm:max-lg:text-[14px] tracking-[0.08em] text-white">
                    {f.copy[0]}
                    <br />
                    {f.copy[1]}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <ContactBanner />
      </main>
      <Footer />
    </>
  );
}
