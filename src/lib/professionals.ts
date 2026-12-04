import letteringData from "./lettering.json";

export type Category = "長距離" | "中・短距離" | "配送" | "宅配" | "特殊車両";

export const CATEGORIES: Category[] = ["長距離", "中・短距離", "配送", "宅配", "特殊車両"];

export const CATEGORY_COLOR: Record<Category, string> = {
  長距離: "bg-[#0b8f52]",
  "中・短距離": "bg-[#0d9488]",
  配送: "bg-[#5a9a1f]",
  宅配: "bg-[#0e8aa8]",
  特殊車両: "bg-[#e07b1a]",
};

/** 絞り込みに使う免許・資格 */
export const QUALS = [
  { value: "large", label: "大型自動車免許" },
  { value: "medium", label: "中型・準中型免許" },
  { value: "towing", label: "けん引免許" },
  { value: "forklift", label: "フォークリフト" },
  { value: "manager", label: "運行管理者" },
] as const;
export type Qual = (typeof QUALS)[number]["value"];

type Block = { title: string[]; body: string[] };

/** ヒーローの書き文字（筆ペンの画像）。split は2行を分ける斜め線の位置（左端・右端の高さ %） */
export type Lettering = {
  src: string;
  width: number;
  height: number;
  split: [number, number];
};

/** 個人ページの「詳しく見る」を開いたときに出す中身 */
export type Detail = {
  interview: { q: string; a: string }[];
  timeline: { year: string; title: string; text: string }[];
  strengths: { name: string; meta: string; text: string }[];
  promises: { title: string; text: string }[];
  vision: { title: string; text: string }[];
};

export type Professional = {
  id: string;
  name: string;
  romaji: string;
  category: Category;
  /** プロフィールカードのバッジ */
  badge: string;
  /** 主な免許 */
  license: string;
  quals: Qual[];
  years: number;
  /** 拠点（都道府県） */
  region: string;
  /** 活動エリア */
  area: string;
  /** 対応車両 */
  vehicle: string;
  image: string;
  imagePosition?: string;
  heroImage: string;
  cardCatch: string[];
  heroCatch: string[];
  lettering: Lettering;
  heroSub: string;
  motto: string[];
  about: string[];
  tags: string[];
  quote: string[];
  quoteNote: string[];
  story: Block;
  strength: Block;
  safety: Block;
  future: Block;
  licenses: string[];
  fields: string[];
  detail: Detail;
};

type Seed = Pick<
  Professional,
  | "id"
  | "name"
  | "romaji"
  | "category"
  | "license"
  | "quals"
  | "years"
  | "region"
  | "area"
  | "vehicle"
  | "cardCatch"
  | "heroCatch"
  | "heroSub"
  | "quote"
  | "tags"
  | "licenses"
  | "fields"
> &
  Partial<Professional>;

/**
 * 書き文字（public/images/lettering-<id>.webp）の大きさと、2行の分割線。
 * heroCatch の文言を変えたら画像を作り直し、scripts/build-images.py を実行すると
 * lettering.json が更新される（元画像は design/lettering/）。
 */
const LETTERING = letteringData as unknown as Record<string, Omit<Lettering, "src">>;

export const topLettering: Lettering = { src: "/images/lettering-top.webp", ...LETTERING.top };

const THIS_YEAR = 2026;

