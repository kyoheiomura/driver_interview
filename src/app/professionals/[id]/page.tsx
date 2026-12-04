import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Disclosure, DisclosureButton, DisclosurePanel } from "@/components/Disclosure";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { Button, Photo } from "@/components/ui";
import { getProfessional, professionals } from "@/lib/professionals";

export const instant = false;

export function generateStaticParams() {
  return professionals.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: PageProps<"/professionals/[id]">): Promise<Metadata> {
  const { id } = await params;
  const p = getProfessional(id);
  if (!p) return {};
  return {
    title: `${p.name}（${p.badge}）`,
    description: `${p.heroCatch.join("")}${p.heroSub}`,
  };
}

function Lines({ lines, flow = false }: { lines: string[]; flow?: boolean }) {
  return (
    <>
      {lines.map((l) => (
        <span key={l} className={flow ? "lg:block" : "block"}>
          {l}
        </span>
      ))}
    </>
  );
}

function Heading({ no, children, small }: { no: string; children: React.ReactNode; small?: string }) {
  return (
    <div className="flex items-end gap-3">
      <h2 className="flex shrink-0 items-baseline gap-3 border-b border-[#7fa893] pb-1 font-serif text-[17px] font-bold tracking-[0.1em] text-ink">
        <span className="text-[18px] font-medium">{no}</span>
        <span>
          {small && <span className="mr-1 text-xs">{small}</span>}
          {children}
        </span>
      </h2>
      <span data-reveal="line" className="mb-px h-px flex-1 bg-line" />
    </div>
  );
}

function Title({ lines }: { lines: string[] }) {
  return (
    <p className="mt-5 font-serif text-[19px] font-bold leading-[1.65] tracking-[0.08em] text-forest">
      <Lines lines={lines} />
    </p>
  );
}

function Body({ lines }: { lines: string[] }) {
  return (
    <p className="mt-3 text-sm leading-[1.9] text-ink/85 lg:text-[13px]">
      <Lines lines={lines} flow />
    </p>
  );
}

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block rounded-full bg-pill px-4 py-1 text-[11px] font-bold tracking-wider text-forest">
      {children}
    </span>
  );
}

/** 開いた中身の1項目（小見出し＋本文） */
function Item({ label, title, children }: { label?: string; title: string; children: React.ReactNode }) {
  return (
    <li className="grid gap-x-5 gap-y-1 sm:grid-cols-[5.5em_minmax(0,1fr)]">
      {label && (
        <span className="font-serif text-[13px] font-bold tracking-[0.1em] text-accent sm:pt-0.5">{label}</span>
      )}
      <div className={label ? "" : "sm:col-span-2"}>
        <p className="font-serif text-[15px] font-bold leading-[1.7] tracking-[0.06em] text-forest">{title}</p>
        <p className="mt-1 text-[13px] leading-[1.9] text-ink/85">{children}</p>
      </div>
    </li>
  );
}

