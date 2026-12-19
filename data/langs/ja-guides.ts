import { FACTS as F } from "./_schema";
import type { LangPage } from "./_schema";

/*
 * 英語ページの横展開（2026-11-15 版の構成を日本語版に展開）。
 * ⚠️ 数値は F（data/facts.ts）から入れる。本文に直接書かない。
 * ⚠️ 読者＝日本国旅券の保持者。ビザ免除国・地域の一覧に条件なしで掲載（NZeTA で入国・ビザ不要）、eGate 対象。
 *    滞在は1回3か月まで（6か月は英国旅券のみ）・12か月で合計6か月まで。
 * ⚠️ 英語 pages-guides.ts 由来の4本（common-mistakes / nzeta-app / official-website / news）は
 *    英語側と同じく NZ$23（Web）と IVL の金額を出さない（2026-11-15 に再確認できていないため）。
 * ⚠️ 英語版にある「最も多い原因」型の言い切り（出典なし）は訳さない。
 * ⚠️ アプリ内で申請状況を確認できる、という英語 status-check の一文は公式で未確認のため訳さない。
 * ⚠️ 日本は EU 加盟国ではない。news の 2024年9月 EU 開放の項目で日本を対象と書かない。
 */

/* 英語 pages-guides.ts のページの確認日（= "15 November 2026"） */
const CHECKED = "2026年11月15日";
/* F.decisionTypical（"72 hours"）の日本語表記。⚠️ F 側を変えたらここも変える */
const DECISION = "72時間"; // = F.decisionTypical
const ADDED = "2026-11-15";

const INZ_NZETA = {
  label: "Immigration New Zealand — New Zealand Electronic Travel Authority (NZeTA)",
  url: "https://www.immigration.govt.nz/visas/new-zealand-electronic-travel-authority-nzeta/",
};
const INZ_WAIVER = {
  label: "Immigration New Zealand — Visa Waiver Visitor Visa",
  url: "https://www.immigration.govt.nz/visas/visa-waiver-visitor-visa/",
};
const INZ_WAIVER_LIST = {
  label: "Immigration New Zealand — Visa waiver countries and territories",
  url: "https://www.immigration.govt.nz/visit/what-you-need-to-visit-new-zealand/visa-waiver-countries-and-territories/",
};
const APP_STORE = {
  label: "Apple App Store — NZeTA (Ministry of Business, Innovation and Employment)",
  url: "https://apps.apple.com/nz/app/nzeta/id1470900142",
};

