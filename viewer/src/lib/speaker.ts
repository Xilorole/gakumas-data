/** 話者名 → 名前の色。ゲームの話者プレートの色に合わせる（プレート左端の色を、撮影した
 *  フレームの話者クロップから話者ごとに測った値）。明度はテーマ（light/dark）ごとに CSS 側で決める
 *  （SpeakerLabel.module.css）。
 *
 *  - アイドルは固有の色。
 *  - 極月学園の生徒は、ゲームと同じ暗い青みの灰色。
 *  - それ以外（プロデューサー・先生・家族・名前の無い生徒など）は、ゲームと同じ灰色がかった茶色。 */
export interface SpeakerColor {
  /** 色相 0..359 */
  hue: number;
  /** 彩度の倍率 0..1（1 = 鮮やか。プレートが灰色・白に近い話者は小さくする）。 */
  chroma: number;
}

const vivid = (hue: number): SpeakerColor => ({ hue, chroma: 1 });

// [プレートの短い名前, フルネーム, 名前の色, プレート左端の実測色]。
const IDOLS: [string, string, SpeakerColor, string][] = [
  ["咲季", "花海咲季", vivid(354), "#fb5061"],
  ["手毬", "月村手毬", vivid(196), "#25b3e8"],
  ["ことね", "藤田ことね", vivid(51), "#f4d41c"],
  ["燕", "雨夜燕", vivid(248), "#8573fb"],
  ["麻央", "有村麻央", vivid(298), "#c05dc4"],
  ["リーリヤ", "葛城リーリヤ", { hue: 177, chroma: 0.4 }, "#cfe2e1"], //（白に近い）
  ["千奈", "倉本千奈", vivid(29), "#fb891e"],
  ["清夏", "紫雲清夏", vivid(95), "#8bda54"],
  ["広", "篠澤広", vivid(187), "#00bcd4"],
  ["星南", "十王星南", vivid(38), "#f7a925"],
  ["美鈴", "秦谷美鈴", vivid(217), "#6ca2f7"],
  ["佑芽", "花海佑芽", vivid(10), "#f44b2a"],
  ["莉波", "姫崎莉波", vivid(329), "#f97dbd"],
];

const KYOKUGETSU: SpeakerColor = { hue: 240, chroma: 0.15 }; // #525262
const NEUTRAL: SpeakerColor = { hue: 34, chroma: 0.15 }; // #948b7f

const SPEAKER_COLOR: Record<string, SpeakerColor> = {
  ...Object.fromEntries(IDOLS.flatMap(([short, full, c]) => [
    [short, c],
    [full, c],
  ])),
  香名江: vivid(163), // #08b081
  燐羽: KYOKUGETSU,
  四音: KYOKUGETSU,
  月花: KYOKUGETSU,
  撫子: KYOKUGETSU,
  極月学園のアイドル: KYOKUGETSU,
};

/** アイドルのフルネーム → ゲームでのそのアイドルの色（アイドルでなければ null）。
 *  場面転換の印を、ゲームと同じくその話のアイドルの色で塗るのに使う。 */
export function idolPlateColor(fullName: string | undefined): string | null {
  return IDOLS.find(([, full]) => full === fullName)?.[3] ?? null;
}

export function speakerColor(name: string | undefined): SpeakerColor | null {
  if (!name) return null;
  return SPEAKER_COLOR[name] ?? NEUTRAL;
}

/** プロデューサーの表示名。公開データの本文は、プレイヤーが設定した自称名を
 *  `{producer}` プレースホルダで持つ（パイプライン側 `store/alias.py`）ので、
 *  描画時にこの名前へ展開する（lib/richtext）。 */
export const PRODUCER_DISPLAY = "プロデューサー";

/** プロデューサーの発話かどうか（公開データは「プロデューサー」に統一済みだが、
 *  古い自称カスタム名入りの JSON も右寄せできるよう残してある）。 */
const PRODUCER_NAMES = new Set([PRODUCER_DISPLAY, "ろんしろ"]);

export function isProducer(name: string | undefined): boolean {
  return name != null && PRODUCER_NAMES.has(name);
}
