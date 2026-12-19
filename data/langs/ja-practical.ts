import { FACTS as F } from "./_schema";
import type { LangPage } from "./_schema";

/*
 * 日本語版の入国後実用ページ（英語 data/pages-practical.ts に対応・構成はドイツ語版 de-practical.ts と同一）。
 * 読者＝日本のパスポート保持者（ビザ免除・条件なし／eGate 対象）。
 *
 * ⚠️ 英語版・ファクトシートに無い事実は足さない。
 * ⚠️ 滞在は日本旅券なら3か月（6か月は英国旅券のみ）。
 * ⚠️ 日本の運転免許が「英語表記」に当たるか、日本のプラグ形状・電圧の適合は断定しない（英語版の一般的な書き方）。
 * ⚠️ 数値は F 経由。
 */
/* 2026-10-12 に公式で確認したページ群（表示の確認日） */
const CHECKED = "2026年10月12日";
/* 2026-11-15 に公式で確認したページ（major-airports / public-transport） */
const CHECKED_NOV = "2026年11月15日";

const RAW: LangPage[] = [
  /* ── ハブ ── */
  {
    slug: "arriving-in-new-zealand",
    enSlug: "arriving-in-new-zealand",
    nav: "ニュージーランド到着後のガイド",
    title: "ニュージーランド到着後の実用ガイド：NZeTA取得後に知っておきたいこと",
    description:
      "NZeTAは搭乗のための手続きです。到着後に関わるeGate、生物検疫、お金、運転、携帯電話、医療、祝日の情報をまとめています。",
    related: ["traveller-declaration", "biosecurity", "egate-new-zealand"],
    blocks: [
      {
        p: `NZeTAが決めるのは、飛行機に搭乗できるかどうかだけです。到着後は、入国審査や生物検疫から、運転、お金、医療まで、別のルールが適用されます。以下の各ページは、ニュージーランドの所管機関が公表している情報と照らし合わせて作成しています。`,
      },
      { h2: "入国時の手続き" },
      {
        links: [
          { href: "/ja/traveller-declaration/", label: "入国申告（NZTD）" },
          { href: "/ja/egate-new-zealand/", label: "入国時のeGate" },
          { href: "/ja/biosecurity/", label: "生物検疫（バイオセキュリティ）" },
          { href: "/ja/customs-allowances/", label: "免税範囲" },
          { href: "/ja/medicines/", label: "医薬品の持ち込み" },
        ],
      },
      { h2: "滞在中に役立つ情報" },
      {
        links: [
          { href: "/ja/airport-security-liquids/", label: "機内持ち込みの液体" },
          { href: "/ja/money-and-tipping/", label: "お金・カード・チップ" },
          { href: "/ja/gst-refund-for-visitors/", label: "GSTの払い戻しはありません" },
          { href: "/ja/phones-and-sim-cards/", label: "携帯電話とSIMカード" },
          { href: "/ja/power-plugs/", label: "コンセントと電圧" },
          { href: "/ja/public-holidays/", label: "祝日（2026〜2027年）" },
          { href: "/ja/emergency-and-safety/", label: "緊急通報と安全" },
          { href: "/ja/healthcare-for-visitors/", label: "医療とACC" },
          { href: "/ja/driving-in-new-zealand/", label: "ニュージーランドでの運転" },
          { href: "/ja/smoking-and-alcohol/", label: "喫煙・電子たばこ・飲酒" },
          { href: "/ja/major-airports/", label: "国際空港" },
          { href: "/ja/public-transport/", label: "公共交通機関" },
        ],
      },
    ],
  },

  /* ── eGate ── */
  {
    slug: "egate-new-zealand",
    enSlug: "egate-new-zealand",
    nav: "入国時のeGate",
    title: `ニュージーランドのeGate：${F.egateMinAge}歳以上、日本のパスポートでも利用可能`,
    description: `オークランド、ウェリントン、クライストチャーチ、クイーンズタウンにeGateがあります。対象は${F.egateCountries}の国と地域のICパスポートで、${F.egateMinAge}歳以上です。NZTDの提出は引き続き必要です。`,
    related: ["traveller-declaration", "biosecurity", "airport-security-liquids"],
    blocks: [
      {
        p: `ニュージーランド税関（New Zealand Customs）は、オークランド、ウェリントン、クライストチャーチ、クイーンズタウンの4空港で自動化ゲート（eGate）を運用しており、入国と出国の両方で利用できます。ゲートはICパスポートの情報を読み取り、顔認証によって旅券の写真と本人を照合します。`,
      },
      { h2: "eGateを利用できる方" },
      {
        ul: [
          `${F.egateMinAge}歳以上であること。`,
          `対象となる${F.egateCountries}の国と地域のいずれかが発行したICパスポート（表紙にICチップのマークがあるもの）を持っていること。`,
          `日本はこの対象リストに含まれています。英国、アイルランド、すべてのEU加盟国、米国、カナダ、オーストラリア、韓国も対象です。`,
          `10歳未満のお子様を連れたご家族は、係官のいる審査ブースへ案内されます。`,
        ],
      },
      {
        note: `NZeTAとeGateは別の制度です。NZeTAは搭乗のための許可であり、eGateは到着時にパスポートを確認する方法にすぎません。一方の可否がもう一方に影響することはありません。`,
      },
      { h2: "入国申告は引き続き必要です" },
      {
        p: `到着するすべての方は、入国審査の前にニュージーランド入国申告（New Zealand Traveller Declaration、NZTD）を済ませる必要があります。eGateを利用する場合も同じです。申告は無料です。申告内容はパスポートにひも付けられ、ゲートでパスポートを読み取った際に自動で確認されるため、印刷は不要です。`,
      },
      { h2: "ゲートでの注意点" },
      {
        ul: [
          `パスポートを読み取りに備えて手元にご用意ください。`,
          `帽子、スカーフ、ベールなど、顔の一部を覆うものは外してください。`,
          `旅券の写真でも眼鏡を着用しており、フレームが細い場合は、眼鏡をかけたままで構いません。`,
          `出国時は、パスポートと搭乗券をご用意ください。`,
        ],
      },
      {
        source: {
          label: "New Zealand Customs Service — eGate",
          url: "https://www.customs.govt.nz/travel-to-and-from-new-zealand/travel-by-air/egate",
        },
      },
      {
        source: {
          label: "New Zealand Customs Service — Eleven more countries and territories now eligible to use eGates (Oct 2025)",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/eleven-more-countries-and-territories-now-eligible-to-use-egates",
        },
      },
    ],
    faq: [
      {
        q: "日本のパスポートでeGateを利用できますか？",
        a: `はい。日本はニュージーランド税関のeGate対象リストに含まれています。ICパスポートをお持ちで、${F.egateMinAge}歳以上であることが条件です。`,
      },
      {
        q: "eGateを利用する場合も入国申告は必要ですか？",
        a: "はい。すべての旅行者は入国審査の前にNZTDを提出する必要があります。eGateでパスポートを読み取った際に、申告内容が自動で確認されます。",
      },
      {
        q: "8歳の子どもはeGateを利用できますか？",
        a: `利用できません。対象年齢は${F.egateMinAge}歳以上で、10歳未満のお子様を連れたご家族は係官のいる審査ブースへ案内されます。`,
      },
    ],
  },

  /* ── 液体 ── */
  {
    slug: "airport-security-liquids",
    enSlug: "airport-security-liquids",
    nav: "機内持ち込みの液体",
    title: `ニュージーランドの空港での液体の持ち込み：1容器${F.liquidsContainerMl}ml、国際線のみ`,
    description: `ニュージーランド発の国際線では、機内持ち込みの液体は1容器${F.liquidsContainerMl}mlまで、${F.liquidsBagLitres}リットルの袋1つに収めます。国内線には制限がありません。`,
    related: ["transit", "egate-new-zealand", "biosecurity"],
    blocks: [
      {
        p: `ニュージーランドの空港の保安検査は、航空保安局（Aviation Security Service、AvSec）が担当しています。粉末・液体・エアゾール・ジェル類に関するルールは国際線の機内持ち込み手荷物に適用され、国内線や預け入れ手荷物には適用されません。`,
      },
      { h2: "国際線での制限" },
      {
        ul: [
          `1つの容器の容量は${F.liquidsContainerMl}mlまでです。判断の基準は容器の大きさであり、中身の残量ではありません。`,
          `すべての容器を、${F.liquidsBagCm}cm×${F.liquidsBagCm}cm（約${F.liquidsBagLitres}リットル）の再封可能なプラスチック袋1つに収める必要があります。`,
          `容器にミリリットルとグラムの両方が表示されている場合は、ミリリットルの表示が基準になります。`,
          `スプレー缶には、キャップまたはロック機構が必要です。`,
          `これを超えるものは、預け入れ手荷物に入れてください。`,
        ],
      },
      { h2: "粉末類の制限" },
      {
        p: `ニュージーランドでは、無機粉末（一部の化粧品や入浴剤など）も1人あたり${F.powdersMl}mlまたは${F.powdersMl}gまでに制限されています。おおよそ飲料缶1本分の量です。粉末類はプラスチック袋に入れる必要はありません。`,
      },
      { h2: "例外" },
      {
        ul: [
          `機内で必要な処方薬：元の包装のまま、渡航書類と同じ氏名で処方されたもの。必要性が明らかでない場合は医師の証明書を添えてください。`,
          `乳幼児のための食べ物、飲み物、粉ミルク、牛乳、離乳食。飛行時間に見合った量に限ります。`,
          `特別な食事療法用の食品。医師の証明書が必要です。`,
          `ニュージーランドで保安検査通過後に購入した免税品。`,
        ],
      },
      {
        note: `冷凍食品であっても、室温で液状またはペースト状になるものは液体として扱われます。複数の国を経由する旅程の場合、AvSecは、ニュージーランドで購入した免税品も含め、経由する各空港のルールを確認するよう勧めています。`,
      },
      { h2: "国内線" },
      {
        p: `ニュージーランド国内線では液体の制限はなく、医薬品も制限なく持ち込めます。90席未満の機材で運航する一部の地方路線では、保安検査そのものがありません。`,
      },
      {
        p: `AvSecは、国内線は出発の90分前、国際線は3時間前までに空港に到着するよう勧めています。`,
      },
      {
        source: {
          label: "Aviation Security Service — Powders, liquids, aerosols and gels (PLAGs)",
          url: "https://www.aviation.govt.nz/passenger-information/powders-liquids-aerosols-and-gels-plags/",
        },
      },
      {
        source: {
          label: "Aviation Security Service — What to expect at the airport",
          url: "https://www.aviation.govt.nz/passenger-information/what-to-expect-at-the-airport/",
        },
      },
    ],
    faq: [
      {
        q: "ニュージーランドの国内線に液体の制限はありますか？",
        a: "ありません。AvSecの制限が適用されるのは、国際線の機内持ち込み手荷物だけです。",
      },
      {
        q: "赤ちゃん用のミルクは保安検査を通せますか？",
        a: "はい。乳幼児のための粉ミルク、牛乳、離乳食、飲み物は、飛行時間に見合った量であれば制限を超えて持ち込めます。",
      },
      {
        q: "半分しか入っていない200mlのボトルは持ち込めますか？",
        a: `持ち込めません。基準は容器の大きさで、${F.liquidsContainerMl}mlを超える容器は、中身が少なくても没収の対象になります。`,
      },
    ],
  },

  /* ── お金 ── */
  {
    slug: "money-and-tipping",
    enSlug: "money-and-tipping",
    nav: "お金・カード・チップ",
    title: "ニュージーランドのお金：現金、カード、GST、チップ",
    description: `支払いはニュージーランド・ドルで行います。価格は${F.gstRate}のGST込みか、別途である旨が表示されます。チップは不要で、${F.customsCashThreshold}以上の現金は申告が必要です。`,
    related: ["gst-refund-for-visitors", "cost", "traveller-declaration"],
    blocks: [
      {
        p: `通貨はニュージーランド・ドル（NZD）です。最も広く使えるのはVisaとMastercardで、大きな都市の多くの店舗ではApple Payも利用できます。トラベラーズチェックは現在受け付けられていません。`,
      },
      { h2: "紙幣・硬貨と端数の処理" },
      {
        ul: [
          `紙幣：5、10、20、50、100ドル。`,
          `硬貨：10、20、50セント、1ドル、2ドル。1セント、2セント、5セントの硬貨はありません。`,
          `現金払いでは端数が丸められます。多くの店舗では、末尾が1〜4セントの金額は切り下げ、6〜9セントの金額は切り上げます。5セントの扱いは店舗ごとに異なります。`,
        ],
      },
      { h2: `GSTは${F.gstRate}です` },
      {
        p: `商品やサービスには${F.gstRate}のGST（Goods and Services Tax、物品サービス税）が課されます。商務委員会（Commerce Commission）によると、価格はGST込みで表示するか、GSTが含まれていないことを明確に示す必要があります。棚に表示された価格がレジでも適用されると考えるのが妥当であり、小さな文字でGST別途と書くだけでは通常は不十分とされています。`,
      },
      {
        note: `旅行者は出国時にGSTの払い戻しを受けることができません。高額な買い物でGSTを避けたい場合は、購入時に手続きをする必要があります。詳しくはGSTの払い戻しに関するページをご覧ください。`,
      },
      { h2: "カード決済の手数料" },
      {
        p: `カード払いに手数料を上乗せする店舗もあります。その場合、端末の近くの掲示やオンラインの買い物かごなどで、手数料をはっきり示す必要があります。事業者は手数料のかからない支払い方法を少なくとも1つ用意することが求められており、店頭では、タッチ決済ではなくデビットカードを差し込むかスワイプする方法がこれに当たることが一般的です。`,
      },
      { h2: "チップ" },
      {
        p: `ニュージーランドでは、レストランやバーを含め、チップは義務ではありません。ホテルやレストランの請求書にサービス料が加算されることもありません。良いサービスへのチップは、あくまでご本人の判断です。`,
      },
      { h2: `${F.customsCashThreshold}以上の現金` },
      {
        p: `${F.customsCashThreshold}以上の現金（または同額相当の外貨）を持ち込む・持ち出す場合は、入国時・出国時ともに税関への申告が必要です。出国時は、紙の書式または出発前72時間以内のオンライン手続きにより、Border Cash Reportを提出します。`,
      },
      {
        source: {
          label: "Commerce Commission — Pricing",
          url: "https://www.comcom.govt.nz/consumers/dealing-with-typical-situations/buying-goods-and-services/pricing/",
        },
      },
      {
        source: {
          label: "Consumer Protection (MBIE) — Card payment surcharges",
          url: "https://www.consumerprotection.govt.nz/general-help/ways-to-buy-and-pay/card-payment-surcharges",
        },
      },
      {
        source: {
          label: "New Zealand Customs Service — Leaving New Zealand",
          url: "https://www.customs.govt.nz/travel-to-and-from-new-zealand/leaving-new-zealand",
        },
      },
      {
        source: {
          label: "Tourism New Zealand — New Zealand currency",
          url: "https://www.newzealand.com/int/feature/new-zealand-currency/",
        },
      },
    ],
    faq: [
      {
        q: "ニュージーランドではチップを渡しますか？",
        a: "求められてはいません。Tourism New Zealandによると、レストランやバーでもチップは義務ではなく、請求書にサービス料が加算されることもありません。",
      },
      {
        q: "表示価格は税込みですか？",
        a: `通常は税込みです。価格は${F.gstRate}のGST込みで表示するか、含まれていないことを明確に示す必要があります。`,
      },
      {
        q: "ニュージーランドに現金はいくらまで持ち込めますか？",
        a: `上限はありませんが、${F.customsCashThreshold}以上（または同額相当の外貨）の場合は、入国時・出国時に税関への申告が必要です。`,
      },
    ],
  },

  /* ── GST払い戻し ── */
  {
    slug: "gst-refund-for-visitors",
    enSlug: "gst-refund-for-visitors",
    nav: "GSTの払い戻しはありません",
    title: "ニュージーランドで旅行者のGST払い戻しはある？ 制度はなく、購入時の方法に限られます",
    description: `ニュージーランドでは旅行者へのGST払い戻しはありません。${F.gstRate}を避けられるのは購入時だけで、免税店、海外発送、出国エリアでの受け取りのいずれかです。`,
    related: ["money-and-tipping", "airport-security-liquids", "traveller-declaration"],
    blocks: [
      {
        p: `出国する旅行者に付加価値税を払い戻す国は少なくありませんが、ニュージーランドにはその制度がありません。ニュージーランド税関は、国内で購入した商品についてGSTの払い戻しはないと明言しています。空港に払い戻しカウンターはなく、後から申請する書式もありません。`,
      },
      { h2: "GSTを支払わずに購入する方法" },
      {
        p: `GSTを避けるには、購入の時点で手続きをする必要があります。税関は次の3つの方法を挙げています。`,
      },
      {
        ul: [
          `免税店で購入する。`,
          `販売店から海外へ商品を発送してもらう。`,
          `販売店から制限エリア内へ商品を届けてもらう。たとえば、税関・保安検査を通過した後の国際線ターミナル内の受け取り場所へ届けてもらい、出発時に受け取る方法です。`,
        ],
      },
      {
        p: `内国歳入庁（Inland Revenue）は、こうした販売をGSTゼロ税率（zero-rated）として扱います。販売店が商品を海外へ発送するか、空港へ送って出発時に受け取る形です。すべての店舗が対応しているわけではないため、支払いの前に、この方法を利用できるかどうかをお店にご確認ください。`,
      },
      {
        note: `この方法で購入した商品は、ご本人と一緒に出国するか、海外へ発送されます。帰国先では、その国の免税範囲に応じて関税や税金がかかる場合があります。`,
      },
      {
        source: {
          label: "New Zealand Customs Service — Leaving New Zealand",
          url: "https://www.customs.govt.nz/travel-to-and-from-new-zealand/leaving-new-zealand",
        },
      },
      {
        source: {
          label: "Inland Revenue — Zero-rated supplies",
          url: "https://www.ird.govt.nz/gst/charging-gst/zero-rated-supplies",
        },
      },
    ],
    faq: [
      {
        q: "オークランド空港でGSTの払い戻しを受けられますか？",
        a: "受けられません。ニュージーランドには旅行者向けのGST払い戻し制度がありません。GSTを避けられるのは購入時だけで、免税店での購入、販売店による海外発送、制限エリアへの配送のいずれかによります。",
      },
      {
        q: "免税店の価格はGST抜きですか？",
        a: "免税店が出国する国際線旅行者に販売する商品はGSTゼロ税率（zero-rated）の扱いとなるため、GSTを含まない価格で販売されています。",
      },
    ],
  },

  /* ── 携帯電話 ── */
  {
    slug: "phones-and-sim-cards",
    enSlug: "phones-and-sim-cards",
    nav: "携帯電話とSIMカード",
    title: "ニュージーランドでの携帯電話：SIMカード、通信エリア、Wi-Fi",
    description: `現地の通信網を使うにはニュージーランドのSIMが必要です。都市部はつながりやすく、地方には圏外の地域があります。${F.emergencyNumber}は残高がなくても無料で発信できます。`,
    related: ["emergency-and-safety", "driving-in-new-zealand", "power-plugs"],
    blocks: [
      {
        p: `Tourism New Zealandの案内はシンプルです。海外の携帯電話でニュージーランドの通信網を使って通話やモバイルデータを利用したい場合は、現地の通信事業者のSIMカードを購入します。推奨されているのはプリペイドプランです。`,
      },
      { h2: "購入の前に" },
      {
        ul: [
          `日本のSIMカードのまま国際ローミングを利用する場合は、出発前にご契約中の通信事業者に料金をご確認ください。ローミング料金を決めるのはニュージーランドではなく、その通信事業者です。`,
          `プリペイドプランは主にデータ容量で違いがあります。各事業者のウェブサイトで直接比較してください。`,
        ],
      },
      { h2: "通信エリア" },
      {
        p: `大きな都市や町では通信環境が良く、5Gも利用できます。それ以外の地域では状況が大きく異なり、地方や人里離れた地域の一部ではまったく電波が届きません。奥地では、携帯電話で助けを呼べることを前提にしないでください。`,
      },
      { h2: "無料Wi-Fi" },
      {
        p: `主要空港と一部の地方空港ではターミナル内で無料Wi-Fiを利用できます。全国の公立図書館でも無料Wi-Fiが提供されています。`,
      },
      { h2: "緊急通報" },
      {
        p: `${F.emergencyNumber}への通報は無料で、携帯電話の残高がなくても発信できます。ニュージーランド国内で携帯電話から112に発信した場合も、${F.emergencyNumber}につながります。`,
      },
      {
        source: {
          label: "Immigration New Zealand — Using mobile phones, internet, TV and radio",
          url: "https://www.immigration.govt.nz/live/setting-up-your-life-in-new-zealand/getting-services-in-new-zealand/using-mobile-phones-internet-tv-and-radio/",
        },
      },
      {
        source: {
          label: "Tourism New Zealand — Internet and power points in New Zealand",
          url: "https://www.newzealand.com/us/feature/internet-and-wifi-access-in-new-zealand/",
        },
      },
      {
        source: { label: "New Zealand Police — Call 111", url: "https://www.police.govt.nz/call-111" },
      },
    ],
    faq: [
      {
        q: "ニュージーランドで112は使えますか？",
        a: `はい。ニュージーランド警察によると、ニュージーランド国内で携帯電話から112に発信すると${F.emergencyNumber}に転送されます。`,
      },
      {
        q: "トレッキングコースで電波は入りますか？",
        a: "入らないことが多いです。地方や人里離れた地域の一部には通信エリアがありません。奥地では携帯電話に頼らず、個人用遭難信号発信機（Personal Locator Beacon）を携行してください。",
      },
    ],
  },

  /* ── コンセント ── */
  {
    slug: "power-plugs",
    enSlug: "power-plugs",
    nav: "コンセントと電圧",
    title: `ニュージーランドのコンセント：Iタイプ、${F.voltage} ${F.frequency}`,
    description: `ニュージーランドのプラグは、斜めに配置された2本の平たいピンを持つIタイプで、電源は${F.voltage}・${F.frequency}です。使用前に、充電器が240Vまで対応しているかをご確認ください。`,
    related: ["phones-and-sim-cards", "money-and-tipping", "what-is-nzeta"],
    blocks: [
      {
        p: `ニュージーランドではIタイプのプラグが使われています。オーストラリアや多くの太平洋の島々と同じ形状です。平たいピンが3本あり、2本は逆V字形に斜めに配置され、その下に1本が縦に付いています。電源は${F.voltage}、${F.frequency}です。`,
      },
      { h2: "変換プラグと変圧器、どちらが必要か" },
      {
        ul: [
          `変換プラグ（アダプター）は、プラグの形状だけを変えるものです。お使いの機器のプラグがIタイプでない限り、必要になります。`,
          `変圧器は電圧を変えるものです。お使いの機器がニュージーランドの電圧に対応していない場合にだけ必要です。`,
          `機器本体や充電器の表示ラベルをご確認ください。Tourism New Zealandは、240ボルトまで安全に使用できると明記されているかを確認するよう勧めています。`,
          `明記されていない場合、たとえば米国やカナダなど電圧の低い国向けに作られた一部の機器では、変圧器も必要になります。`,
        ],
      },
      {
        note: `多くのホテルやモーテルの浴室には110Vのコンセントがあります。これは電気シェーバー専用（20ワット用）ですので、ほかの機器は接続しないでください。`,
      },
      {
        p: `ニュージーランドで販売される電気製品は、標準の${F.voltage}・${F.frequency}の電源に対応し、その旨が表示されている必要があります。`,
      },
      {
        source: {
          label: "WorkSafe (Energy Safety) — electricity supply in New Zealand",
          url: "https://www.worksafe.govt.nz/topic-and-industry/electricity/electrical-safety-for-low-voltage-electrical-installations-in-imported-buildings/",
        },
      },
      {
        source: {
          label: "Tourism New Zealand — Internet and power points in New Zealand",
          url: "https://www.newzealand.com/us/feature/internet-and-wifi-access-in-new-zealand/",
        },
      },
    ],
    faq: [
      {
        q: "日本から持参した充電器はそのまま使えますか？",
        a: "機器ごとに異なります。プラグがIタイプでなければ変換プラグが必要です。あわせて、本体や充電器のラベルに240ボルトまで対応と明記されているかを確認し、記載がなければ変圧器を用意してください。",
      },
      {
        q: "オーストラリアのプラグはニュージーランドで使えますか？",
        a: "使えます。両国ともIタイプのプラグを使用しています。",
      },
    ],
  },

  /* ── 祝日 ── */
  {
    slug: "public-holidays",
    enSlug: "public-holidays",
    nav: "祝日（2026〜2027年）",
    title: "ニュージーランドの祝日 2026年・2027年（店舗が閉まる日も解説）",
    description:
      "ニュージーランドの2026年・2027年の祝日、地域ごとの記念日（Anniversary Day）、ほぼすべての店舗が閉まる3日半を紹介します。",
    related: ["length-of-stay", "money-and-tipping", "driving-in-new-zealand"],
    blocks: [
      {
        p: `以下は、Employment New Zealandが公表している祝日です。祝日が週末に重なる場合は、翌月曜日に振り替えられることが多くあります（「Mondayisation」）。`,
      },
      { h2: "2026年" },
      {
        ul: [
          `元日（New Year's Day）— 1月1日（木）、元日の翌日 — 1月2日（金）`,
          `ワイタンギ・デー（Waitangi Day）— 2月6日（金）`,
          `聖金曜日（Good Friday）— 4月3日、イースター・マンデー（Easter Monday）— 4月6日`,
          `アンザック・デー（Anzac Day）— 4月25日（土）（多くの勤労者は4月27日（月）が休日）`,
          `国王誕生日（King's Birthday）— 6月1日（月）`,
          `マタリキ（Matariki）— 7月10日（金）`,
          `レイバー・デー（Labour Day）— 10月26日（月）`,
          `クリスマス（Christmas Day）— 12月25日（金）、ボクシング・デー（Boxing Day）— 12月26日（土）（多くの勤労者は12月28日（月）が休日）`,
        ],
      },
      { h2: "2027年" },
      {
        ul: [
          `元日 — 1月1日（金）、元日の翌日 — 1月2日（土）（振替は1月4日（月））`,
          `ワイタンギ・デー — 2月6日（土）（振替は2月8日（月））`,
          `聖金曜日 — 3月26日、イースター・マンデー — 3月29日`,
          `アンザック・デー — 4月25日（日）（振替は4月26日（月））`,
          `国王誕生日 — 6月7日（月）`,
          `マタリキ — 6月25日（金）`,
          `レイバー・デー — 10月25日（月）`,
          `クリスマス — 12月25日（土）（振替は12月27日（月））、ボクシング・デー — 12月26日（日）（振替は12月28日（火））`,
        ],
      },
      {
        note: `Employment New Zealandの2027年の表では、アンザック・デーが「Saturday 25 April」と記載されています。しかし2027年4月25日は日曜日です。休日となる4月26日（月）には影響ありません。`,
      },
      { h2: "地域ごとの記念日（Anniversary Day）" },
      {
        p: `各地域には、それぞれ独自の記念日（Anniversary Day）もあり、多くは歴史上の日付に最も近い月曜日に設定されています。例は次のとおりです。`,
      },
      {
        ul: [
          `ウェリントン — 2026年1月19日（月）／2027年1月25日（月）`,
          `オークランド — 2026年1月26日（月）／2027年2月1日（月）`,
          `オタゴ — 2026年3月23日（月）／2027年3月22日（月）`,
          `カンタベリー — 2026年11月13日（金）／2027年11月12日（金）（Christchurch Show Day）`,
        ],
      },
      {
        p: `Employment New Zealandは、地域別の一覧には誤りが含まれる可能性があり、最も確実な情報源は各地の自治体（Council）であると注意を促しています。`,
      },
      { h2: "ほぼすべての店舗が閉まる日" },
      {
        ul: [
          `クリスマス`,
          `聖金曜日`,
          `イースター・サンデー（祝日ではありませんが、店舗の営業が制限されます。自治体によっては地域での営業を認めている場合があります）`,
          `アンザック・デーの午後1時まで`,
        ],
      },
      {
        p: `これらの日でも、食品や飲料、調理済みの食事を扱う店舗など、一部の店舗は営業できます。また、クイーンズタウンやタウポなど一部の観光地には例外規定があります。`,
      },
      {
        source: {
          label: "Employment New Zealand — Public holidays and anniversary dates",
          url: "https://www.employment.govt.nz/leave-and-holidays/public-holidays/public-holidays-and-anniversary-dates",
        },
      },
      {
        source: {
          label: "Employment New Zealand — Restricted trading days for shops",
          url: "https://www.employment.govt.nz/leave-and-holidays/public-holidays/restricted-trading-days-for-shops",
        },
      },
    ],
    faq: [
      {
        q: "マタリキはいつですか？",
        a: "2026年は7月10日（金）、2027年は6月25日（金）です。",
      },
      {
        q: "ニュージーランドの店舗はクリスマスに営業していますか？",
        a: "ほぼすべての店舗は、クリスマス、聖金曜日、イースター・サンデー、アンザック・デーの午前中に閉店しなければなりません。食品・飲料を扱う店舗や一部の観光地などには例外があります。",
      },
    ],
  },

  /* ── 緊急通報 ── */
  {
    slug: "emergency-and-safety",
    enSlug: "emergency-and-safety",
    nav: "緊急通報と安全",
    title: `ニュージーランドの緊急電話番号：${F.emergencyNumber}、${F.policeNonEmergency}と屋外での安全対策`,
    description: `警察・消防・救急は${F.emergencyNumber}、緊急でない警察への連絡は${F.policeNonEmergency}です。地震や津波のとき、トレッキングの前に取るべき行動をまとめています。`,
    related: ["healthcare-for-visitors", "phones-and-sim-cards", "driving-in-new-zealand"],
    blocks: [
      { h2: "主な電話番号" },
      {
        ul: [
          `${F.emergencyNumber} — 警察、消防、救急。無料で、携帯電話の残高がなくても発信できます。携帯電話から112に発信した場合も${F.emergencyNumber}につながります。`,
          `${F.policeNonEmergency} — 緊急でない警察への連絡（24時間対応。オンラインでの届け出も可能）。`,
          `${F.roadIncidentMobile} — 緊急性はあるものの生命に関わらない道路上のトラブル。携帯電話からは無料です（固定電話からは利用できません）。`,
          `Healthline ${F.healthline} — 24時間対応の無料健康相談。通訳を利用できます。`,
        ],
      },
      {
        p: `本当に緊急事態かどうか判断がつかず不安な場合について、ニュージーランド警察は「${F.emergencyNumber}に電話して、通信指令センターに相談してください」と案内しています。`,
      },
      { h2: "地震：Drop, Cover, Hold" },
      {
        p: `ニュージーランドは全土で地震の危険があります。揺れを感じたら、両手と両ひざを床につき、頭と首を守り（数歩以内に頑丈な机があればその下に入ります）、揺れが収まるまでつかまってください。屋外へ走り出たり、出入口の枠の下に立ったりしないでください。`,
      },
      { h2: "津波：Long or Strong, Get Gone" },
      {
        p: `どの海岸も津波の影響を受ける可能性があります。海岸近くにいて、揺れが1分以上続くか、立っていられないほど強い場合は、すぐに高台へ、またはできるだけ内陸へ避難してください。できるだけ徒歩か自転車で移動します。公式の警報を待たず、津波を見に行くことは絶対にしないでください。`,
      },
      { h2: "緊急速報（Emergency Mobile Alert）" },
      {
        p: `行政機関は、影響を受ける地域の携帯電話に警報を送ることができます。大きな警告音とともに通知が届きますので、手を止めて指示に従ってください。事前の登録は不要です。2017年以降に購入した携帯電話の多くは、この警報を受信できます。`,
      },
      { h2: "トレッキングの前に" },
      {
        ul: [
          `体力と経験に合ったコースを選び、天気を確認してください。山の天気は急変します。`,
          `防寒着と予備の食料を持参してください。`,
          `信頼できる人に計画を伝え、戻らなかった場合に通報してもらう時刻を決めておいてください。`,
          `助けを呼ぶ手段を携行してください。携帯電話の電波は途切れがちです。個人用遭難信号発信機（Personal Locator Beacon、PLB）は携帯電話が使えない場所でも機能します。PLBは、自然保護省（Department of Conservation）の複数のビジターセンターなどで借りられます。`,
        ],
      },
      { source: { label: "New Zealand Police — Call 111", url: "https://www.police.govt.nz/call-111" } },
      { source: { label: "New Zealand Police — Use 105", url: "https://www.police.govt.nz/use-105" } },
      {
        source: {
          label: "NEMA — Drop, Cover and Hold (factsheet)",
          url: "https://ja.getready.govt.nz/assets/Uploads/documents/earthquake/drop-cover-hold/drop-cover-earthquake-happens-fact-en-dec16.pdf",
        },
      },
      {
        source: {
          label: "NEMA — Long or Strong, Get Gone (factsheet)",
          url: "https://getready.govt.nz/assets/Uploads/documents/alternate-formats/large-print/pdf/09-long-strong-factsheet-lp-en-sep22.pdf",
        },
      },
      {
        source: {
          label: "Department of Conservation — Land Safety Code",
          url: "https://www.doc.govt.nz/parks-and-recreation/know-before-you-go/land-safety-code/",
        },
      },
    ],
    faq: [
      {
        q: "ニュージーランドの緊急電話番号は何番ですか？",
        a: `${F.emergencyNumber}です。警察・消防・救急に共通で、無料、携帯電話の残高がなくても発信できます。携帯電話から112に発信した場合も${F.emergencyNumber}に転送されます。`,
      },
      {
        q: "海岸で強い地震を感じたらどうすればよいですか？",
        a: "揺れが収まるまでDrop, Cover, Holdの姿勢を取り、その後すぐに高台か内陸へ避難してください。長い揺れや強い揺れそのものが津波の警告です。",
      },
    ],
  },

  /* ── 医療 ── */
  {
    slug: "healthcare-for-visitors",
    enSlug: "healthcare-for-visitors",
    nav: "医療とACC",
    title: "ニュージーランドでの旅行者の医療：ACC、費用、保険",
    description:
      "ACCは旅行者の事故によるけがを補償する場合がありますが、病気は対象外です。医療協定があるのは英国とオーストラリアだけで、日本との協定はありません。",
    related: ["emergency-and-safety", "phones-and-sim-cards", "length-of-stay"],
    blocks: [
      {
        p: `ニュージーランドの公的医療制度は、ほとんどの旅行者にとって無料ではありません。費用は、2つの別々の点によって決まります。事故によるけがかどうか、そして公費による医療を受ける資格があるかどうかです。`,
      },
      { h2: "事故：ACC" },
      {
        p: `ニュージーランドには、事故補償公社（Accident Compensation Corporation、ACC）が運営する無過失の事故補償制度があります。居住資格に関係なく、旅行者の事故によるけがの治療費も補償される場合があります。申請するかどうかは医師や病院が判断し、治療の際に申請書に記入します。支払いが行われるには、ACCが申請を承認する必要があります。`,
      },
      {
        note: `ACCが対象とするのは事故によるけがです。医療保険ではありません。病気は事故に当たらず、けがであってもACCがすべてを補償するわけではありません。政府によると、費用の一部を自己負担する場合があります。`,
      },
      { h2: "病気：原則として自己負担です" },
      {
        p: `公費医療の資格がない旅行者も公的医療サービスを利用できますが、通常は費用を支払う必要があります。一般開業医（GP）は民間の事業者で、料金を自ら設定しており、登録していない患者には高めの料金（「casual rate」）を請求するのが一般的です。登録できるのは公費医療の資格がある人だけです。受診の前に料金をご確認ください。`,
      },
      { h2: "医療協定は英国・オーストラリアとだけ" },
      {
        ul: [
          `英国：英国に通常居住する英国市民は、到着後に発症または悪化した症状について、ニュージーランド人と同じ条件で速やかな治療を受けられます。市民権を持たない英国の永住者は対象外です。`,
          `オーストラリア：一時的に滞在するオーストラリア人は、病院での治療や補助対象の医薬品を含め、直ちに必要な治療を受けられます。ただし、GP受診の補助や救急搬送の無料化は対象外です。`,
          `その他の国との協定はありません。日本との協定もありません。`,
        ],
      },
      {
        p: `Health New Zealandは、どちらの協定もすべてを補償するものではないこと、また2026年12月1日から公費医療の対象者が変わることを案内しています。`,
      },
      { h2: "旅行保険" },
      {
        p: `ニュージーランド政府は、特に公費医療の資格がない旅行者に対し、医療費を十分に補償する包括的な旅行保険への加入を強く勧めています。日本との医療協定はないため、日本のパスポートで渡航する方には直接関係します。`,
      },
      { h2: "困ったときの連絡先" },
      {
        ul: [
          `緊急時：${F.emergencyNumber}`,
          `Healthline：${F.healthline} — 24時間対応の無料相談で、通訳も利用できます。時間外診療のクリニックや薬局も案内してもらえます。`,
          `救急車の出動は、ウェリントン地域では無料です。その他の地域では、St Johnが一部の出動に料金を請求します。`,
          `大きな町には、時間外に営業する薬局があります。`,
        ],
      },
      {
        source: {
          label: "Health New Zealand — Publicly funded healthcare",
          url: "https://www.healthnz.govt.nz/hospitals-services/eligibility-subsidies/publicly-funded-healthcare",
        },
      },
      {
        source: {
          label: "Health New Zealand — Reciprocal health agreements",
          url: "https://www.healthnz.govt.nz/hospitals-services/eligibility-subsidies/reciprocal-health-agreements",
        },
      },
      {
        source: {
          label: "govt.nz — Get publicly funded health services",
          url: "https://www.govt.nz/browse/health/public-health-services/get-publicly-funded-health-services/",
        },
      },
      {
        source: { label: "Health New Zealand — Healthline", url: "https://www.healthnz.govt.nz/online-phone-healthcare/healthline" },
      },
    ],
    faq: [
      {
        q: "ACCは旅行者にも適用されますか？",
        a: "ACCが申請を承認すれば、居住資格に関係なく事故によるけがの治療費が補償される場合があります。病気は対象外で、費用の一部を自己負担する場合があります。",
      },
      {
        q: "日本人旅行者の治療は無料ですか？",
        a: "無料ではありません。ニュージーランドが医療協定を結んでいるのは英国とオーストラリアだけです。その他の旅行者は原則として自己負担となるため、政府は医療費を十分に補償する旅行保険への加入を勧めています。",
      },
    ],
  },

  /* ── 運転 ── */
  {
    slug: "driving-in-new-zealand",
    enSlug: "driving-in-new-zealand",
    nav: "ニュージーランドでの運転",
    title: "海外の運転免許証でニュージーランドを運転する：旅行者に必要なこと",
    description:
      "左側通行で、免許証は常に携帯します。英語表記でない場合は翻訳文または国際運転免許証も必要です。飲酒運転の基準と2026年11月の変更点も解説します。",
    related: ["emergency-and-safety", "length-of-stay", "smoking-and-alcohol", "phones-and-sim-cards"],
    blocks: [
      {
        p: `旅行者は、有効期限内の海外の運転免許証を持ち、ニュージーランドで運転資格の取り消しや停止を受けていなければ、その免許証で運転できます。NZeTAは運転とは関係がなく、運転免許証の代わりになるものでも、免許を制限するものでもありません。`,
      },
      { h2: "海外の運転免許証で運転できる期間" },
      {
        ul: [
          `2026年10月31日まで：海外の普通自動車免許では最後の入国日から最長18か月、二輪・大型車両の免許では12か月。`,
          `2026年11月1日から：普通自動車免許の期間が、最後の入国日から12か月に短縮されます。`,
          `2024年11月1日から2026年10月31日までに入国した方には、引き続き18か月の期間が適用されます。`,
        ],
      },
      {
        p: `日本のパスポートをお持ちの方は、旅行者として1回の入国につき最長${F.stayMonths}か月まで滞在できます（${F.stayUkMonths}か月は英国旅券のみ）。そのため、これらの期間が関係するのは、別のビザでそれより大幅に長く滞在する場合に限られます。`,
      },
      { h2: "運転免許証が英語表記でない場合" },
      {
        p: `正確な英語の翻訳文、または国際運転免許証（IDP）も携帯する必要があります。元の運転免許証も常に必要です。翻訳文は、ニュージーランド運輸庁（NZ Transport Agency、NZTA）が認定した翻訳サービス、大使館・領事館・高等弁務官事務所、または免許証の発行機関が作成したものでなければなりません。国連の道路交通条約に基づいて発行された国際運転免許証は翻訳文として認められ、普通自動車免許については、有効期限内または期限切れ後6か月以内のものが使えます。`,
      },
      {
        note: `個々の国の運転免許証が「英語表記」に当たるかどうかについて、ニュージーランドの当局は国別の判断を示していません。示されているのは、英語表記でない場合は認定された翻訳文または国際運転免許証と、元の免許証の両方を携帯するというルールだけです。レンタカーを利用する場合、NZTAは、契約前に希望する車両を自分の免許で運転できるかをレンタカー会社に確認するよう勧めています。最低年齢などの条件は各社が定めています。`,
      },
      { h2: "旅行者が戸惑いやすいルール" },
      {
        ul: [
          `左側を走行し、交差点や道路への進入時も左側を保ってください。`,
          `一時停止の標識では完全に停止し、すべての車両に道を譲ります。ラウンドアバウトは時計回りに進み、右から来る車両に道を譲ります。`,
          `1車線の橋では、標識の小さな赤い矢印が、待つべき方向を示しています。`,
          `中央線の自車側に黄色の実線がある場合は、追い越し禁止です。`,
          `乗車する全員がシートベルトを着用する必要があり、7歳未満の子どもには認定されたチャイルドシートが必要です。`,
          `運転中に携帯電話を手に持って使用することは禁止されています。違反するとNZ$150の反則金と違反点数20点が科されます。`,
          `制限速度はkm/hで標識に表示されています。車両総重量3,500kgを超える車両やトレーラー（キャンピングトレーラーを含む）を牽引する車両は、制限速度が100km/hの区間でも最高90km/hです。`,
        ],
      },
      { h2: "飲酒・薬物とスピード違反" },
      {
        ul: [
          `20歳以上の運転者：呼気1リットルあたりアルコール250マイクログラム（血液100mlあたり50mg）が上限です。`,
          `20歳未満の運転者：上限はゼロです。`,
          `警察は、いつでも呼気によるアルコール検査や唾液による薬物検査を行うことができます。`,
          `スピード違反の反則金は、NZ$30（超過10km/h未満）からNZ$630（超過50km/hまで）です。40km/hを超える超過では、さらに28日間の免許停止となる場合があります。`,
        ],
      },
      {
        p: `警察が停車を求めるときは、赤と青の警告灯とサイレンを鳴らして後方から追走します。できるだけ早く安全に路肩に停車し、車内でお待ちください。緊急性はあるものの生命に関わらない道路上のトラブルは、携帯電話から${F.roadIncidentMobile}に通報できます。`,
      },
      {
        note: `NZTAは、旅行者向けの冊子「Driving in New Zealand」を多くの言語で公開しているほか、ニュージーランドの交通規則集（New Zealand Road Code）の全文をオンラインで公開しています。`,
      },
      {
        source: {
          label: "NZ Transport Agency — Driving on NZ roads (visitors)",
          url: "https://www.nzta.govt.nz/travelling-on-our-roads/visitors-and-new-residents/driving-on-nz-roads",
        },
      },
      {
        source: {
          label: "NZ Transport Agency — Driving in New Zealand booklet",
          url: "https://www.nzta.govt.nz/resources/driving-in-new-zealand-booklet",
        },
      },
      {
        source: {
          label: "New Zealand Police — Road rules and reasons",
          url: "https://www.police.govt.nz/advice-services/driving-and-road-safety/being-safe-road-rules-and-reasons",
        },
      },
      {
        source: { label: "New Zealand Police — Speeding fines", url: "https://www.police.govt.nz/faq/what-are-the-fines-for-speeding" },
      },
    ],
    faq: [
      {
        q: "海外の運転免許証でニュージーランドを運転できますか？",
        a: "有効期限内の免許証であれば運転できます。英語表記でない場合は、認定された英語の翻訳文または国際運転免許証を、元の免許証と一緒に携帯してください。",
      },
      {
        q: "ニュージーランドの飲酒運転の基準は？",
        a: "20歳以上の運転者は呼気1リットルあたり250マイクログラム（血液100mlあたり50mg）、20歳未満の運転者はゼロです。",
      },
      {
        q: "道路は右側通行ですか、左側通行ですか？",
        a: "左側通行です。交差点や道路への進入時も、左側を保ってください。",
      },
    ],
  },

  /* ── 喫煙と飲酒 ── */
  {
    slug: "smoking-and-alcohol",
    enSlug: "smoking-and-alcohol",
    nav: "喫煙・電子たばこ・飲酒",
    title: "ニュージーランドの喫煙・電子たばこ・飲酒のルール",
    description:
      "酒類・たばこ・電子たばこの購入は18歳から。旅行者の身分証明にはパスポートを使います。バーの屋内は禁煙で、地域ごとの飲酒禁止区域もあります。",
    related: ["driving-in-new-zealand", "public-holidays", "traveller-declaration"],
    blocks: [
      { h2: "酒類の購入は18歳から、パスポートで年齢確認" },
      {
        p: `酒類を購入できる法定年齢は18歳です。25歳以下に見える方は、年齢確認を求められる場合があります。認められる身分証明書は、パスポート、ニュージーランドの運転免許証、Kiwi Access Cardの3つだけです。海外の運転免許証は含まれていないため、お酒を飲む予定がある場合はパスポートを携帯してください。`,
      },
      {
        ul: [
          `バー、パブ、クラブは遅くとも午前4時までに閉店します。スーパーマーケットや酒類販売店での販売は午前7時から午後11時までです（自治体が別の時間を定める場合があります）。`,
          `酔っている人に酒類を提供したり、酒類提供の許可を受けた店に入店させたりすることはできません。`,
          `偽造した身分証明書で年齢を偽ると、NZ$250の反則金が科される場合があります。`,
          `18歳未満の者に酒類を提供できるのは、親または保護者、もしくはその明確な同意を得た人に限られます。`,
        ],
      },
      { h2: "飲酒禁止区域" },
      {
        p: `多くの都市では、中心街やスタジアム周辺など、特定の公共の場所での飲酒が禁止されています。禁止区域で飲酒したり、開封済みの容器を持っていたりすると、NZ$250の反則金または逮捕の対象となる場合があります。禁止区域には、道路や公園だけでなく駐車場が含まれることもあります。タクシーを含む公共交通機関の車内での飲酒も、反則金の対象となる場合があります。`,
      },
      {
        p: `禁止区域と時間帯は、各自治体が定めています。たとえばハミルトンでは、中心街での公共の場所での飲酒は24時間禁止、その他の公共の場所では午後10時から午前6時まで禁止されています。滞在先の自治体のウェブサイトでご確認ください。`,
      },
      { h2: "喫煙と電子たばこ" },
      {
        ul: [
          `職場、酒類提供の許可を受けた店、一部の屋内公共スペースの屋内では、喫煙・電子たばこの使用は常時禁止です。バー、レストラン、カフェ、カジノ、クラブの屋内は2004年から禁煙です。`,
          `学校や保育施設の敷地内では、屋内・屋外を問わずどちらも禁止です。`,
          `子どもが同乗する車内での喫煙・電子たばこの使用は禁止です。`,
          `多くの自治体が、公園、遊び場、イベントを禁煙としています。`,
          `たばこや電子たばこ製品を購入できるのは18歳からです。`,
        ],
      },
      {
        p: `使い捨て型の電子たばこは、2025年6月17日から販売が禁止されています。一定の生年以降の人へのたばこ販売を禁じる「スモークフリー世代」法は施行されないまま2024年に廃止されたため、購入年齢は18歳のままです。`,
      },
      { h2: "ご自身で持ち込む場合" },
      {
        p: `${F.customsAlcoholAgeMin}歳以上の旅行者は、ワインまたはビール${F.customsWineBeerLitres}リットル、蒸留酒またはリキュール${F.customsSpiritsBottles}本（1本1.125リットルまで）、紙巻きたばこ${F.customsCigarettes}本またはたばこ製品50gまでを免税で持ち込めます。これを超える分は申告が必要です。`,
      },
      {
        source: {
          label: "New Zealand Police — Visitors' safety guide",
          url: "https://www.police.govt.nz/advice/personal-community/keeping-safe/visitors-safety-guide",
        },
      },
      {
        source: {
          label: "Ministry of Justice — Sale and supply of alcohol: key points for the public",
          url: "https://www.justice.govt.nz/justice-sector-policy/key-initiatives/key-initiatives-archive/sale-and-supply-of-alcohol/key-points-for-the-public/",
        },
      },
      {
        source: {
          label: "Ministry of Health — About the Smokefree Act",
          url: "https://www.health.govt.nz/regulation-legislation/vaping-herbal-smoking-and-smokeless-tobacco/about-the-smokefree-act",
        },
      },
      {
        source: {
          label: "New Zealand Customs Service — Duty-free shopping",
          url: "https://www.customs.govt.nz/travel-to-and-from-new-zealand/duty-free-shopping",
        },
      },
    ],
    faq: [
      {
        q: "ニュージーランドでは何歳からお酒を買えますか？",
        a: "酒類を購入できる法定年齢は18歳です。18歳未満の者に酒類を提供できるのは、親または保護者、もしくはその同意を得た人に限られます。",
      },
      {
        q: "バーで海外の運転免許証を年齢確認に使えますか？",
        a: "使えません。年齢確認に認められるのは、パスポート、ニュージーランドの運転免許証、Kiwi Access Cardだけです。",
      },
      {
        q: "レストランのテラス席でたばこを吸ってもよいですか？",
        a: "法律で禁止されているのは屋内での喫煙と電子たばこの使用です。屋外は法律上は認められていますが、店舗が独自に禁止している場合や、自治体が屋外を禁煙区域としている場合があります。",
      },
    ],
  },

  /* ── 2026-11-15 追加（英語 major-airports / public-transport・確認日 2026年11月15日）。
        ⚠️ 英語版と同じく、オークランド空港の施設・SkyBus、AirportLink の運賃、
           クライストチャーチ・クイーンズタウンの運賃額は書かない（未確認）。 ── */
  {
    slug: "major-airports",
    enSlug: "major-airports",
    added: "2026-11-15",
    checked: CHECKED_NOV,
    nav: "国際空港",
    title: "ニュージーランドの国際空港：オークランド、ウェリントン、クライストチャーチ、クイーンズタウン",
    description:
      "税関のeGateがある4空港について、到着時の流れと、各空港から公共交通機関で市内へ向かう方法をまとめています。",
    related: ["public-transport", "egate-new-zealand", "traveller-declaration", "biosecurity"],
    blocks: [
      {
        p: `ニュージーランド税関は、オークランド、ウェリントン、クライストチャーチ、クイーンズタウンの4空港でeGateを運用しており、到着・出発のどちらでも利用できます。この4空港のうち、乗り継ぎ（トランジット）客を取り扱っているのはオークランドだけです。`,
      },
      { h2: "到着時の流れ" },
      {
        ul: [
          `入国審査に進む前に、ニュージーランド入国申告（NZTD）を済ませてください。税関によると、eGateでパスポートを読み取る際、または係官がパスポートを確認する際に自動で照合されるため、印刷は不要です。`,
          `税関は、税関検査、手荷物の受け取り、生物検疫検査に通常より時間がかかる場合があり、待ち行列ができることも多いと案内しています。`,
          `国際線で到着するすべての方は、生物検疫のリスク審査を受けます。`,
        ],
      },
      { h2: "eGateは2027年9月までに入れ替えられます" },
      {
        p: `税関は2027年9月までに全国のeGateを入れ替える予定で、その間は通常より待ち時間が長くなる場合があると案内しています。この期間にニュージーランドを出国する場合は、出発と税関手続きのために時間に十分な余裕を持つよう、税関が呼びかけています。`,
      },
      { h2: "オークランド" },
      {
        p: `オークランド国際空港は、ニュージーランドで乗り継ぎができる唯一の空港で、乗り継ぎ客はトランジットエリアにとどまる必要があります。空港と市内を結ぶ公共交通機関はAuckland Transportが運営しています。オレンジ色のAirportLinkバスは、国際線ターミナルではAのバス停、国内線ターミナルではBのバス停から発車します。路線と支払い方法は、公共交通機関のページで説明しています。`,
      },
      { h2: "ウェリントン" },
      {
        ul: [
          `Airport Expressは、ウェリントン空港とウェリントン駅（Wellington Railway Station）の間を毎日運行しています。`,
          `所要時間は、交通状況によりおよそ25〜35分です。`,
          `ターミナル1階のE扉から外に出て、Airport Expressの案内表示に従ってください。`,
          `ウェリントン空港によると、Snapperカードは1階のE扉近く（国際線到着エリア付近）にあるSnapperキオスクでNZ$10で購入でき、チャージもできます。`,
        ],
      },
      { h2: "クライストチャーチ" },
      {
        ul: [
          `バスは国際線到着エリアの北端、Novotelの隣から発車します（9番扉から外へ出ます）。`,
          `3番の路線は、空港からアボンヘッド、市中心部を経てサムナーまで運行しています。クライストチャーチ空港は、平日は10分ごと、週末は15分ごとの定期便と案内しています。`,
          `29番の路線は、空港からフェンダルトンを経て市内へ向かい、毎日30分ごとに運行しています。`,
        ],
      },
      { h2: "クイーンズタウン" },
      {
        ul: [
          `国際線で到着した場合は、まず入国審査を通過してから手荷物を受け取ります。`,
          `路線バスの乗り場はターミナルの前にあり、案内表示も分かりやすくなっています。バスは到着・出発エリアの近くにおよそ15分ごとに停車します。`,
        ],
      },
      { source: { label: "New Zealand Customs Service — eGate", url: "https://www.customs.govt.nz/travel-to-and-from-new-zealand/travel-by-air/egate" } },
      { source: { label: "New Zealand Customs Service — Travel by air", url: "https://www.customs.govt.nz/travel-to-and-from-new-zealand/travel-by-air" } },
      { source: { label: "Auckland Transport — Airport services", url: "https://at.govt.nz/bus-train-ferry/bus-services/airport-services" } },
      { source: { label: "Wellington Airport — Airport Express bus", url: "https://www.wellingtonairport.co.nz/transport/airport-express-bus/" } },
      { source: { label: "Christchurch Airport — Public transport", url: "https://www.christchurchairport.co.nz/travellers/parking-and-transport/public-transport/" } },
      { source: { label: "Queenstown Airport — Arrivals guide", url: "https://www.queenstownairport.co.nz/at-the-airport/arrivals-guide/" } },
      { source: { label: "Queenstown Airport — Public bus transport", url: "https://www.queenstownairport.co.nz/parking-transport/transport-options/public-bus-transport/" } },
    ],
  },

  {
    slug: "public-transport",
    enSlug: "public-transport",
    added: "2026-11-15",
    checked: CHECKED_NOV,
    nav: "公共交通機関",
    title: "ニュージーランドの公共交通機関：オークランド、ウェリントン、クライストチャーチ、クイーンズタウン",
    description:
      "各都市でのバス・鉄道の支払い方法、空港アクセス、運賃の上限、インターアイランダー（フェリー）について、各運営事業者の案内をもとにまとめています。",
    related: ["major-airports", "driving-in-new-zealand", "money-and-tipping", "phones-and-sim-cards"],
    blocks: [
      {
        p: `公共交通機関は地域ごとに運営されており、それぞれ独自のカードがあります。複数の都市では銀行カードのタッチ決済で支払えますが、ルールは地域によって異なります。以下は、各運営事業者が案内している内容です。`,
      },
      { h2: "オークランド：空港から市内へ" },
      {
        ul: [
          `オレンジ色のAirportLinkバスが、オークランド空港とプヒヌイ駅（Puhinui Station）、マヌカウ・バスステーション（Manukau Bus Station）を結んでいます。`,
          `プヒヌイ駅からは、毎日午前4時30分から午前0時40分まで10分ごとに運行しています。`,
          `プヒヌイ駅から国際線ターミナルまでは18〜20分、国内線ターミナルまでは13〜17分です。`,
          `プヒヌイ駅からは、East West LineとSouth City Lineの列車がカランガ・ア・ハペ（Karanga-a-Hape）、テ・ワイホロツィウ（Te Waihorotiu）、ワイテマタ（Waitematā）方面へ運行しています。`,
          `このほか、38番の路線が空港とオネフンガの間をマンゲレ・タウンセンター経由で運行しています。オネフンガから空港までは30〜35分です。`,
          `工事のため列車が運休している場合は、プヒヌイ駅行きの代行バスをご利用ください。`,
        ],
      },
      { h2: "オークランド：支払い方法" },
      {
        p: `Auckland Transportでは、AT HOPカード、タッチ決済対応のデビットカード・クレジットカード（Visa、Mastercard、American Express、UnionPay）、スマートフォンやスマートウォッチで支払えます。`,
      },
      {
        ul: [
          `AT HOPカードは、窓口で購入する場合はNZ$5（購入時に最低NZ$1のチャージが必要）、券売機ではNZ$20分の残高込みでNZ$25です。オークランド空港の国内線・国際線ターミナルで販売されています。`,
          `タッチ決済での支払いには、大人のHOP運賃が適用されます。`,
          `1人ずつ、自分のタッチ決済カードまたは端末で乗車時・降車時にタッチする必要があります。タッチ決済では、ほかの人の分をまとめて支払うことはできません。`,
          `AT HOPカードでは、7日間の支払額の上限はNZ$50です。タッチ決済にはこの7日間の上限はなく、代わりに1日NZ$20の上限があります。`,
          `乗り換えの場合は、降車時のタッチから30分以内に次の乗車でタッチし、4時間以内に移動を終える必要があります。`,
          `ワイヘキ島行きのFullers360や観光用フェリーは、タッチ決済の対象外です。`,
          `紙の乗車券があるのは列車とフェリーだけで、バスにはありません。`,
          `1日のタッチ決済の利用額がNZ$35を超えると、明細に2件の請求として表示される場合があります。`,
        ],
      },
      { h2: "ウェリントン：Airport Express" },
      {
        ul: [
          `MetlinkのAirport Express（AX）は、早朝と夜の最初の便を除き、毎日10〜20分ごとに運行しています。`,
          `ウェリントン駅から空港までは、およそ25〜35分です。`,
          `支払いは車内で、Snapper、現金、タッチ決済のいずれかで行います。`,
          `大人：現金またはタッチ決済でNZ$12.00、SnapperカードでNZ$9.23。子ども：現金またはタッチ決済でNZ$6.00、SnapperカードでNZ$4.62。`,
          `Airport Expressには独自のタッチ決済の仕組みがあります。乗車時に車両前方の端末にカードを1回タッチするだけで、降車時のタッチは不要です。`,
          `オフピーク割引や無料乗り換えは、Airport Expressには適用されません。`,
          `Snapperカード1枚で、最大5人まで乗車時のタッチができます。`,
        ],
      },
      {
        p: `Metlinkは、SuperGoldカードに相当する海外のカードでは、オフピーク時間帯の無料乗車の対象にならないと案内しています。`,
      },
      { h2: "クライストチャーチ：Motu Move" },
      {
        ul: [
          `クライストチャーチ、セルウィン、ワイマカリリのMetroバスとフェリーでは、支払いと乗車券にMotu Moveを使います。`,
          `Apple PayやGoogle Payを含め、クレジットカード・デビットカードのタッチ決済で支払えますが、カードまたは端末1つにつき1人分に限られます。`,
          `クライストチャーチ以外にいる場合は、Motu MoveカードをオンラインでNZ$10（1枚あたり）で注文でき、最低NZ$5のチャージが必要です。`,
          `Motu Moveのすべての支払い方法で、運賃の上限と、2時間以内に最大2回までの無料乗り換えが適用されます。`,
        ],
      },
      {
        note: `クライストチャーチ空港によると、Metroバスでは現在もMetrocardと現金を受け付けていますが、2026年11月23日に廃止されます。この日以降は、MetrocardまたはMetroでの現金払いはできなくなります。`,
      },
      { h2: "クイーンズタウン：OrbusとBee Card" },
      {
        ul: [
          `Orbusの路線網は、オタゴ地方議会（Otago Regional Council）が運営しています。`,
          `登録済みのBee Cardが最も安い運賃で利用でき、車内では現金も使えます。`,
          `未登録のカードには、大人運賃が適用されます。`,
          `Bee Cardは、オンライン、空港ターミナル内のPaperPlus、または営業時間内にフランクトンのオタゴ地方議会の事務所で入手できます。`,
          `同じBee Cardで45分以内に乗り換えると、乗り換え1回分が無料になります。`,
        ],
      },
      { h2: "島間の移動と鉄道" },
      {
        p: `KiwiRailのGreat Journeys New Zealandは、ウェリントンとピクトンの間のクック海峡を渡るフェリー「インターアイランダー（Interislander）」（距離93km、所要3時間半）と、3つの鉄道路線を運営しています。ノーザン・エクスプローラー（オークランド〜ウェリントン）、トランツアルパイン（クライストチャーチ〜グレイマウス）、コースタル・パシフィック（クライストチャーチ〜ピクトン）です。`,
      },
      {
        note: `運賃、時刻表、変更点は各運営事業者が個別に公表しています。ご利用の日について、各事業者のウェブサイトでご確認ください。`,
      },
      { source: { label: "Auckland Transport — Airport services", url: "https://at.govt.nz/bus-train-ferry/bus-services/airport-services" } },
      { source: { label: "Auckland Transport — Buy an AT HOP card", url: "https://at.govt.nz/bus-train-ferry/at-hop-card/buy-at-hop-card" } },
      { source: { label: "Auckland Transport — Using contactless payments", url: "https://at.govt.nz/bus-train-ferry/contactless-payments/using-contactless-payments-on-auckland-public-transport" } },
      { source: { label: "Auckland Transport — 7-day fare cap", url: "https://at.govt.nz/bus-train-ferry/at-hop-card/7-day-fare-cap-for-auckland-public-transport" } },
      { source: { label: "Auckland Transport — Visitors' guide to public transport", url: "https://at.govt.nz/bus-train-ferry/visitors-guide-to-public-transport-in-auckland" } },
      { source: { label: "Metlink — Airport Express", url: "https://www.metlink.org.nz/getting-started/airport-express" } },
      { source: { label: "Christchurch Airport — Public transport", url: "https://www.christchurchairport.co.nz/travellers/parking-and-transport/public-transport/" } },
      { source: { label: "Queenstown Airport — Public bus transport", url: "https://www.queenstownairport.co.nz/parking-transport/transport-options/public-bus-transport/" } },
      { source: { label: "Great Journeys New Zealand — Interislander Cook Strait crossing", url: "https://www.greatjourneysnz.com/routes/interislander-cook-strait-crossing/" } },
      { source: { label: "Great Journeys New Zealand", url: "https://www.greatjourneysnz.com/" } },
    ],
  },
];

export const JA_PRACTICAL: LangPage[] = RAW.map((p) => ({ ...p, checked: p.checked ?? CHECKED }));
