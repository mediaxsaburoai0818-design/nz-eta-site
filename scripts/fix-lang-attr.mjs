// ビルド後に言語ディレクトリのHTMLの <html lang="en"> を各言語コードへ書き換える。
// ⚠️ ルートlayoutは全ページ共通なので lang を分けられない。export後に直すのが確実。
//    （NZ/AU/KRの3サイトとも同じ事情。language dirを追加したら必ずこれを通す）
import { readdirSync, statSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT = "out";
// ディレクトリ名（=言語コード）と、HTMLに入れる lang 値は必ずしも同じでない。
// 例: /zh/ の <html lang> は "zh-Hans"。言語ファイルの htmlLang をそのまま使う。
const langs = readdirSync("data/langs")
  // 言語ファイル本体（htmlLang を持つもの）だけ。de-practical.ts のような分割ファイルは除く
  .filter((f) => f.endsWith(".ts") && !f.startsWith("_") && f !== "index.ts" && /htmlLang:\s*"/.test(readFileSync(join("data/langs", f), "utf8")))
  .map((f) => {
    const dir = f.replace(/\.ts$/, "");
    const m = readFileSync(join("data/langs", f), "utf8").match(/htmlLang:\s*"([^"]+)"/);
    const rtl = /dir:\s*"rtl"/.test(readFileSync(join("data/langs", f), "utf8"));
    return { dir, htmlLang: m ? m[1] : dir, rtl };
  });

let fixed = 0;
function walk(dir, lang, rtl) {
  for (const e of readdirSync(dir)) {
    const p = join(dir, e);
    if (statSync(p).isDirectory()) walk(p, lang, rtl);
    else if (e.endsWith(".html")) {
      const s = readFileSync(p, "utf8");
      if (s.includes('<html lang="en"')) {
        writeFileSync(p, s.replace('<html lang="en"', `<html lang="${lang}"${rtl ? ' dir="rtl"' : ""}`));
        fixed++;
      }
    }
  }
}
for (const { dir: d, htmlLang, rtl } of langs) {
  const dir = join(OUT, d);
  try { statSync(dir); } catch { continue; }
  walk(dir, htmlLang, rtl);
}
console.log(
  `fix-lang-attr: ${langs.map((l) => `${l.dir}→${l.htmlLang}`).join(", ")} / ${fixed}ファイルの <html lang> を修正`,
);