export const jaGuides: LangPage[] = [
  /* ── required-documents ── */
  {
    slug: "required-documents",
    enSlug: "required-documents",
    added: ADDED,
    nav: "申請に必要なもの",
    title: "NZeTA の申請に必要なもの",
    description:
      "有効なパスポート、顔写真、メールアドレス、支払い用のカードが必要です。写真の撮り方と、申請時に質問される内容をまとめています。",
    related: ["how-to-apply", "passport-validity", "children-and-infants", "processing-time"],
    blocks: [
      {
        p: `NZeTA の申請手続きは短時間で終わります。ほとんどの方は、次の4点を手元に用意しておけば足ります。なお、日本国旅券は Immigration New Zealand のビザ免除国・地域の一覧に条件なしで掲載されており、日本国旅券で観光などの短期訪問をする場合はビザではなく NZeTA で渡航できます。`,
      },
      { h2: "用意する4点" },
      {
        ul: [
          `今回の渡航に有効なパスポート。許可はこのパスポートにひも付けられます。`,
          `申請の途中で撮影する顔写真。`,
          `渡航中も確認できるメールアドレス。`,
          `支払いに使うクレジットカードまたはデビットカード。`,
        ],
      },
      { h2: "顔写真について" },
      {
        p: `アプリでは申請の途中でその場で写真を撮影します。カメラを正面から見て、顔に均一に光が当たるようにし、帽子とサングラスを外し、無地に近い背景で撮影してください。特に顔に影が入らないようご注意ください。`,
      },
      { h2: "申請時に回答する質問" },
      {
        ul: [
          `犯罪歴。刑期を終えてから長い年月が経っているものも含みます。`,
          `いずれかの国から強制退去や入国禁止の処分を受けたことがあるかどうか。`,
          `渡航の目的。クルーズ船で入国する方は、乗船する船の名前。`,
        ],
      },
      {
        note: `質問には正確に回答してください。確認が必要な回答は審査に時間がかかるだけですが、事実と異なる回答は却下につながるおそれがあり、その後の申請にも影響します。`,
      },
      { source: INZ_WAIVER_LIST },
    ],
  },

  /* ── status-check ── */
  {
    slug: "status-check",
    enSlug: "status-check",
    added: ADDED,
    nav: "審査状況の確認",
    title: "NZeTA の審査状況を確認する方法",
    description:
      "結果の通知が届く先、取得済みの NZeTA の確認方法、メールが届かない場合の対処をまとめています。",
    related: ["processing-time", "official-website", "validity", "if-declined"],
    blocks: [
      {
        p: `審査の結果は、申請時に入力したメールアドレスに届きます。印刷する必要はありません。許可は電子的にパスポートとひも付けられています。`,
      },
      { h2: "メールが届かない場合" },
      {
        ul: [
          `まず迷惑メールフォルダやプロモーションのフォルダをご確認ください。`,
          `申請時に入力したメールアドレスに誤りがないかご確認ください。`,
          `Immigration New Zealand は審査状況の確認ページ（nzeta.immigration.govt.nz/check-status）を設けています。`,
          `何か問題が起きたと判断する前に、通常の審査期間が過ぎるまでお待ちください。`,
        ],
      },
      { h2: "以前に取得した NZeTA を確認する場合" },
      {
        p: `申請から${F.validYears}年以上経っている場合、その NZeTA は有効期限が切れています。まだ有効かどうか分からない場合は、Immigration New Zealand の公式窓口で確認するのが確実です。パスポート番号の入力を求める第三者のサイトは利用しないでください。`,
      },
      {
        note: `パスポート情報を入力する場所には十分ご注意ください。正規の窓口は immigration.govt.nz と公式アプリだけです。`,
      },
    ],
  },

  /* ── six-months-in-12-months ── */
  {
    slug: "six-months-in-12-months",
    enSlug: "six-months-in-12-months",
    added: ADDED,
    nav: `12か月で${F.stayMaxInTwelveMonths}か月`,
    title: `滞在を実際に制限するルール：12か月のうち合計${F.stayMaxInTwelveMonths}か月まで`,
    description: `1回の入国で${F.stayMonths}か月まで、というだけではありません。何回に分けて渡航しても、ニュージーランドに滞在できるのは12か月のうち合計${F.stayMaxInTwelveMonths}か月までです。`,
    related: ["length-of-stay", "leaving-and-returning", "extending-your-stay", "nzeta-or-visitor-visa"],
    blocks: [
      {
        p: `多くの解説は「1回の入国につき${F.stayMonths}か月まで」で終わっています。これは正しいのですが、実際に旅行者が問題になるのはこの上限ではありません。Immigration New Zealand は滞在の合計期間にも上限を設けており、${2 * F.stayMaxInTwelveMonths}か月のうちニュージーランドを訪問できるのは合計${F.stayMaxInTwelveMonths}か月までです。`,
      },
      { h2: "上限が2つある理由" },
      {
        p: `1回あたりの上限は、1回の入国でどれだけ滞在できるかを定めるもので、日本国旅券の場合は${F.stayMonths}か月です（${F.stayUkMonths}か月は英国旅券のみに適用されます）。「${2 * F.stayMaxInTwelveMonths}か月のうち${F.stayMaxInTwelveMonths}か月」のルールは、1年のうち合計でどれだけ国内に滞在できるかを定めます。両方の上限を守る必要があります。`,
      },
      { h2: "具体的に意味すること" },
      {
        ul: [
          `1年の間に${F.stayMonths}か月の滞在を2回行うと、${F.stayMaxInTwelveMonths}か月の上限に達します。`,
          `期間は暦年ではなく移動する12か月で、入国しようとする日からさかのぼって数えます。`,
        ],
      },
      { h2: `すでに${F.stayMaxInTwelveMonths}か月を使い切っている場合` },
      {
        p: `Immigration New Zealand はこの点を明確にしています。過去12か月の間にすでにニュージーランドに合計${F.stayMaxInTwelveMonths}か月滞在している方は、渡航前に訪問者ビザ（Visitor Visa）を申請する必要があります。この場合 NZeTA で渡航することはできず、その判断は搭乗前の段階で下されます。`,
      },
      { source: INZ_WAIVER },
      {
        note: `NZeTA が承認されていても、このルールが免除されるわけではありません。NZeTA は渡航を認めるものであり、${F.stayMaxInTwelveMonths}か月の枠をまだ使い切っていないことを証明するものではありません。`,
      },
    ],
  },

  /* ── leaving-and-returning ── */
  {
    slug: "leaving-and-returning",
    enSlug: "leaving-and-returning",
    added: ADDED,
    nav: "出国と再入国",
    title: `一度出国すれば${F.stayMonths}か月は数え直しになるのか`,
    description: `オーストラリアに短期間出国して戻っても、新たに${F.stayMonths}か月が加わるわけではありません。数え直しになるもの・ならないもの、再入国を繰り返すと質問を受けやすくなる理由を説明します。`,
    related: ["six-months-in-12-months", "length-of-stay", "extending-your-stay", "passport-validity"],
    blocks: [
      {
        p: `ビザ免除でニュージーランドに滞在する際に、誤解されやすい点です。結論から申し上げると、数え直しにはなりません。オーストラリアや太平洋の島国に出国して戻っても、新たに${F.stayMonths}か月が与えられるわけではありません。`,
      },
      { h2: "数え直しになるもの・ならないもの" },
      {
        ul: [
          `1回あたりの期間は数え直しになります。新たな入国のたびに、最長${F.stayMonths}か月の新しい滞在となります。`,
          `合計の上限は数え直しになりません。${2 * F.stayMaxInTwelveMonths}か月のうち${F.stayMaxInTwelveMonths}か月までという上限は変わりません。`,
          `NZeTA 自体にはどちらの場合も影響がありません。有効期間は${F.validYears}年で、複数回の入国に使えます。`,
        ],
      },
      {
        p: `つまり、出国しても滞在できる期間が増えるわけではなく、もともと持っている期間を複数回の滞在に分けているにすぎません。${F.stayMaxInTwelveMonths}か月のうち4か月を使った後に出国して再入国した場合、残りは2か月です。`,
      },
      { h2: "計算と同じくらい渡航の傾向が見られます" },
      {
        p: `入国審査官は、1回ごとの入国ではなく渡航歴の全体を見ます。3か月ごとに3日間だけ出国し、残りの期間をニュージーランドで過ごしている方は、入国スタンプの記録にかかわらず、実質的に現地で生活しているとみなされます。日本での生活基盤、仕事、長期滞在の資金をどう賄っているかについて質問を受けることを想定しておいてください。`,
      },
      { h2: "再入国の際に用意しておくもの" },
      {
        ul: [
          `出国用または帰国用の航空券。`,
          `十分な資金があることを示す書類。1か月あたり${F.fundsPerMonth}、宿泊費を支払い済みの場合は1か月あたり${F.fundsPerMonthPrepaid}が目安です。`,
          `帰国することを示すもの。勤務先、住居の契約、在学、家族の事情などです。`,
        ],
      },
      { source: INZ_WAIVER },
      {
        note: `渡航の目的上、1年に${F.stayMaxInTwelveMonths}か月を超える滞在がどうしても必要な場合は、出入国を繰り返すのではなく、渡航前に訪問者ビザを申請してください。`,
      },
    ],
  },

  /* ── extending-your-stay ── */
  {
    slug: "extending-your-stay",
    enSlug: "extending-your-stay",
    added: ADDED,
    nav: "滞在の延長",
    title: "ビザ免除での滞在は延長できるのか",
    description:
      "NZeTA 自体を延長する手続きはありません。ニュージーランド国内から訪問者ビザを申請する方法はありますが、申請の時期が重要です。",
    related: ["six-months-in-12-months", "length-of-stay", "nzeta-or-visitor-visa", "medical-treatment"],
    blocks: [
      {
        p: `NZeTA はビザではなく、延長の手続きもありません。有効期間${F.validYears}年の許可は、航空機などに搭乗することを認めるものであり、長く滞在することを認めるものではありません。ビザ免除で認められる期間を超えて滞在したい場合は、別の在留資格である訪問者ビザ（Visitor Visa）が必要です。`,
      },
      { h2: "滞在期限が切れる前に申請してください" },
      {
        p: `ニュージーランドに適法に滞在している間に行う申請と、認められた滞在期間が過ぎた後の申請とでは、扱いが大きく異なります。期限を過ぎた時点で不法滞在となり、その後のニュージーランドでの申請に影響するほか、他の国でも不利に扱われる可能性があります。検討しているうちに期限を過ぎてしまうことのないようご注意ください。`,
      },
      { h2: `${F.stayMaxInTwelveMonths}か月の上限は引き続き適用されます` },
      {
        p: `訪問者ビザにも、訪問者としての合計滞在期間の上限があります。Immigration New Zealand の基準では、訪問者がニュージーランドに滞在できるのは${2 * F.stayMaxInTwelveMonths}か月のうち${F.stayMaxInTwelveMonths}か月までで、それを超える滞在には特別な理由の説明が求められます。`,
      },
      { h2: "訪問者ビザでは求められ、NZeTA では求められないもの" },
      {
        ul: [
          `延長後の期間全体をまかなえる資金の証明。`,
          `訪問という目的に沿った、滞在を延ばす理由。`,
          `出国する意思があることを示す資料（日本での生活基盤など）。`,
          `場合によっては、健康診断書や素行に関する証明書。`,
        ],
      },
      { h2: "延長しても得られないもの" },
      {
        ul: [
          `ニュージーランドの雇用主のもとで働く権利。`,
          `期間の制限のない就学。訪問者として学べるのは${2 * F.stayMaxInTwelveMonths}か月のうち${F.studyMonthsInTwelveMonths}か月までです。`,
          `永住権（Residence）や、永住権につながる道。`,
        ],
      },
      { source: INZ_WAIVER },
      {
        note: `申請先は Immigration New Zealand だけです。第三者が代わりに滞在を延長することはできず、有料のサービスを使っても審査が早まることはありません。`,
      },
    ],
  },

  /* ── passport-validity ── */
  {
    slug: "passport-validity",
    enSlug: "passport-validity",
    added: ADDED,
    nav: "パスポートの残存期間",
    title: "ニュージーランド渡航に必要なパスポートの残存期間",
    description: `パスポートは、入国日ではなくニュージーランドを出国する予定日から${F.passportValidityMonths}か月以上有効である必要があります。パスポートを新しくすると NZeTA は使えなくなります。`,
    related: ["validity", "dual-nationals", "children-and-infants", "length-of-stay"],
    blocks: [
      {
        p: `Immigration New Zealand は、ニュージーランドを出国する予定日から${F.passportValidityMonths}か月以上、パスポートが有効であることを求めています。基準は入国日ではなく出国日である点にご注意ください。到着から4か月後に期限が切れるパスポートでは、3か月滞在する場合に条件を満たさないことがあります。`,
      },
      { h2: "旅程の最終日から逆算します" },
      {
        ul: [
          `ニュージーランドを出国する予定日を確認します。`,
          `その日に${F.passportValidityMonths}か月を加えます。`,
          `その日付の時点でパスポートが有効である必要があります。`,
        ],
      },
      { h2: "パスポートが新しくなれば NZeTA も新しく必要です" },
      {
        p: `NZeTA は、申請に使ったパスポートと電子的にひも付けられています。パスポートを更新すると、本来の有効期間${F.validYears}年が残っていても、許可は新しいパスポートには引き継がれません。渡航前に改めて申請してください。`,
      },
      { h2: "申請に使ったパスポートで渡航してください" },
      {
        p: `複数の国籍をお持ちの場合、チェックインで提示するパスポートは NZeTA とひも付いたものでなければなりません。別のパスポートを提示すると、システム上で許可が見つからず、搭乗できません。`,
      },
      { source: INZ_WAIVER },
      {
        note: `パスポートの損傷にも注意が必要です。水濡れや破れのある身分事項ページは、有効期限に問題がなくても受け付けられないことがあり、NZeTA アプリで IC チップを読み取れない場合もあります。`,
      },
    ],
  },

  /* ── customs-allowances ── */
  {
    slug: "customs-allowances",
    enSlug: "customs-allowances",
    added: ADDED,
    nav: "免税範囲",
    title: "ニュージーランドの免税範囲：物品・酒類・たばこ・現金",
    description: `${F.customsGoodsAllowance}を超える物品、${F.customsCigarettes}本を超える紙巻きたばこ、${F.customsCashThreshold}以上の現金は、到着時に申告が必要です。`,
    related: ["biosecurity", "traveller-declaration", "medicines", "money-and-tipping"],
    blocks: [
      {
        p: `税関とバイオセキュリティ（生物検疫）は別々の検査で、それぞれに独自のルールがあります。バイオセキュリティはニュージーランドの自然に害を及ぼすおそれのある物を対象とし、税関は関税、GST、持ち込み禁止品を対象とします。一方の検査を通過しても、もう一方で止められることがあります。`,
      },
      { h2: "海外で購入した物品" },
      {
        p: `海外で入手した物品や免税店で購入した物品の合計額が${F.customsGoodsAllowance}を超える場合は、贈答品も含めて申告が必要です。同行者の免税範囲を合算して、大きな金額の枠として使うことはできません。`,
      },
      { h2: "酒類とたばこ" },
      {
        ul: [
          `酒類とたばこの免税範囲は、${F.customsAlcoholAgeMin}歳以上の方にのみ適用されます。`,
          `酒類：蒸留酒${F.customsSpiritsBottles}本（1本1.125リットルまで）とワインまたはビール${F.customsWineBeerLitres}リットルを超える場合は申告が必要です。`,
          `たばこ：紙巻きたばこ${F.customsCigarettes}本、またはたばこ製品${F.customsCigarettes}グラムを超える場合は申告が必要です。`,
        ],
      },
      { h2: "現金" },
      {
        p: `${F.customsCashThreshold}以上、またはそれに相当する外貨を持ち込む場合は申告が必要です。紙幣だけでなく、トラベラーズチェック、銀行小切手、郵便為替なども含まれます。申告すること自体は問題ありませんが、申告しないことは問題になります。`,
      },
      { h2: "誤った場合の罰則" },
      {
        p: `虚偽または不正確な申告には、その場で${F.biosecurityInstantFine}の反則金が科されます。バイオセキュリティの対象物品を申告しなかった場合と同じ金額です。`,
      },
      {
        source: {
          label: "New Zealand Customs Service — On your arrival",
          url: "https://www.customs.govt.nz/travel-to-and-from-new-zealand/travel-by-air/on-your-arrival",
        },
      },
      {
        note: `ニュージーランドへ向かう途中で購入した免税品も、物品の免税範囲に含まれます。出国審査後のエリアで購入したものであっても扱いは変わりません。`,
      },
    ],
  },

  /* ── medicines ── */
  {
    slug: "medicines",
    enSlug: "medicines",
    added: ADDED,
    nav: "医薬品の持ち込み",
    title: "処方薬をニュージーランドに持ち込む場合",
    description: `処方薬は${F.medsMonthsPrescription}か月分まで、規制薬物にあたる薬は${F.medsMonthsControlled}か月分までです。いずれも証明書類と申告が必要です。`,
    related: ["customs-allowances", "traveller-declaration", "healthcare-for-visitors", "airport-security-liquids"],
    blocks: [
      {
        p: `ニュージーランドでは、個人で使用する医薬品も輸入として扱われ、薬の種類によってルールが異なります。ここで手続きを誤ると、本来は簡単に終わる入国手続きが、入国審査での長い聞き取りにつながることがあります。`,
      },
      { h2: "2つの上限" },
      {
        ul: [
          `処方薬：${F.medsMonthsPrescription}か月分まで。`,
          `経口避妊薬：${F.medsMonthsContraceptive}か月分まで。`,
          `規制薬物（controlled drugs）にあたる薬：${F.medsMonthsControlled}か月分まで。`,
        ],
      },
      {
        p: `注意が必要なのは規制薬物です。強い鎮痛薬、一部の ADHD 治療薬、一部の睡眠薬は、日本ではごく一般的に処方されるものであっても、これに該当することがあります。`,
      },
      { h2: "携帯する必要があるもの" },
      {
        ul: [
          `処方箋の写し、またはその薬で治療を受けていることを示す医師の書面。`,
          `ラベルの付いた元の容器に入った薬。ピルケースに移し替えないでください。`,
          `規制薬物の場合は、医師の書面に薬の名称と含有量が記載されていることが望まれます。`,
        ],
      },
      { h2: "申告" },
      {
        p: `医薬品は New Zealand Traveller Declaration で申告します。規制薬物は必ず申告が必要です。申告すること自体は問題ありませんが、申告せずに規制薬物を持ち込むことは問題になります。`,
      },
      {
        source: {
          label: "Ministry of Health / Medsafe — Bringing medicines into New Zealand",
          url: "https://www.health.govt.nz/regulation-legislation/medicines-control/bringing-medicines-into-new-zealand",
        },
      },
      {
        source: {
          label: "New Zealand Customs Service — Medicines",
          url: "https://www.customs.govt.nz/travel-to-and-from-new-zealand/medicines",
        },
      },
      {
        note: `滞在期間が持ち込める量を上回る場合は、多めに持ち込むのではなく、ニュージーランドでの治療を手配してください。認められた量を超える分は、個人使用ではなく輸入として扱われます。`,
      },
    ],
  },

  /* ── cruise-passengers ── */
  {
    slug: "cruise-passengers",
    enSlug: "cruise-passengers",
    added: ADDED,
    nav: "クルーズ船での入国",
    title: "クルーズ船の乗客は国籍にかかわらず NZeTA が必要です",
    description:
      "クルーズ船で入国する場合、ビザ免除国の一覧は関係ありません。乳幼児を含め、乗客全員に NZeTA が必要です。",
    related: ["validity", "children-and-infants", "how-to-apply", "traveller-declaration"],
    blocks: [
      {
        p: `このルールは、多くの方が想像するものとは仕組みが異なります。航空機で渡航する場合、NZeTA はビザ免除国・地域のパスポートを持つ方が対象です。一方、クルーズ船の場合は、どの国のパスポートであっても全員が対象となります。日本国旅券をお持ちの方は、結果としてどちらの場合も NZeTA が必要です。`,
      },
      { h2: "扱いが異なる理由" },
      {
        p: `クルーズ船は数日のうちに複数の港に寄港します。乗客一人ひとりを港ごとに審査する代わりに、ニュージーランドは乗客全員に事前の許可取得を求め、船の到着をまとめて処理しています。`,
      },
      { h2: "具体的に意味すること" },
      {
        ul: [
          `乳幼児を含め、乗客一人ひとりに NZeTA が必要です。`,
          `国籍によって免除されることはありません。ここではビザ免除国の一覧は基準になりません。`,
          `NZeTA は乗船前に申請してください。ニュージーランドの最初の寄港地に着いてからでは間に合いません。`,
        ],
      },
      { h2: "クルーズ会社任せにしないでください" },
      {
        p: `クルーズ会社によって、乗客に案内する場合もあればしない場合もありますが、いずれにしても責任は乗客ご自身にあります。クルーズの出発時に乗船を断られると、空港で搭乗を断られる場合よりも影響が大きくなります。船はお客様を待たずに出航するためです。`,
      },
      { source: INZ_NZETA },
      {
        note: `許可の有効期間は${F.validYears}年です。同じパスポートをお使いである限り、1回の申請でその期間中の別のクルーズにも利用できます。`,
      },
    ],
  },

  /* ── if-declined ── */
  {
    slug: "if-declined",
    enSlug: "if-declined",
    added: ADDED,
    nav: "NZeTA が却下された場合",
    title: "NZeTA が却下された場合の対応",
    description:
      "NZeTA が却下されても、渡航できなくなるとは限りません。ただし、同じ内容で申請し直しても結果は変わりません。次に取るべき対応を説明します。",
    related: ["processing-time", "nzeta-or-visitor-visa", "status-check", "common-mistakes"],
    blocks: [
      {
        p: `NZeTA の申請の多くは自動的に承認されます。承認されなかった申請は、担当者による審査に回される（時間が長くかかるだけです）か、却下されるかのいずれかです。この2つは別のもので、取るべき対応も異なります。`,
      },
      { h2: "まず、どちらに当たるかを確認してください" },
      {
        ul: [
          `審査中：結果が出るまでの目安は通常${DECISION}ですが、それ以上かかることもあります。申請し直さずにお待ちください。`,
          `却下：申請が審査され、認められなかった状態です。同じ内容で NZeTA を申請し直しても、結果は同じになります。`,
        ],
      },
      { h2: "NZeTA が却下される理由" },
      {
        ul: [
          `お持ちのパスポートがビザ免除の対象ではない。`,
          `入力した情報がパスポートと一致しない。`,
          `犯罪歴や出入国の履歴に関する回答について、詳しい審査が必要になる。`,
          `訪問者として滞在できる期間をすでに使い切っている。`,
        ],
      },
      { h2: "代わりに取れる対応" },
      {
        p: `入力ミスが原因であれば、内容を修正して申請し直すことは正当な対応です。NZeTA の対象とならない場合は、担当者が審査する、より詳しい申請である訪問者ビザを申請することになります。結果が変わることを期待して NZeTA の申請を繰り返すことはお控えください。そうした申請の繰り返し自体が記録に残ります。`,
      },
      { h2: "第三者に「解決」を依頼しないでください" },
      {
        p: `審査結果に影響を与えられる代行業者は存在せず、代わりに不服を申し立てることもできません。申請先は Immigration New Zealand だけで、アプリでは${F.feeApp}、ウェブサイトでは${F.feeWeb}です。`,
      },
      { source: INZ_NZETA },
      {
        note: `NZeTA が承認されていても、入国が保証されるわけではありません。入国の可否は到着時に入国管理当局が判断します。入国審査で入国を拒否されることと、NZeTA が却下されることは別のものです。`,
      },
    ],
  },

  /* ── dual-nationals ── */
  {
    slug: "dual-nationals",
    enSlug: "dual-nationals",
    added: ADDED,
    nav: "複数国籍の方",
    title: "複数の国籍をお持ちの方は、どのパスポートで NZeTA を申請するか",
    description:
      "NZeTA は1冊のパスポートにひも付けられ、そのパスポートで渡航する必要があります。別の国籍を持っていること自体は問題ありませんが、チェックインで別のパスポートを提示すると問題になります。",
    related: ["passport-validity", "validity", "common-mistakes", "how-to-apply"],
    blocks: [
      {
        p: `ルールは簡単です。NZeTA は申請に使ったパスポートと電子的にひも付けられ、そのパスポートで渡航する必要があります。そのほかの点は、すべてここから導かれます。`,
      },
      { h2: "どのパスポートを選ぶか" },
      {
        ul: [
          `ビザ免除国・地域のパスポートである必要があります。そうでなければ、そのパスポートでは NZeTA を申請できません。日本国旅券はこの条件を満たしています。`,
          `対象となるパスポートが1冊だけであれば、そのパスポートを使います。`,
          `どちらも対象となる場合は、実際に携帯してチェックインで提示するパスポートを使います。`,
        ],
      },
      { h2: "問題が起きる場面" },
      {
        p: `航空会社は、お客様が手にしているパスポートを登録情報と照合します。NZeTA が別のパスポートにひも付いていると、システム上で許可が見つかりません。チェックインの担当者はその結果に従って対応します。`,
      },
      { h2: "いずれかのパスポートを更新した場合" },
      {
        p: `パスポートが新しくなれば、本来の有効期間${F.validYears}年が残っていても、NZeTA は新たに必要です。これは NZeTA とひも付いているパスポートについて当てはまります。`,
      },
      { h2: "ニュージーランド国籍をお持ちの場合" },
      {
        p: `国籍の一つがニュージーランドであれば、ニュージーランドのパスポートで渡航し、NZeTA はまったく必要ありません。別のパスポートで申請しても、この扱いは変わりません。`,
      },
      { source: INZ_NZETA },
    ],
  },

  /* ── children-and-infants ── */
  {
    slug: "children-and-infants",
    enSlug: "children-and-infants",
    added: ADDED,
    nav: "子ども・乳幼児",
    title: "子どもや乳幼児にも NZeTA は必要か",
    description:
      "必要です。座席を使わず保護者のひざの上で搭乗する乳幼児も含め、渡航する一人ひとりに本人名義の NZeTA が必要です。",
    related: ["cost", "required-documents", "passport-validity", "cruise-passengers"],
    blocks: [
      {
        p: `必要です。乳幼児を含め、渡航する一人ひとりに NZeTA が必要です。家族単位の申請はなく、子どもを保護者の許可に加えることもできません。一人ひとりが自分のパスポートを持つため、NZeTA も一人ずつ必要になります。`,
      },
      { h2: "次の場合も対象です" },
      {
        ul: [
          `座席を使わず、保護者のひざの上で搭乗する乳幼児。`,
          `保護者の予約に含まれているものの、自分のパスポートを持っている子ども。`,
          `年齢を問わず、クルーズ船の乗客。`,
        ],
      },
      { h2: "子どもの分を申請する場合" },
      {
        ul: [
          `保護者ではなく、子ども本人のパスポート情報を使ってください。`,
          `写真の要件は子どもにも適用されます。乳幼児の場合は特にご注意ください。`,
          `申請料は1件ごとにアプリで${F.feeApp}、ウェブサイトで${F.feeWeb}で、対象となる場合はこれに加えて${F.ivl}の税（IVL）がかかります。`,
        ],
      },
      { h2: "家族全員分で計算してください" },
      {
        p: `4人家族であれば4件の申請が必要で、税も4人分かかります。すべてをアプリで申請すれば、1人あたり${F.feeApp}と${F.feeWeb}の差額を節約でき、人数分を合わせると無視できない金額になります。`,
      },
      { h2: "子どものパスポートは有効期間が短いことがあります" },
      {
        p: `子どものパスポートは、大人のものより短い有効期間で発行される場合があります。NZeTA の有効期間は${F.validYears}年ですが、その前に子どものパスポートの期限が切れると、NZeTA も使えなくなります。前年に取得した許可で今年の渡航もまかなえると判断する前に、パスポートの有効期限をご確認ください。`,
      },
      { source: INZ_WAIVER },
    ],
  },

  /* ── australian-citizens-and-residents ── */
  {
    slug: "australian-citizens-and-residents",
    enSlug: "australian-citizens-and-residents",
    added: ADDED,
    nav: "オーストラリア在住の方",
    title: "オーストラリア市民は NZeTA 不要、永住者は必要です",
    description:
      "オーストラリア市民は、ニュージーランドへの渡航にビザも NZeTA も必要ありません。オーストラリアの永住権のみをお持ちの方は、出発前に NZeTA が必要です。",
    related: ["dual-nationals", "what-is-nzeta", "how-to-apply", "travel-authorisations-compared"],
    blocks: [
      {
        p: `このページは、オーストラリアにお住まいの方や、日本国籍に加えてオーストラリア国籍もお持ちの方に関係する内容です。ニュージーランドはオーストラリアの市民権と永住権（Permanent Residence）を異なるものとして扱っています。予約の前に確認しておいてください。`,
      },
      { h2: "オーストラリア市民の場合" },
      {
        p: `ビザも NZeTA も必要ありません。Immigration New Zealand は、オーストラリア市民をどちらも必要としない旅行者として案内しています。ただし、渡航にはオーストラリアのパスポートを使い、ほかの旅行者と同じく入国申告を行います。日本のパスポートもお持ちの場合は、どちらのパスポートで渡航するかによって扱いが変わります。複数国籍の方向けのページをご覧ください。`,
      },
      { h2: "オーストラリアの永住者の場合" },
      {
        p: `NZeTA が必要です。オーストラリアの永住権には市民権と同じ入国の権利は伴わず、航空会社は搭乗前に許可の有無を確認します。日本国旅券で、ほかの旅行者と同じように申請してください。空港ではなく、出発前に申請する必要があります。`,
      },
      {
        note: `オーストラリアのビザを持っていることと、オーストラリアの永住者であることは同じではありません。どちらに当たるか分からない場合は、前提として計画を立てる前に、Department of Home Affairs の許可通知書（grant letter）をご確認ください。`,
      },
      { h2: "その後オーストラリアへ向かう場合" },
      {
        p: `ニュージーランドを経由してオーストラリアとの間を移動する場合、オーストラリアへの入国にはオーストラリア政府が発給する有効なビザが必要です。ニュージーランドはこれを発給せず、NZeTA がその代わりになることもありません。`,
      },
      {
        source: {
          label: "Immigration New Zealand — New Zealand Electronic Travel Authority (NZeTA)",
          url: "https://www.immigration.govt.nz/new-zealand-visas/visas/visa/nzeta",
        },
      },
    ],
  },

  /* ── medical-treatment ── */
  {
    slug: "medical-treatment",
    enSlug: "medical-treatment",
    added: ADDED,
    nav: "治療目的の渡航",
    title: "治療を目的とした渡航には NZeTA では足りません",
    description:
      "治療が渡航の目的である場合、Immigration New Zealand は Medical Treatment Visitor Visa を求めています。NZeTA ではこの目的の渡航はできません。",
    related: ["healthcare-for-visitors", "nzeta-or-visitor-visa", "extending-your-stay", "medicines"],
    blocks: [
      {
        p: `NZeTA が対象とするのは、観光、家族や知人の訪問、商談などの通常の訪問です。治療を受けることを目的として渡航する場合は、別のルールが適用されます。`,
      },
      { h2: "代わりに必要なもの" },
      {
        p: `Immigration New Zealand は、治療を目的として渡航する方に Medical Treatment Visitor Visa を案内しています。これは独自の要件があるビザの申請であり、NZeTA で代用できるものではありません。`,
      },
      { h2: "滞在中に病気になった場合" },
      {
        p: `これは別の状況です。滞在中に起きたことへの治療は、治療を目的とした渡航とは異なります。そのために認められた滞在期間を超えて滞在する必要がある場合は、延長の問題となります。現在の滞在期限が切れる前に手続きをしてください。`,
      },
      {
        note: `ニュージーランドの公的医療制度は、ほとんどの訪問者を対象としていません。渡航の目的にかかわらず、出発前に治療費を補償する旅行保険に加入しておいてください。`,
      },
      {
        source: {
          label: "Immigration New Zealand — New Zealand Electronic Travel Authority (NZeTA)",
          url: "https://www.immigration.govt.nz/new-zealand-visas/visas/visa/nzeta",
        },
      },
    ],
  },

  /* ── nzeta-or-visitor-visa ── */
  {
    slug: "nzeta-or-visitor-visa",
    enSlug: "nzeta-or-visitor-visa",
    added: ADDED,
    nav: "NZeTA かビザか",
    title: "NZeTA と訪問者ビザ、実際に必要なのはどちらか",
    description: `NZeTA が対象とするのは、ビザ免除国のパスポートでの短期訪問です。長期滞在、就労、${F.studyMonthsInTwelveMonths}か月を超える就学、治療目的の渡航にはビザが必要です。`,
    related: ["what-is-nzeta", "length-of-stay", "work-and-study", "medical-treatment"],
    blocks: [
      {
        p: `ほとんどの方が確認すべきことは2つだけです。自分のパスポートがビザ免除の対象か、そして渡航の内容が訪問者としての滞在の範囲に収まるか、です。どちらにも当てはまれば、NZeTA が適切な手続きです。日本国旅券は Immigration New Zealand のビザ免除国・地域の一覧に条件なしで掲載されているため、日本国旅券をお持ちの方が確認すべきなのは2つ目の点です。`,
      },
      { h2: "NZeTA で足りる場合" },
      {
        ul: [
          `ビザ免除国・地域のパスポートをお持ちである（日本国旅券は該当します）。`,
          `1回の滞在が${F.stayMonths}か月以内である（${F.stayUkMonths}か月は英国旅券をお持ちの方のみ）。`,
          `就労せず、就学する場合も${F.studyMonthsInTwelveMonths}か月以内である。`,
        ],
      },
      { h2: "代わりに訪問者ビザが必要な場合" },
      {
        ul: [
          `お持ちのパスポートがビザ免除国の一覧に掲載されていない。`,
          `ビザ免除で認められる期間を超えて滞在したい。`,
          `過去12か月の間にすでに${F.stayMaxInTwelveMonths}か月滞在している。`,
          `治療を目的として渡航する。`,
          `オークランド以外の空港で乗り継ぐ。`,
        ],
      },
      { h2: "費用の差は大きくなります" },
      {
        p: `NZeTA は公式アプリで${F.feeApp}、これに${F.ivl}の税が加わり、合計${F.totalApp}です。訪問者ビザは費用が大幅に高く、審査にも時間がかかります。支払いの前に、ご自身に当てはまる手続きを確認しておく理由の一つです。`,
      },
      {
        note: `Immigration New Zealand は、お持ちのパスポートと渡航内容に応じてこの点を判定できる確認ツールを提供しています。このページを含め、要約から判断するのではなく、公式のツールをご利用ください。`,
      },
      { source: INZ_WAIVER_LIST },
      {
        source: {
          label: "Immigration New Zealand — Check if you need a visa or an NZeTA",
          url: "https://www.immigration.govt.nz/new-zealand-visas/visas/visa/nzeta",
        },
      },
    ],
  },

  /* ── common-mistakes（英語 pages-guides.ts・確認日 15 November 2026） ── */
  {
    slug: "common-mistakes",
    enSlug: "common-mistakes",
    added: ADDED,
    checked: CHECKED,
    nav: "よくある間違い",
    title: "NZeTA でよくある間違いと、その防ぎ方",
    description:
      "別のパスポートでの申請、パスポートと一致しない入力、申請の遅れ、NZTD の未提出など、搭乗できなくなるおそれのある間違いを公式の案内に基づいてまとめています。",
    related: ["how-to-apply", "dual-nationals", "traveller-declaration", "nzeta-app"],
    blocks: [
      {
        p: `以下の各項目は、Immigration New Zealand とニュージーランド税関（New Zealand Customs）が公表している内容に基づいています。多くは、申請前に知っておけば容易に防げるものです。`,
      },
      { h2: "1. 渡航に使うものとは別のパスポートで申請する" },
      {
        p: `Immigration New Zealand によると、NZeTA はパスポートで申請する必要があり、そのパスポートは渡航に使うものと同じでなければなりません。複数のパスポートをお持ちの場合は、チェックインで提示するパスポートで申請してください。`,
      },
      { h2: "2. パスポートと一致しない情報を入力する" },
      {
        p: `NZeTA に登録した情報は、ニュージーランドへの渡航に使うパスポートの情報と常に一致している必要があります。送信する前に、氏名、パスポート番号、日付をパスポートの実物と照らし合わせてください。`,
      },
      { h2: "3. 出発の直前に申請する" },
      {
        p: `Immigration New Zealand は、${DECISION}の余裕を見ておくよう求めています。同局によると審査には最長3日かかることがあり、詳しい確認が必要な場合はさらに長くなります。NZeTA は出発まで十分な余裕をもって申請してください。`,
      },
      { h2: "4. 1件の申請で家族全員が対象になると考える" },
      {
        p: `ウェブサイトでは、渡航する一人ひとりについて個別の申請が必要です。公式アプリでは、最大10人分の NZeTA をまとめて申請できます。`,
      },
      { h2: "5. 確認メールを持たずにチェックインする" },
      {
        p: `Immigration New Zealand によると、チェックインの際には NZeTA の確認メールを提示できるようにしておく必要があります。空港で開けるように保存しておいてください。`,
      },
      { h2: "6. 公式以外の窓口を利用する" },
      {
        p: `Immigration New Zealand は、NZeTA を公式ウェブサイトまたは公式アプリで申請するよう勧めています。両方のアドレスは、当サイトの公式サイトとアプリに関するページに掲載しています。`,
      },
      { h2: "7. New Zealand Traveller Declaration を忘れる" },
      {
        p: `NZeTA と New Zealand Traveller Declaration（NZTD）は別の手続きです。New Zealand Customs によると、ニュージーランドに入国するすべての方が NZTD を提出する必要があります。`,
      },
      { h2: "8. 乗り継ぎ（トランジット）と途中降機を混同する" },
      {
        ul: [
          `ニュージーランドでの乗り継ぎは、オークランド国際空港でのみ可能です。`,
          `空港の乗り継ぎエリアにとどまる必要があります。`,
          `乗り継ぎで滞在できるのは最長24時間です。24時間を超えて滞在する必要がある場合は、乗り継ぎ客には当たりません。`,
        ],
      },
      { h2: "9. 12か月の上限を見落とす" },
      {
        p: `Immigration New Zealand によると、ニュージーランドに滞在できるのは12か月のうち合計${F.stayMaxInTwelveMonths}か月までです。次の渡航を計画する前に、過去の滞在期間を合計してください。また、1か月あたり${F.fundsPerMonth}以上、宿泊費を支払い済みの場合は1か月あたり${F.fundsPerMonthPrepaid}以上の資金が必要です。`,
      },
      {
        note: `これらの項目がご自身の渡航に関係するかどうか分からない場合は、出発前に Immigration New Zealand の NZeTA のページをご確認ください。`,
      },
      { source: INZ_NZETA },
      {
        source: {
          label: "New Zealand Customs Service — Travel by air",
          url: "https://www.customs.govt.nz/travel-to-and-from-new-zealand/travel-by-air",
        },
      },
    ],
  },

  /* ── nzeta-app ── */
  {
    slug: "nzeta-app",
    enSlug: "nzeta-app",
    added: ADDED,
    checked: CHECKED,
    nav: "NZeTA アプリ",
    title: "公式 NZeTA アプリ：できることと提供元",
    description:
      "無料の NZeTA アプリは、ニュージーランドのビジネス・イノベーション・雇用省（MBIE）が提供しています。iOS と Android に対応し、1回の支払いで最大10人分を申請でき、ウェブサイトより安く申請できます。",
    related: ["how-to-apply", "official-website", "children-and-infants", "common-mistakes"],
    blocks: [
      {
        p: `Immigration New Zealand は、NZeTA の申請方法としてウェブサイトとモバイルアプリの2つを用意しています。アプリの提供元はニュージーランドのビジネス・イノベーション・雇用省（Ministry of Business, Innovation and Employment、MBIE）で、同省はこのアプリを無料のニュージーランド政府公式アプリと説明しています。`,
      },
      { h2: "入手先" },
      {
        ul: [
          `Apple App Store（iOS）：NZeTA の名称で掲載、開発元は Ministry of Business, Innovation and Employment です。`,
          `Google Play（Android）：開発元は Ministry Of Business, Innovation & Employment、パッケージ名は nz.govt.mbie.eta です。`,
          `両ストアへのリンクは、Immigration New Zealand の NZeTA のページに掲載されています。`,
        ],
      },
      {
        p: `ダウンロードは無料です。申請と、International Visitor Conservation and Tourism Levy（IVL）を含む料金の支払いは、アプリ内で行います。`,
      },
      { h2: "アプリでできること" },
      {
        ul: [
          `パスポートを読み取り、記載事項を取り込みます。`,
          `支払い用のクレジットカードまたはデビットカードを読み取ります。`,
          `家族やグループの NZeTA を、1回の支払いで最大10件まで申請・支払いできます。`,
          `MBIE はアプリを NZeTA を取得する最も早い方法としており、申請にかかる時間は5分未満としています。`,
        ],
      },
      { h2: "ウェブサイトではなくアプリを使う理由" },
      {
        p: `Immigration New Zealand によると、アプリはウェブサイトより安く、最大10人分をまとめて申請できます。ウェブサイトでは一人ひとりについて個別の申請が必要です。Immigration New Zealand は料金を「${F.feeApp}から」と案内しています。`,
      },
      { h2: "MBIE が公表している更新内容" },
      {
        ul: [
          `バージョン1.6.0（2025年10月26日）：2025年11月3日から、有効なオーストラリアのビザを持つ中国および太平洋諸島フォーラム（Pacific Islands Forum）加盟国の旅行者が、オーストラリアからニュージーランドへの渡航について NZeTA を申請できるようになりました。`,
          `バージョン1.7.8：パスポート情報を読み取る画面が改善され、Immigration New Zealand がデータ、特に生体情報をどのように収集・保存するかについての説明が追加されました。`,
        ],
      },
      {
        note: `申請の審査状況は、Immigration New Zealand のページ（nzeta.immigration.govt.nz/check-status）で確認できます。`,
      },
      { source: INZ_NZETA },
      { source: APP_STORE },
      {
        source: {
          label: "Google Play — NZeTA (Ministry Of Business, Innovation & Employment)",
          url: "https://play.google.com/store/apps/details?id=nz.govt.mbie.eta",
        },
      },
    ],
  },

  /* ── official-website ── */
  {
    slug: "official-website",
    enSlug: "official-website",
    added: ADDED,
    checked: CHECKED,
    nav: "公式サイト",
    title: "NZeTA の公式サイトと公式アプリの見分け方",
    description:
      "NZeTA の公式な申請方法は、Immigration New Zealand のウェブサイトと同局のアプリの2つです。確認すべきアドレスと、公式のページをまとめています。",
    related: ["how-to-apply", "nzeta-app", "status-check", "traveller-declaration"],
    blocks: [
      {
        p: `Immigration New Zealand は、NZeTA を公式ウェブサイトまたは公式アプリで申請するよう勧めています。このページでは各窓口のアドレスを掲載していますので、パスポートやカードの情報を入力する前に、どのサイトを開いているかをご確認ください。`,
      },
      { h2: "公式の窓口" },
      {
        ul: [
          `情報ページ：immigration.govt.nz。NZeTA のページから申請フォームとアプリにリンクしています。`,
          `申請フォーム：nzeta.immigration.govt.nz`,
          `審査状況の確認：nzeta.immigration.govt.nz/check-status`,
          `アプリ：App Store では開発元 Ministry of Business, Innovation and Employment の「NZeTA」、Google Play ではパッケージ名 nz.govt.mbie.eta です。`,
        ],
      },
      { h2: "公式の料金" },
      {
        p: `Immigration New Zealand は料金を「${F.feeApp}から」と案内しており、アプリのほうがウェブサイトより安いとしています。申請料と税の内訳は、当サイトの費用のページで説明しています。`,
      },
      { h2: "渡航に関するその他の公式サイト" },
      {
        ul: [
          `New Zealand Traveller Declaration（NZTD）：travellerdeclaration.govt.nz`,
          `New Zealand Customs Service：customs.govt.nz`,
        ],
      },
      {
        p: `New Zealand Customs によると、ニュージーランドに入国するすべての方が申告を行う必要があり、申告は無料です。`,
      },
      {
        note: `当サイトは独立した情報サイトです。申請の受付や代金の受領は行っていません。NZeTA の申請は、上記の公式ウェブサイトと公式アプリでのみ行われます。`,
      },
      { source: INZ_NZETA },
      { source: APP_STORE },
      {
        source: {
          label: "New Zealand Customs Service — eGate",
          url: "https://www.customs.govt.nz/travel-to-and-from-new-zealand/travel-by-air/egate",
        },
      },
    ],
  },

  /* ── news ── */
  {
    slug: "news",
    enSlug: "news",
    added: ADDED,
    checked: CHECKED,
    nav: "お知らせ",
    title: "NZeTA と国境手続きのお知らせ：公式情報に基づく変更の一覧",
    description:
      "ニュージーランドを訪れる方に関係する NZeTA、eGate、空港交通の変更を、日付と公式の出典とともにまとめています。",
    related: ["egate-new-zealand", "what-is-nzeta", "public-transport", "nzeta-app"],
    blocks: [
      {
        p: `ニュージーランド政府や交通事業者の公式ページで確認できた変更を、新しいものから順に掲載しています。すべての変更を網羅したものではなく、公式ページで確認できたものだけを掲載しています。`,
      },
      { h2: "2026年11月23日 — クライストチャーチの Metro でメトロカードと現金が使えなくなります" },
      {
        p: `クライストチャーチの Metro のバスでは、現在もメトロカードと現金を利用できます。クライストチャーチ空港によると、これらは2026年11月23日に廃止されます。同日以降、Metro の運賃をメトロカードや現金で支払うことはできません。Metro の支払いと乗車券には、現在 Motu Move が使われています。`,
      },
      {
        source: {
          label: "Christchurch Airport — Public transport",
          url: "https://www.christchurchairport.co.nz/travellers/parking-and-transport/public-transport/",
        },
      },
      { h2: "2027年9月まで — eGate の入れ替え" },
      {
        p: `New Zealand Customs は2027年9月までに全国の eGate を入れ替えており、そのため待ち時間が通常より長くなる可能性があるとしています。同税関は、この期間に出国する方に対し、出国手続きと税関の手続きに十分な時間の余裕を見ておくよう強く求めています。`,
      },
      {
        source: {
          label: "New Zealand Customs Service — eGate",
          url: "https://www.customs.govt.nz/travel-to-and-from-new-zealand/travel-by-air/egate",
        },
      },
      { h2: "2025年11月3日 — オーストラリアから渡航する中国・太平洋諸島フォーラム加盟国の国民の NZeTA" },
      {
        p: `有効なオーストラリアのビザを持ち、オーストラリアからニュージーランドへ渡航する中国または太平洋諸島フォーラム（Pacific Islands Forum）加盟国の国民は、NZeTA を申請できます。MBIE が公表した NZeTA アプリのバージョン1.6.0の更新内容では、2025年11月3日以降の渡航が対象とされています。対象となるオーストラリアのビザは Immigration New Zealand が定めていますので、申請前に同局の NZeTA のページをご確認ください。日本国旅券をお持ちの方の手続きは、この変更による影響を受けません。`,
      },
      { source: INZ_NZETA },
      { source: { label: "Apple App Store — NZeTA (version history)", url: "https://apps.apple.com/nz/app/nzeta/id1470900142" } },
      { h2: "2025年10月13日 — eGate の対象に11の国・地域を追加" },
      {
        p: `税関は、アルゼンチン、ブラジル、チリ、メキシコ、香港、マレーシア、台湾、タイ、フィリピン、セーシェル、サンマリノのパスポートをお持ちの方に eGate の利用を開放しました。`,
      },
      {
        source: {
          label: "New Zealand Customs Service — Eleven more countries and territories now eligible to use eGates",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/eleven-more-countries-and-territories-now-eligible-to-use-egates",
        },
      },
      { h2: "2025年5月 — eGate の対象に11の国・地域を追加" },
      {
        p: `税関は、アンドラ、アイスランド、リヒテンシュタイン、モナコ、ノルウェー、バチカン、マカオ、オマーン、クウェート、バーレーン、アラブ首長国連邦を eGate の対象に加えました。`,
      },
      {
        source: {
          label: "New Zealand Customs Service — Customs opens eGates to 11 more countries and territories",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/customs-opens-egates-to-11-more-countries-and-territories",
        },
      },
      { h2: "2024年9月23日 — EU 加盟27か国すべてに eGate を開放" },
      {
        p: `2024年9月23日から、欧州連合（EU）加盟27か国すべての IC 旅券（ePassport）をお持ちの方が、入国時と出国時にニュージーランドの eGate を利用できるようになりました。なお、日本の IC 旅券は現在の eGate の対象一覧に含まれています。`,
      },
      {
        source: {
          label: "New Zealand Customs Service — Customs opens eGates for all European Union member states",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/customs-opens-egates-for-all-european-union-member-states",
        },
      },
      { h2: `2024年5月27日 — eGate の利用年齢を12歳から${F.egateMinAge}歳に引き下げ` },
      {
        p: `税関は eGate を利用できる年齢を12歳から${F.egateMinAge}歳に引き下げ、対象国を6か国追加しました。`,
      },
      {
        source: {
          label: "New Zealand Customs Service — Customs opens eGates for 10-year-olds and six more countries",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/customs-opens-egates-for-10-year-olds-and-six-more-countries",
        },
      },
    ],
  },
];