/** 開いたときの中身（いまは仮の内容。取材後に一人ずつ差し替える） */
function makeDetail(s: Seed, san: string): Detail {
  const start = THIS_YEAR - s.years;
  const mid = start + Math.round(s.years / 3);
  const lead = start + Math.round((s.years * 2) / 3);
  return {
    interview: [
      {
        q: "この仕事を続けてこられた理由は？",
        a: `届けた先で「待ってたよ」と言ってもらえる瞬間があるからです。${s.years}年走ってきても、荷物を降ろし終えたときの安堵感は変わりません。`,
      },
      {
        q: "運転中、いちばん大切にしていることは？",
        a: "「だろう」で走らないことです。見えない場所には必ず誰かがいると考えて、早めの確認と余裕のある車間を徹底しています。",
      },
      {
        q: "一緒に働く企業に伝えたいことは？",
        a: `${s.fields[0]}をはじめ、任された荷物は最後まで責任を持って届けます。時間や荷扱いに条件のある輸送ほど、ぜひ相談してください。`,
      },
    ],
    timeline: [
      {
        year: `${start}年`,
        title: "トラックドライバーの道へ",
        text: "小型トラックでの配送からスタート。先輩の横に乗りながら、荷扱いと安全確認の基本を身につける。",
      },
      {
        year: `${mid}年`,
        title: `${s.license}を取得`,
        text: `${s.fields[0]}の輸送を任されるように。車両感覚と段取りの力が大きく伸びた時期。`,
      },
      {
        year: `${lead}年`,
        title: "指名で仕事を任される存在に",
        text: `${s.fields[1]}など、扱いの難しい荷物を担当。荷主から名前で依頼が届くようになる。`,
      },
      {
        year: "現在",
        title: "次の世代を育てる立場に",
        text: `${s.region}を拠点に、日々の運行と若手ドライバーの同乗指導の両方に力を注いでいる。`,
      },
    ],
    strengths: s.fields.map((f, i) => ({
      name: `${f}の輸送`,
      meta: `${s.area}｜${s.vehicle}`,
      text: [
        "荷崩れや温度変化に気を配り、積み込みから荷降ろしまで自分の目で確かめる。",
        "時間指定の厳しい便でも、余裕を持った運行計画で遅れなく届ける。",
        "届け先ごとの荷受けルールを把握し、現場を止めない段取りで動く。",
      ][i % 3],
    })),
    promises: [
      {
        title: "出発前の点検を、省かない",
        text: "タイヤ、灯火、積荷の固定。毎朝同じ順番で、自分の手と目で確かめる。",
      },
      {
        title: "眠気と焦りを、持ち込まない",
        text: "休憩は早めに、計画的に。遅れそうなときほど、まず連絡して安全を優先する。",
      },
      {
        title: "「かもしれない」で走る",
        text: "歩行者や自転車がいるかもしれない。常に一歩先を想像してハンドルを握る。",
      },
    ],
    vision: [
      {
        title: "経験を次の世代へ",
        text: `${san}が道の上で学んできたことを、若手が使える形で伝えていく。`,
      },
      {
        title: "選ばれるドライバーであり続ける",
        text: "新しい車両や仕組みも取り入れながら、安全で質の高い輸送を当たり前にする。",
      },
    ],
  };
}

function make(s: Seed): Professional {
  const family = s.name.split(" ")[0];
  const san = `${family}さん`;
  return {
    badge: `${s.category}ドライバー`,
    image: `/images/portrait-${s.id}.webp`,
    heroImage: `/images/hero-${s.id}.webp`,
    motto: ["荷物と一緒に、信頼を運ぶ。", "その想いで、今日もハンドルを握る。"],
    about: [
      `${s.category}ドライバーとして、${s.years}年にわたり\nハンドルを握ってきた${san}。`,
      "安全・時間・荷扱いのすべてに妥協せず、\n荷主や届け先と真摯に向き合う姿勢で、\n多くの信頼を集めてきました。",
    ],
    quoteNote: [`そう語る${san}に、仕事への想いや、`, "日々大切にしていることについて伺いました。"],
    story: {
      title: ["未経験からのスタート。", "ひたむきな努力が、今につながる。"],
      body: ["異業種からの転職を経て、トラックドライバーの道へ。", `試行錯誤を重ねながら、経験を積み重ねてきた${san}。`, "その歩みを振り返ります。"],
    },
    strength: {
      title: ["どんな道でも、安全に。", "そして、確実に。"],
      body: ["地形や天候に左右される仕事だからこそ、", "安全運転と丁寧な作業を何よりも大切にしています。"],
    },
    safety: {
      title: ["無事故で届ける。", "それが、家族への約束。"],
      body: ["自分の家族はもちろん、荷物の送り先、", "そして道路を使うすべての人の安全を守る。", "それが、ドライバーの使命だと思っています。"],
    },
    future: {
      title: ["もっと多くの人に、", "安心を届ける存在に。"],
      body: ["これからも安全運転を第一に、", "より質の高い輸送を目指していきます。"],
    },
    lettering: { src: `/images/lettering-${s.id}.webp`, ...LETTERING[s.id] },
    detail: makeDetail(s, san),
    ...s,
  };
}

