"use client";

import { useEffect } from "react";

const EASE_OUT = "cubic-bezier(0.16, 1, 0.3, 1)";
const EASE_IN_OUT = "cubic-bezier(0.77, 0, 0.18, 1)";

/**
 * [data-reveal] が付いた要素を、画面に入ったタイミングで表示する。
 * 種類: 無印=下からふわっと / "stagger"=子要素を順番に / "wipe"=写真が横から開く / "line"=線が伸びる
 * 同時に入った要素は少しずつ時間差をつける。
 *
 * 初期の「隠れた状態」は globals.css 側で定義し、ここでは Web Animations API で
 * 上書き再生するだけにしている（class / style / 属性を書き換えると React の
 * ハイドレーションと食い違うため、DOM の属性には触らない）。
 */
function play(el: HTMLElement, delay: number) {
  const kind = el.dataset.reveal;
  const base = { delay, fill: "both" as const };

  if (kind === "wipe") {
    const img = el.querySelector("img");
    if (!img) return;
    img.animate(
      { clipPath: ["inset(0 100% 0 0)", "inset(0 0 0 0)"] },
      { ...base, duration: 1250, easing: EASE_IN_OUT },
    );
    img.animate({ transform: ["scale(1.2)", "scale(1)"] }, { ...base, duration: 1900, easing: EASE_OUT });
    return;
  }
  if (kind === "line") {
    el.animate(
      { transform: ["scaleX(0)", "scaleX(1)"] },
      { ...base, delay: delay + 200, duration: 1300, easing: EASE_IN_OUT },
    );
    return;
  }
  if (kind === "stagger") {
    // 中の要素（見出し→本文→ボタン…）を上から順に、少しずつ遅らせて出す
    [...el.children].forEach((c, i) => rise(c as HTMLElement, delay + Math.min(i, 10) * 110, 26));
    return;
  }
  rise(el, delay, 32);
}

function rise(el: HTMLElement, delay: number, distance: number) {
  const base = { delay, fill: "both" as const, easing: EASE_OUT };
  el.animate({ opacity: [0, 1] }, { ...base, duration: 1000 });
  el.animate({ transform: [`translateY(${distance}px)`, "translateY(0)"] }, { ...base, duration: 1200 });
}

/**
 * [data-slide] のカード: スクロール量に連動して、左の列は左から・右の列は右から・
 * 中央の列は下から滑り込みながら濃くなる（スクロールを戻すと逆再生）。
 * 読み込み時点で画面内にあるカードは、スクロールを待たずに順番に入ってくる。
 */
type Slide = { el: HTMLElement; anim: Animation; cur: number; col: number; intro: boolean; born: number };

function makeSlide(el: HTMLElement, index: number): Slide {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const rect = el.getBoundingClientRect();
  const box = (el.parentElement ?? el).getBoundingClientRect();
  const center = (rect.left + rect.width / 2 - box.left) / Math.max(box.width, 1);
  const single = rect.width > box.width * 0.8; // 1列表示のときは左右交互
  const dir = single ? (index % 2 ? 1 : -1) : center < 0.4 ? -1 : center > 0.6 ? 1 : 0;
  const shift = Math.min(vw * (single ? 0.3 : 0.2), 300);
  const from = dir === 0 ? "translate3d(0, 72px, 0)" : `translate3d(${dir * shift}px, 0, 0)`;
  const anim = el.animate(
    [
      { opacity: 0, transform: from },
      { opacity: 1, transform: "translate3d(0, 0, 0)" },
    ],
    { duration: 1000, fill: "both", easing: "cubic-bezier(0.22, 0.61, 0.36, 1)" },
  );
  anim.pause();
  const col = single ? 0 : Math.round(center * 2); // 0=左 1=中央 2=右
  return { el, anim, cur: 0, col, intro: rect.top < vh && rect.bottom > 0, born: performance.now() };
}

export default function ScrollFx() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // ── スクロール連動のカード ──
    let slides: Slide[] = [];
    let raf = 0;
    const tick = () => {
      raf = 0;
      const vh = window.innerHeight;
      const now = performance.now();
      let moving = false;
      slides = slides.filter((s) => s.el.isConnected);
      for (const s of slides) {
        // transform の影響を受けない縦位置で進み具合を決める
        const top = s.el.getBoundingClientRect().top;
        const raw = (vh * 0.98 - top) / (vh * 0.42);
        const scrolled = Math.min(1, Math.max(0, raw * 1.2 - s.col * 0.1));
        const intro = s.intro && now - s.born > 250 + s.col * 140 ? 1 : 0;
        const target = Math.max(scrolled, intro);
        const next = s.cur + (target - s.cur) * (s.intro ? 0.07 : 0.14);
        s.cur = Math.abs(target - next) < 0.001 ? target : next;
        s.anim.currentTime = s.cur * 1000;
        if (s.cur !== target || (s.intro && !intro)) moving = true;
      }
      if (moving) raf = requestAnimationFrame(tick);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const slideSeen = new WeakSet<Element>();
    const scanSlides = (root: ParentNode) => {
      const found = [...root.querySelectorAll<HTMLElement>("[data-slide]")].filter((el) => !slideSeen.has(el));
      found.forEach((el) => {
        slideSeen.add(el);
        const siblings = el.parentElement ? [...el.parentElement.children] : [el];
        slides.push(makeSlide(el, siblings.indexOf(el)));
      });
      if (found.length) kick();
    };
    scanSlides(document);
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick);

    const seen = new WeakSet<Element>();
    const pending = new Set<HTMLElement>();
    const io = new IntersectionObserver(
      (entries) => {
        const shown = entries
          .filter((e) => e.isIntersecting)
          .map((e) => e.target as HTMLElement)
          .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
        shown.forEach((el, i) => {
          io.unobserve(el);
          pending.delete(el);
          play(el, Math.min(i, 6) * 90);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    const watch = (el: Element) => {
      if (seen.has(el)) return;
      seen.add(el);
      pending.add(el as HTMLElement);
      io.observe(el);
    };
    // ページの一番下では、判定ラインに届かない要素（背の高い画面でのフッター等）が
    // 隠れたままにならないよう、画面内に残っているものをすべて表示する
    const flush = () => {
      if (!pending.size) return;
      if (window.innerHeight + window.scrollY < document.documentElement.scrollHeight - 4) return;
      let i = 0;
      for (const el of [...pending]) {
        const r = el.getBoundingClientRect();
        if (r.top >= window.innerHeight || r.bottom <= 0 || !el.offsetParent) continue;
        io.unobserve(el);
        pending.delete(el);
        play(el, Math.min(i++, 6) * 90);
      }
    };
    window.addEventListener("scroll", flush, { passive: true });
    window.addEventListener("resize", flush);
    const flushTimer = window.setTimeout(flush, 400);
    const scan = (root: ParentNode) => root.querySelectorAll("[data-reveal]").forEach(watch);
    scan(document);

    // ページ遷移や絞り込みで後から増えた要素も対象にする
    const mo = new MutationObserver((records) => {
      for (const r of records) {
        r.addedNodes.forEach((n) => {
          if (!(n instanceof HTMLElement)) return;
          if (n.matches("[data-reveal]")) watch(n);
          scan(n);
          scanSlides(n.parentElement ?? n);
        });
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", kick);
      window.removeEventListener("scroll", flush);
      window.removeEventListener("resize", flush);
      window.clearTimeout(flushTimer);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}
