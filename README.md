# AXLE（アクスル）

メディア名は車軸（axle）から。由来の説明はTOPの「AXLEとは」（`/#axle`）、ロゴは `src/components/ui.tsx` の `Logo` / `AxleMark`。

トラックドライバーのプロフェッショナルと企業をつなぐメディアサイト（Next.js App Router / Tailwind CSS v4）。
施工管理版（`../professional_interview`）をもとに、内容をトラックドライバー向けに、色を爽やかなグリーンに変えたもの。

## 起動

```bash
npm install
npm run dev -- -p 3457   # http://localhost:3457
npm run build            # 本番ビルド
```

## ページ

| URL | 内容 | ファイル |
| --- | --- | --- |
| `/` | TOP | `src/app/page.tsx` |
| `/professionals` | プロフェッショナルを探す（絞り込み・並び替え） | `src/app/professionals/page.tsx` / `src/components/SearchPanel.tsx` |
| `/professionals/[id]` | 個人ページ | `src/app/professionals/[id]/page.tsx` |

## 色

色は `src/app/globals.css` の `@theme` にまとめてある（`forest` = 濃い緑、`accent` = 明るい緑 など）。
ヒーローに重ねているグリーンのグラデーションは各ページの「ヒーロー」部分に直接書いてある。

## 人物データの追加・編集

`src/lib/professionals.ts` の `professionals` 配列に追記する。`make()` が共通文面を補うので、
名前・免許・キャッチコピーなど最小限の項目だけで1ページできる。
「詳しく見る」を開いた中身（インタビュー・歩み など）は仮の内容。取材後に一人ずつ差し替える。

## 写真・書き文字

- サイトが読むのは `public/images/*.webp`。
- 元画像（PNG）は `design/photos-original/` と `design/lettering/`、デザインカンプは `design/`。
- 元画像を足したり差し替えたりしたら `python3 scripts/build-images.py` を実行する。
  - `hero-<id>.png`（16:9・人物は右寄せ・左は余白）から、カード用の `portrait-<id>.webp` も自動で切り出す。
  - `lettering/hero-<id>.png`（黒地に白の筆文字・2行）は背景を透明にし、行の分割位置を `src/lib/lettering.json` に書き出す。

## 未対応（仮のもの）

- 「お問い合わせに進む」の宛先は仮の `mailto:contact@example.com`。
- 特集・インタビューの独立ページは未作成（TOP内のセクションへリンク）。
- 人物・写真はすべて架空（写真は画像生成）。