export const professionals: Professional[] = [
  make({
    id: "sato",
    name: "佐藤 健一",
    romaji: "Kenichi Sato",
    category: "長距離",
    license: "大型自動車第一種免許",
    quals: ["large", "towing", "forklift", "manager"],
    years: 18,
    region: "愛知県",
    area: "全国",
    vehicle: "大型トラック",
    cardCatch: ["日本の物流を支え続ける。", "その先にある未来のために。"],
    heroCatch: ["運ぶのは、", "モノだけじゃない。"],
    heroSub: "その先にある、人の想いと未来を届けたい。",
    about: [
      "全国を走り、さまざまな荷物を届けてきた\nベテランドライバーの佐藤さん。",
      "運転技術はもちろん、どんな現場でも\n冷静に対応する姿勢で、\n多くの人から信頼を集めています。",
    ],
    tags: ["長距離輸送", "フルトレーラー", "安全運転"],
    quote: ["「運ぶことは、", "社会を支えること。」"],
    licenses: ["大型自動車第一種免許", "けん引免許", "運行管理者資格（貨物）", "フォークリフト運転技能講習修了"],
    fields: ["幹線輸送", "精密機器", "食品"],
  }),
  make({
    id: "yamamoto",
    name: "山本 美咲",
    romaji: "Misaki Yamamoto",
    category: "配送",
    license: "中型自動車第一種免許",
    quals: ["medium", "forklift"],
    years: 8,
    region: "東京都",
    area: "東京都・近郊",
    vehicle: "4tトラック",
    cardCatch: ["お客様の「ありがとう」が、", "何よりの原動力です。"],
    heroCatch: ["想いまで、", "まっすぐ届ける。"],
    heroSub: "荷物の向こうにいる、誰かの毎日のために。",
    tags: ["ルート配送", "4tトラック", "丁寧な荷扱い", "接客"],
    quote: ["「荷物を渡す数秒に、", "いちばん気持ちを込めます。」"],
    licenses: ["中型自動車第一種免許", "フォークリフト運転技能講習修了", "危険物取扱者 乙種第4類"],
    fields: ["店舗配送", "食品", "日用品"],
  }),
  make({
    id: "suzuki",
    name: "鈴木 大輔",
    romaji: "Daisuke Suzuki",
    category: "特殊車両",
    license: "大型自動車第一種免許",
    quals: ["large", "towing", "forklift"],
    years: 15,
    region: "神奈川県",
    area: "関東一円",
    vehicle: "トレーラー・重機運搬車",
    cardCatch: ["どんな荷物でも、必ず届ける。", "それが使命。"],
    heroCatch: ["どんな荷物も、", "必ず届ける。"],
    heroSub: "特殊車両で運ぶのは、社会のインフラ。",
    tags: ["重量物輸送", "トレーラー", "経路計画", "安全管理"],
    quote: ["「大きな荷物ほど、", "小さな確認を積み重ねる。」"],
    licenses: ["大型自動車第一種免許", "けん引免許", "大型特殊自動車免許", "玉掛け技能講習修了"],
    fields: ["建設機械", "鉄骨・橋桁", "大型設備"],
    strength: {
      title: ["大きな荷物ほど、", "準備で決まる。"],
      body: ["道幅、高さ、時間帯。運ぶ前の下見と経路計画に、", "誰よりも時間をかけています。"],
    },
  }),
  make({
    id: "takahashi",
    name: "高橋 浩二",
    romaji: "Koji Takahashi",
    category: "長距離",
    license: "大型自動車第一種免許",
    quals: ["large", "towing", "manager"],
    years: 25,
    region: "大阪府",
    area: "全国",
    vehicle: "大型トラック",
    cardCatch: ["走り続けるからこそ見える、", "日本の今がある。"],
    heroCatch: ["走り続けた道が、", "俺の誇りだ。"],
    heroSub: "25年分の道のりが、判断の拠りどころ。",
    tags: ["長距離輸送", "若手育成", "運行管理", "安全運転"],
    quote: ["「この仕事が、", "社会を支えている。」"],
    licenses: ["大型自動車第一種免許", "けん引免許", "運行管理者資格（貨物）"],
    fields: ["幹線輸送", "青果・鮮魚", "引越し"],
  }),
  make({
    id: "nakamura",
    name: "中村 直樹",
    romaji: "Naoki Nakamura",
    category: "宅配",
    license: "準中型自動車免許",
    quals: ["medium", "forklift"],
    years: 10,
    region: "千葉県",
    area: "千葉県内",
    vehicle: "2tトラック",
    cardCatch: ["目の前の一件に、", "全力を込めて。"],
    heroCatch: ["目の前の一件に、", "全力を込める。"],
    heroSub: "一つひとつの荷物に、想いを込めて届けたい。",
    tags: ["宅配", "2tトラック", "地域密着", "時間管理"],
    quote: ["「一日百件でも、", "お客様にとっては一件です。」"],
    licenses: ["準中型自動車免許", "フォークリフト運転技能講習修了", "普通救命講習修了"],
    fields: ["個人宅配", "オフィス便", "通販商品"],
  }),
  make({
    id: "ito",
    name: "伊藤 香織",
    romaji: "Kaori Ito",
    category: "中・短距離",
    license: "中型自動車第一種免許",
    quals: ["medium", "forklift", "manager"],
    years: 7,
    region: "埼玉県",
    area: "埼玉県・北関東",
    vehicle: "4tトラック",
    cardCatch: ["安全に、丁寧に、そして笑顔で。", "それが私の仕事です。"],
    heroCatch: ["安全に、丁寧に、", "そして笑顔で。"],
    heroSub: "今日も、誰かの「当たり前」を支える。",
    tags: ["地場配送", "4tトラック", "安全運転", "コミュニケーション"],
    quote: ["「急がない。でも、遅れない。", "それがいちばん難しいんです。」"],
    licenses: ["中型自動車第一種免許", "フォークリフト運転技能講習修了", "運行管理者資格（貨物）"],
    fields: ["建材", "飲料", "工場間輸送"],
  }),
];

export function getProfessional(id: string) {
  return professionals.find((p) => p.id === id);
}

export function metaLine(p: Professional) {
  return `${p.vehicle}｜経験${p.years}年｜${p.region}`;
}
