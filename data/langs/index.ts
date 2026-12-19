import type { LangContent } from "./_schema";
import { de } from "./de";
import { ko } from "./ko";
import { deGuides } from "./de-guides";
import { koGuides } from "./ko-guides";
import type { LangPage } from "./_schema";
// ── 2026-12-19 追加言語（okina「B：60行すべて作って更新して」）。1言語＝{code}.ts / {code}-guides.ts / {code}-practical.ts
import { fr } from "./fr";
import { frGuides } from "./fr-guides";
import { es } from "./es";
import { esGuides } from "./es-guides";
import { it } from "./it";
import { itGuides } from "./it-guides";
import { nl } from "./nl";
import { nlGuides } from "./nl-guides";
import { pl } from "./pl";
import { plGuides } from "./pl-guides";
import { sv } from "./sv";
import { svGuides } from "./sv-guides";
import { pt } from "./pt";
import { ptGuides } from "./pt-guides";
import { da } from "./da";
import { daGuides } from "./da-guides";
import { no } from "./no";
import { noGuides } from "./no-guides";
import { fi } from "./fi";
import { fiGuides } from "./fi-guides";
import { cs } from "./cs";
import { csGuides } from "./cs-guides";
import { el } from "./el";
import { elGuides } from "./el-guides";
import { hu } from "./hu";
import { huGuides } from "./hu-guides";
import { ro } from "./ro";
import { roGuides } from "./ro-guides";
import { hr } from "./hr";
import { hrGuides } from "./hr-guides";
import { he } from "./he";
import { heGuides } from "./he-guides";
import { zhTw } from "./zh-tw";
import { zhTwGuides } from "./zh-tw-guides";
import { ja } from "./ja";
import { jaGuides } from "./ja-guides";
import { ms } from "./ms";
import { msGuides } from "./ms-guides";
// NEW-LANG-IMPORTS

/**
 * 言語ディレクトリの登録簿。
 * ⚠️ 英語はルート（/）で配信しているのでここには入れない。hreflang の en は SITE のルートを指す。
 * ⚠️ 追加するときは data/langs/{code}.ts を作ってここに import するだけでよい
 *    （ルート・sitemap・hreflang・言語切替はすべて LANG_CODES から自動で増える）。
 *    ＋ scripts/gen-chrome.cjs の TOC に目次見出しを足し、`node scripts/gen-chrome.cjs` で lib/chrome-l10n.ts を作り直す。
 * ⚠️ 独語・韓国語ともNZのビザ免除対象＝「NZeTAで行ける」前提で書いてある。
 *    対象外の国の言語を足すときは、その前提をコピーしないこと。
 *    2026-12-19 追加分の対象可否＝~/.openclaw/workspace/growth/okina/eta-lang-build-20261219/nzeta-eligibility.md
 */
/** 英語ページの横展開（2026-11-15・{code}-guides.ts）を各言語の pages の末尾に合流させる */
function withGuides(t: LangContent, guides: LangPage[]): LangContent {
  return { ...t, pages: [...t.pages, ...guides] };
}
/** 2026-12-19 追加言語：全ページの sitemap lastmod を公開日に */
function added(t: LangContent, guides: LangPage[]): LangContent {
  const w = withGuides(t, guides);
  return { ...w, pages: w.pages.map((p) => ({ ...p, added: "2026-12-19" })) };
}

export const LANGS: Record<string, LangContent> = {
  de: withGuides(de, deGuides),
  ko: withGuides(ko, koGuides),
  "fr": added(fr, frGuides),
  "es": added(es, esGuides),
  "it": added(it, itGuides),
  "nl": added(nl, nlGuides),
  "pl": added(pl, plGuides),
  "sv": added(sv, svGuides),
  "pt": added(pt, ptGuides),
  "da": added(da, daGuides),
  "no": added(no, noGuides),
  "fi": added(fi, fiGuides),
  "cs": added(cs, csGuides),
  "el": added(el, elGuides),
  "hu": added(hu, huGuides),
  "ro": added(ro, roGuides),
  "hr": added(hr, hrGuides),
  "he": added(he, heGuides),
  "zh-tw": added(zhTw, zhTwGuides),
  "ja": added(ja, jaGuides),
  "ms": added(ms, msGuides),
  // NEW-LANG-ENTRIES
};
export const LANG_CODES = Object.keys(LANGS);
export type { LangContent };

/** /{lang}/{slug}/ の全組み合わせ（sitemap と generateStaticParams で使う） */
export const LANG_PAGE_PARAMS = LANG_CODES.flatMap((lang) =>
  LANGS[lang].pages.map((p) => ({ lang, slug: p.slug, added: p.added })),
);
