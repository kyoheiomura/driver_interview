import type { Metadata } from "next";
import { Noto_Sans_JP, Noto_Serif_JP, Zen_Kurenaido } from "next/font/google";
import ScrollFx from "@/components/ScrollFx";
import "./globals.css";

const notoSans = Noto_Sans_JP({
  variable: "--font-noto-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

const notoSerif = Noto_Serif_JP({
  variable: "--font-noto-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const hand = Zen_Kurenaido({
  variable: "--font-hand",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Truck Professionals｜トラックドライバーのプロフェッショナルと企業をつなぐ",
    template: "%s｜Truck Professionals",
  },
  description:
    "走る誇り、運ぶ未来。日本の物流を支えるトラックドライバー一人ひとりの想いと実力を伝え、企業との新しい出会いをつくるメディアです。",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ja"
      suppressHydrationWarning
      className={`${notoSans.variable} ${notoSerif.variable} ${hand.variable} antialiased`}
    >
      <body className="flex min-h-screen flex-col">
        {/* 初回描画の前に演出用クラスを付ける（JS無効時は全要素がそのまま見える） */}
        <script dangerouslySetInnerHTML={{ __html: `document.documentElement.classList.add("fx")` }} />
        {children}
        <ScrollFx />
      </body>
    </html>
  );
}