export default async function ProfessionalPage({ params }: PageProps<"/professionals/[id]">) {
  const { id } = await params;
  const p = getProfessional(id);
  if (!p) notFound();
  const san = `${p.name.split(" ")[0]}さん`;
  // 横長のヒーロー専用写真があるかどうか（無ければポートレートを右寄せで使う）
  const wide = p.heroImage !== p.image;
  const lt = p.lettering;
  const [l, r] = lt.split;
  const d = p.detail;

  return (
    <>
      <Header variant="overlay-light" />
      <main className="bg-white">
        {/* ヒーロー */}
        <section className="relative h-[460px] lg:h-[clamp(420px,33.5vw,520px)] overflow-hidden bg-gradient-to-br from-[#2fa46c] via-[#7fd1a3] to-[#cdeedb] text-white">
          <Photo
            src={p.heroImage}
            alt={p.name}
            className={
              wide
                ? "hero-zoom !absolute inset-0"
                : "hero-zoom fade-left-lg !absolute inset-y-0 right-0 w-full lg:w-[44%]"
            }
            imgClassName={wide ? "object-[82%_center] lg:object-[center_12%]" : "object-[50%_15%] lg:object-[65%_15%]"}
            sizes={wide ? "100vw" : "(min-width: 1024px) 44vw, 100vw"}
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#16824f]/95 via-[#1f9a60]/55 to-[#1f9a60]/5 lg:bg-gradient-to-r lg:from-[#1f9a60]/80 lg:via-[#62c08e]/40 lg:to-transparent" />
          <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white/85 to-transparent" />
          <div className="relative mx-auto flex h-full max-w-[1360px] flex-col justify-end px-6 pb-14 lg:justify-center lg:px-20 lg:pb-0 lg:pt-14">
            <span className="grow-x block h-px w-14 bg-white/90" />
            {/* 見出しはトップと同じ筆ペンの書き文字（画像）。読み上げ・検索用にテキストも持たせる */}
            <h1
              className="relative mt-6 w-[min(86vw,calc(var(--ar)*190px))] lg:w-[min(50vw,calc(var(--ar)*clamp(170px,15.5vw,240px)))]"
              style={
                {
                  "--ar": (lt.width / lt.height).toFixed(3),
                } as React.CSSProperties
              }
            >
              <span className="sr-only">{p.heroCatch.join("")}</span>
              {/* 同じ画像を2枚重ね、行の間を通る斜めの線で上の行・下の行に切り分けて順番に書き出す */}
              {[
                {
                  clip: `polygon(0 0, 100% 0, 100% ${r}%, 0 ${l}%)`,
                  delay: "0.3s",
                  pos: "",
                },
                {
                  clip: `polygon(0 ${l}%, 100% ${r}%, 100% 100%, 0 100%)`,
                  delay: "1.2s",
                  pos: "absolute inset-0",
                },
              ].map((line, i) => (
                <span key={i} className={`block ${line.pos}`} style={{ clipPath: line.clip }}>
                  <Image
                    src={lt.src}
                    alt=""
                    width={lt.width}
                    height={lt.height}
                    priority
                    quality={90}
                    sizes="(min-width: 1024px) 50vw, 86vw"
                    className="write-img h-auto w-full drop-shadow-[0_2px_12px_rgba(8,70,42,0.55)]"
                    style={{ "--wd": line.delay } as React.CSSProperties}
                  />
                </span>
              ))}
            </h1>
            <p
              style={{ "--wd": "2.3s" } as React.CSSProperties}
              className="rise mt-5 font-serif text-[clamp(0.95rem,1.6vw,1.3rem)] tracking-[0.12em] drop-shadow-[0_1px_6px_rgba(10,80,48,0.45)]"
            >
              {p.heroSub}
            </p>
            <span className="mt-7 hidden h-px w-14 bg-white/90 lg:block" />
          </div>
        </section>

        <div className="mx-auto max-w-[1360px] px-5 lg:px-11">
          {/* プロフィール + 01 / 02 */}
          <div className="grid gap-x-10 gap-y-8 lg:grid-cols-[310px_minmax(0,1fr)]">
            <aside
              data-reveal=""
              className="relative z-10 -mt-6 h-fit rounded-md bg-pale px-7 pb-8 pt-6 shadow-[0_2px_14px_rgba(11,70,45,0.12)] lg:-mt-2"
            >
              <div data-reveal="stagger">
                <span className="inline-block rounded-full bg-accent px-4 py-1 text-xs font-bold tracking-widest text-white">
                  {p.badge}
                </span>
                <p className="mt-3 font-serif text-[34px] font-medium lg:text-[40px] leading-tight tracking-[0.08em] text-ink">
                  {p.name}
                </p>
                <p className="mt-1 font-serif text-[17px] tracking-[0.1em] text-ink/85">{p.romaji}</p>
                <dl className="mt-5 space-y-4 border-y border-line py-5 text-[15px] text-ink">
                  <div className="flex gap-4">
                    <dt aria-label="対応車両">
                      <svg viewBox="0 0 20 20" className="mt-0.5 h-5 w-5 text-forest" fill="currentColor" aria-hidden>
                        <path d="M1 4.500A1.500 1.500 0 0 1 2.500 3h8A1.500 1.500 0 0 1 12 4.500V6h3.200a1.500 1.500 0 0 1 1.200.600l2.300 3.067a1.500 1.500 0 0 1 .3.900V14a1 1 0 0 1-1 1h-1.050a2.500 2.500 0 0 1-4.900 0h-4.100a2.500 2.500 0 0 1-4.900 0H2a1 1 0 0 1-1-1V4.500ZM12 7.500V11h5.250L15.200 7.500H12ZM5.500 13.500a1 1 0 1 0 0 2 1 1 0 0 0 0-2Zm9 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2Z" />
                      </svg>
                    </dt>
                    <dd className="leading-snug">{p.vehicle}</dd>
                  </div>
                  <div className="flex gap-4">
                    <dt aria-label="経験年数">
                      <svg
                        viewBox="0 0 20 20"
                        className="mt-0.5 h-5 w-5 text-forest"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        aria-hidden
                      >
                        <rect x="2" y="4" width="16" height="14" rx="1" />
                        <path d="M2 8h16M6 2v4M14 2v4M5.5 11.5h2M9 11.5h2M12.5 11.5h2M5.5 14.5h2M9 14.5h2" />
                      </svg>
                    </dt>
                    <dd>ドライバー歴 {p.years}年</dd>
                  </div>
                  <div className="flex gap-4">
                    <dt aria-label="活動エリア">
                      <svg viewBox="0 0 20 20" className="mt-0.5 h-5 w-5 text-forest" fill="currentColor" aria-hidden>
                        <path d="M10 1a6.5 6.5 0 0 0-6.5 6.5C3.500 12 10 19 10 19s6.500-7 6.500-11.500A6.500 6.500 0 0 0 10 1Zm0 9a2.500 2.500 0 1 1 0-5 2.500 2.500 0 0 1 0 5Z" />
                      </svg>
                    </dt>
                    <dd className="leading-snug">
                      {p.area}
                      {p.area.includes(p.region) ? null : (
                        <>
                          <br />
                          <span className="text-[13px] text-sub">拠点：{p.region}</span>
                        </>
                      )}
                    </dd>
                  </div>
                </dl>
                <p className="mt-5 font-serif text-[14px] leading-[2] tracking-[0.08em] text-ink/90">
                  <Lines lines={p.motto} />
                </p>
              </div>
            </aside>

            <div className="space-y-10 pt-2 lg:space-y-9 lg:pt-8">
              {/* 01 */}
              <section className="grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)]">
                <div data-reveal="stagger">
                  <Heading no="01">この人について</Heading>
                  {p.about.map((para) => (
                    <p
                      key={para}
                      className="mt-5 font-serif text-[15px] leading-[2] lg:text-[14px] tracking-[0.06em] text-ink first-of-type:mt-7"
                    >
                      <Lines lines={para.split("\n")} flow />
                    </p>
                  ))}
                  <div data-reveal="stagger" className="mt-6 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <Pill key={t}>{t}</Pill>
                    ))}
                  </div>
                </div>
                <div className="grid aspect-[19/10] grid-cols-[minmax(0,68fr)_minmax(0,31fr)] gap-1.5">
                  <Photo
                    src={p.image}
                    alt={p.name}
                    position="60% 15%"
                    reveal="wipe"
                  />
                  <div className="grid grid-rows-[55fr_43fr] gap-1.5">
                    <Photo src="/images/truck-front.webp" sizes="20vw" reveal="wipe" />
                    <Photo src="/images/gloves.webp" sizes="20vw" reveal="wipe" />
                  </div>
                </div>
              </section>

              {/* 02 */}
              <Disclosure>
                <div className="grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
                  <div data-reveal="stagger">
                    <Heading no="02">仕事に懸ける想い</Heading>
                    <Title lines={p.quote} />
                    <Body lines={p.quoteNote} />
                    <DisclosureButton variant="forest" size="sm" className="mt-5 w-full rounded-sm sm:w-auto">
                      インタビューを読む
                    </DisclosureButton>
                  </div>
                  <Photo
                    reveal="wipe"
                    src="/images/cab-driving.webp"
                    alt=""
                    className="aspect-[16/9] lg:mt-[-6px] lg:aspect-[7/3]"
                    position="center 30%"
                  />
                </div>
                <DisclosurePanel>
                  <dl className="space-y-5">
                    {d.interview.map((qa) => (
                      <div key={qa.q}>
                        <dt className="flex gap-3 font-serif text-[15px] font-bold leading-[1.7] tracking-[0.06em] text-forest">
                          <span className="text-accent">Q.</span>
                          {qa.q}
                        </dt>
                        <dd className="mt-1.5 flex gap-3 text-[13px] leading-[1.9] text-ink/85">
                          <span className="font-serif text-[15px] font-bold leading-[1.6] text-sub">A.</span>
                          {qa.a}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </DisclosurePanel>
              </Disclosure>
            </div>
          </div>

          {/* 03 */}
          <Disclosure id="story" className="mt-10 scroll-mt-6 lg:mt-5">
            <div className="grid gap-6 lg:gap-8 lg:grid-cols-[minmax(0,43fr)_minmax(0,54fr)]">
              <Photo
                reveal="wipe"
                src="/images/wheel-hands.webp"
                alt=""
                className="aspect-[16/9] rounded-sm lg:aspect-[7/3] shadow-[0_2px_10px_rgba(11,70,45,0.15)]"
              />
              <div data-reveal="stagger" className="lg:pt-3">
                <div className="lg:max-w-[150px]">
                  <Heading no="03">これまでの歩み</Heading>
                </div>
                <Title lines={p.story.title} />
                <Body lines={p.story.body} />
                <DisclosureButton className="mt-4 w-full rounded-sm sm:w-auto">詳しく見る</DisclosureButton>
              </div>
            </div>
            <DisclosurePanel>
              <ol className="grid gap-x-10 gap-y-5 lg:grid-cols-2">
                {d.timeline.map((t) => (
                  <Item key={t.year} label={t.year} title={t.title}>
                    {t.text}
                  </Item>
                ))}
              </ol>
            </DisclosurePanel>
          </Disclosure>

          {/* 04 / 05 */}
          <div id="strength" className="mt-10 grid scroll-mt-6 gap-x-5 gap-y-10 lg:mt-7 lg:grid-cols-2 lg:gap-y-8">
            <Disclosure className="lg:border-r lg:border-line lg:pr-5">
              <div className="grid gap-5 sm:grid-cols-[minmax(0,3fr)_minmax(0,5fr)] sm:gap-4">
                <Photo
                  reveal="wipe"
                  src="/images/highway.webp"
                  alt=""
                  className="aspect-[16/9] sm:aspect-[8/7]"
                  sizes="(min-width: 640px) 20vw, 100vw"
                  position="center 30%"
                />
                <div data-reveal="stagger">
                  <Heading no="04">得意なこと・こだわり</Heading>
                  <Title lines={p.strength.title} />
                  <Body lines={p.strength.body} />
                  <DisclosureButton className="mt-4 w-full rounded-sm sm:w-auto lg:mt-3">
                    得意な輸送を見る
                  </DisclosureButton>
                </div>
              </div>
              <DisclosurePanel>
                <ul className="space-y-5">
                  {d.strengths.map((pj) => (
                    <li key={pj.name}>
                      <p className="font-serif text-[15px] font-bold leading-[1.7] tracking-[0.06em] text-forest">
                        {pj.name}
                      </p>
                      <p className="mt-0.5 text-[11px] font-bold tracking-wider text-accent">{pj.meta}</p>
                      <p className="mt-1 text-[13px] leading-[1.9] text-ink/85">{pj.text}</p>
                    </li>
                  ))}
                </ul>
              </DisclosurePanel>
            </Disclosure>
            <Disclosure id="safety" className="scroll-mt-6">
              <div className="grid gap-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,3fr)]">
                <Photo
                  reveal="wipe"
                  src="/images/inspection.webp"
                  alt=""
                  className="aspect-[16/9] sm:aspect-[4/5]"
                  sizes="(min-width: 640px) 15vw, 100vw"
                  position="center 60%"
                />
                <div data-reveal="stagger">
                  <Heading no="05">安全への想い</Heading>
                  <Title lines={p.safety.title} />
                  <Body lines={p.safety.body} />
                  <DisclosureButton className="mt-4 w-full rounded-sm sm:w-auto lg:mt-3">詳しく見る</DisclosureButton>
                </div>
              </div>
              <DisclosurePanel>
                <ol className="space-y-5">
                  {d.promises.map((pr, i) => (
                    <Item key={pr.title} label={`約束 ${i + 1}`} title={pr.title}>
                      {pr.text}
                    </Item>
                  ))}
                </ol>
              </DisclosurePanel>
            </Disclosure>
          </div>

          {/* 06 / 07 */}
          <div className="mt-10 grid gap-x-8 gap-y-10 border-t border-line pb-12 pt-8 lg:mt-6 lg:gap-y-8 lg:pb-8 lg:pt-3 lg:grid-cols-[minmax(0,45fr)_minmax(0,54fr)]">
            <section data-reveal="stagger">
              <h2 className="flex items-baseline gap-3 font-serif text-[17px] font-bold tracking-[0.1em]">
                <span className="text-[18px] font-medium">06</span>
                保有資格・スキル
              </h2>
              <div className="mt-4 grid gap-6 sm:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
                <ul data-reveal="stagger" className="space-y-2.5">
                  {p.licenses.map((l) => (
                    <li
                      key={l}
                      className="flex items-center gap-3 font-serif text-[15px] tracking-[0.06em] lg:text-[14px]"
                    >
                      <svg
                        viewBox="0 0 18 18"
                        className="h-[18px] w-[18px] shrink-0 text-forest"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.3"
                        aria-hidden
                      >
                        <rect x="1.5" y="1.5" width="15" height="15" rx="1" />
                        <path d="M5 9.500l3 3 5.500-7" />
                      </svg>
                      {l}
                    </li>
                  ))}
                </ul>
                <div>
                  <p className="font-serif text-[13px] font-bold tracking-wider">得意な輸送</p>
                  <div data-reveal="stagger" className="mt-3 flex flex-wrap gap-2">
                    {p.fields.map((f) => (
                      <Pill key={f}>{f}</Pill>
                    ))}
                  </div>
                </div>
              </div>
            </section>
            <Disclosure id="future" className="scroll-mt-6">
              <div className="grid gap-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
                <div data-reveal="stagger">
                  <h2 className="flex items-baseline gap-2 font-serif font-bold tracking-[0.08em]">
                    <span className="border-b border-[#7fa893] text-[18px] font-medium">07</span>
                    <span className="text-[15px] lg:text-[13px]">これから目指すもの</span>
                  </h2>
                  <p className="mt-4 font-serif text-[19px] font-bold leading-[1.65] tracking-[0.06em] text-forest lg:mt-3 lg:text-[16px]">
                    <Lines lines={p.future.title} />
                  </p>
                  <p className="mt-3 text-sm leading-[1.9] text-ink/85 lg:mt-2 lg:text-[11px] lg:leading-[1.8]">
                    <Lines lines={p.future.body} flow />
                  </p>
                  <DisclosureButton className="mt-4 w-full rounded-sm sm:w-auto lg:mt-3">詳しく見る</DisclosureButton>
                </div>
                <Photo
                  reveal="wipe"
                  src="/images/road-ahead.webp"
                  alt=""
                  className="aspect-[16/9] self-start sm:aspect-[2/1]"
                  sizes="(min-width: 640px) 25vw, 100vw"
                />
              </div>
              <DisclosurePanel>
                <ul className="space-y-5">
                  {d.vision.map((v) => (
                    <Item key={v.title} title={v.title}>
                      {v.text}
                    </Item>
                  ))}
                </ul>
              </DisclosurePanel>
            </Disclosure>
          </div>
        </div>

        {/* CTA */}
        <section id="cta" className="relative overflow-hidden bg-forest-deep text-white">
          <Photo
            src="/images/road-green.webp"
            className="parallax !absolute inset-0 opacity-60"
            position="right center"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0b5a3b]/90 via-[#0f6a45]/75 to-[#0f6a45]/30" />
          <div data-reveal="stagger" className="relative mx-auto max-w-[1100px] px-6 py-14 text-center lg:py-16">
            <h2 className="font-serif text-[clamp(1.25rem,2.6vw,2rem)] font-medium tracking-[0.08em] lg:tracking-[0.12em]">
              この人と、一緒に仕事をしませんか。
            </h2>
            <p className="mt-4 text-sm tracking-wide text-white/90 lg:text-[15px] lg:tracking-wider">
              {san}
              の経験や想いに興味を持たれた企業様は、ぜひお問い合わせください。
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-5 sm:flex-row">
              <Button
                href="mailto:contact@example.com"
                variant="outline-light"
                className="w-full rounded-sm sm:max-w-[280px]"
              >
                お問い合わせに進む
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      {/* モバイル: 追従する問い合わせ導線 */}
      <div className="h-[76px] bg-forest-deep lg:hidden" />
      <div className="rise fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white/95 px-4 py-3 shadow-[0_-4px_16px_rgba(11,70,45,0.1)] backdrop-blur lg:hidden">
        <Button href="mailto:contact@example.com" className="w-full rounded-sm">
          {san}について問い合わせる
        </Button>
      </div>
    </>
  );
}
