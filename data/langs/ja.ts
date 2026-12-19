import { FACTS as F, type LangContent } from "./_schema";
import { JA_PRACTICAL } from "./ja-practical";

/* F.decisionTypical（"72 hours"）の日本語表記。F 側を変えたらここも変える */
const DECISION = "72時間"; // = F.decisionTypical

/*
 * 日本語（/ja/）。読者＝日本国旅券の保持者。
 *
 * 日本はビザ免除国・地域の公式リストに条件なしで掲載されている（nzeta-eligibility.md）
 * → NZeTA で足り、ビザは不要。日本の旅券は eGate の対象。
 * 滞在は1回の入国につき3か月まで（6か月は英国旅券のみ）、12か月で合計6か月まで。
 * 金額・期間は必ず F（data/facts.ts）から入れる。本文に直接書かない。
 * スラッグは英語（slug map のとおり）。
 */
const WAIVER_SOURCE = {
  source: {
    label: "Immigration New Zealand — Visa waiver countries and territories",
    url: "https://www.immigration.govt.nz/visit/what-you-need-to-visit-new-zealand/visa-waiver-countries-and-territories/",
  },
};

export const ja: LangContent = {
  code: "ja",
  htmlLang: "ja",
  label: "日本語",
  audience: "日本国旅券をお持ちの方",
  siteName: "NZeTAガイド",
  tagline: "ニュージーランドの電子渡航認証（NZeTA）を順を追って解説します",
  homeTitle: `日本人のためのNZeTAガイド：合計${F.totalApp}・有効期間${F.validYears}年`,
  homeDescription: `NZeTAの日本語ガイドです。申請料${F.feeApp}に観光税（IVL）${F.ivl}が加わり、合計${F.totalApp}です。有効期間は${F.validYears}年、1回の入国につき最長${F.stayMonths}か月滞在できます。`,
  homeLead: `日本国旅券をお持ちの方は、ニュージーランドへの渡航にビザは不要ですが、NZeTAが必要です。日本はニュージーランド政府のビザ免除国・地域のリストに、条件なしで掲載されています。公式アプリでの申請料は${F.feeApp}で、これに${F.ivl}の観光税（IVL）が加わり、合計${F.totalApp}となります。審査結果は通常${DECISION}以内に届きます。`,
  officialLinkLabel: "ニュージーランド政府の公式サイトで申請する",
  sticky: {
    title: `NZeTAの申請 — 観光税込みで${F.totalApp}`,
    sub: "Immigration New Zealand の公式アプリ・公式サイト ・ 当サイトは独立した解説サイトです",
    button: "公式サイトへ",
  },
  disclaimer:
    "当サイトは独立して運営している解説サイトです。ニュージーランド政府とは関係がなく、申請の受付や代行、手数料の徴収は行っていません。",
  ui: {
    updated: "更新日",
    pages: "すべてのトピック",
    backToTop: "ページの先頭へ",
    languages: "言語",
    years: "年間有効",
    monthsPerEntry: "か月（1回の入国につき）",
    decision: "審査の目安",
    faq: "よくある質問",
  },
  pages: [
    {
      slug: "what-is-nzeta",
      enSlug: "what-is-nzeta",
      nav: "NZeTAとは",
      title: "NZeTAとは何か — ビザではなく渡航認証です",
      description:
        "NZeTAはビザ免除国の旅券をお持ちの方が事前に取得する渡航認証です。対象となる方、認証の範囲、そしてNZeTAではないものを整理しました。",
      blocks: [
        {
          p: `NZeTA（New Zealand Electronic Travel Authority、ニュージーランド電子渡航認証）は、出発前に取得しておく必要がある認証です。ビザ免除国・地域の旅券をお持ちの方、クルーズ船の乗客、オークランド経由で乗り継ぐ方が対象で、日本国旅券もビザ免除の対象に含まれます。日本は公式リストに条件なしで掲載されています。`,
        },
        { h2: "ビザではありません" },
        {
          p: `最も重要な点です。NZeTAは、航空機に搭乗し、ニュージーランドの入国審査を受けることを認めるものです。入国そのものを許可するかどうかは、到着時に国境管理当局が判断します。NZeTAが入国を保証するものではありません。`,
        },
        {
          ul: [
            `旅券と電子的にひも付けられるため、印刷して持参するものはありません。`,
            `有効期間は${F.validYears}年で、その間は何度でも入国できます。`,
            `1回の入国につき、最長${F.stayMonths}か月滞在できます。`,
          ],
        },
        {
          note: `「6か月滞在できる」という説明を見かけることがありますが、これは英国旅券の方に限った扱いです。日本国旅券の場合は${F.stayMonths}か月です。`,
        },
        WAIVER_SOURCE,
        {
          source: {
            label: "Immigration New Zealand — NZeTA",
            url: "https://www.immigration.govt.nz/new-zealand-visas/visas/visa/nzeta",
          },
        },
      ],
    },
    {
      slug: "cost",
      enSlug: "cost",
      nav: "費用",
      title: `NZeTAの費用 — 合計${F.totalApp}、内訳は2つです`,
      description: `申請料は公式アプリで${F.feeApp}、公式サイト（ブラウザ）で${F.feeWeb}です。これとは別に観光税（IVL）${F.ivl}がかかります。`,
      blocks: [
        {
          p: `NZeTAの費用は、情報源によって金額が異なって紹介されがちです。費用が2つの項目に分かれており、さらに申請方法によって一方の金額が変わるためです。`,
        },
        { h2: "費用の内訳" },
        {
          ul: [
            `申請料：公式アプリで${F.feeApp}、公式サイトで${F.feeWeb}。`,
            `観光税（International Visitor Conservation and Tourism Levy、IVL）：${F.ivl}。`,
            `合計：公式アプリで${F.totalApp}、公式サイトで${F.totalWeb}。`,
          ],
        },
        { h2: "代行サイトの料金が高い理由" },
        {
          p: `民間の代行業者は、同じ申請フォームを代わりに入力し、そのうえで手数料を上乗せしています。審査を行うのも、審査を早めることもできません。どちらの経路で申請しても、判断を下すのは同じ政府機関です。`,
        },
        {
          note: `公式アプリのほうが公式サイトより安いのは、代行業者の割引ではなく、政府が定めた正規の価格差です。`,
        },
        {
          source: {
            label: "Immigration New Zealand — NZeTA",
            url: "https://www.immigration.govt.nz/new-zealand-visas/visas/visa/nzeta",
          },
        },
      ],
    },
    {
      slug: "length-of-stay",
      enSlug: "length-of-stay",
      nav: "滞在期間",
      title: `NZeTAで滞在できる期間 — 1回の入国につき${F.stayMonths}か月`,
      description: `日本国旅券の場合、1回の入国につき最長${F.stayMonths}か月です。さらに、12か月の間に合計${F.stayMaxInTwelveMonths}か月までという上限があります。`,
      blocks: [
        {
          p: `1回の入国につき、最長${F.stayMonths}か月滞在できます。ただし、その背後にはもう一つ、見落とされやすい上限があります。`,
        },
        { h2: `12か月の間に合計${F.stayMaxInTwelveMonths}か月まで` },
        {
          p: `ニュージーランドでは、出国予定日からさかのぼって12か月間を計算します。その期間内にニュージーランドに滞在した日数の合計が、${F.stayMaxInTwelveMonths}か月を超えてはなりません。出入国を繰り返しても、この上限はなくなりません。`,
        },
        { h2: "入国時に確認されるその他の事項" },
        {
          ul: [
            `出国時点で${F.passportValidityMonths}か月以上の残存有効期間がある旅券。`,
            `次の目的地への航空券など、出国を示す書類。`,
            `滞在費用：1か月あたり約${F.fundsPerMonth}、宿泊費を支払い済みの場合は1か月あたり${F.fundsPerMonthPrepaid}。`,
          ],
        },
        {
          note: `旅券の残存有効期間は、入国日ではなく出国予定日から数えます。`,
        },
        {
          source: {
            label: "Immigration New Zealand — NZeTA",
            url: "https://www.immigration.govt.nz/new-zealand-visas/visas/visa/nzeta",
          },
        },
      ],
    },
    {
      slug: "work-and-study",
      enSlug: "work-and-study",
      nav: "就労と就学",
      title: `NZeTAで働けるか — 就労は不可、就学は${F.studyMonthsInTwelveMonths}か月まで`,
      description: `訪問者としての滞在では、${F.studyMonthsInTwelveMonths}か月までの短期課程であれば受講できます。就労は認められておらず、「就労」の範囲は一般に考えられているよりも広く解釈されます。`,
      blocks: [
        {
          p: `NZeTAで入国した方は、訪問者（ビジター）として扱われます。現地で何ができるかは訪問者としての滞在条件によって決まり、その範囲は限られています。`,
        },
        { h2: "就労は認められていません" },
        {
          p: `期間が短い場合や、無報酬に見える場合、ニュージーランド国外の雇用主から報酬が支払われる場合でも同様です。収入を得ることが渡航目的の一部である場合は、就労ビザが必要です。`,
        },
        { h2: `就学は${F.studyMonthsInTwelveMonths}か月まで` },
        {
          p: `短期の語学研修や講座は受講できます。上限は、12か月のうち合計${F.studyMonthsInTwelveMonths}か月の就学です。それより長い課程には学生ビザが必要で、すでに入学手続きを済ませていても例外にはなりません。`,
        },
        {
          ul: [
            `会議や学会への参加は通常問題ありませんが、報酬を受けて講演する場合は事情が異なります。`,
            `ボランティア活動も、有給の職を代替する性質のものであれば就労とみなされることがあります。`,
            `国外の雇用主のためのリモートワークであっても、必ずしも問題がないとは限りません。`,
          ],
        },
        {
          note: `判断に迷う場合は、出発前に Immigration New Zealand にお問い合わせください。到着後に入国を拒否されるほうが、はるかに大きな負担になります。`,
        },
        {
          source: {
            label: "Immigration New Zealand — Visitor Visa",
            url: "https://www.immigration.govt.nz/new-zealand-visas/visas/visa/visitor-visa",
          },
        },
      ],
    },
    {
      slug: "how-to-apply",
      enSlug: "how-to-apply",
      nav: "申請方法",
      title: "NZeTAの申請方法と申請先",
      description: `申請はニュージーランド政府の公式アプリまたは公式サイトで行います。審査結果は通常${DECISION}以内に届きます。`,
      blocks: [
        {
          p: `公式の申請経路は2つだけです。Immigration New Zealand の公式アプリと、同機関の公式サイトです。それ以外はすべて代行業者です。`,
        },
        {
          p: `日本はビザ免除国・地域の公式リストに条件なしで掲載されています。日本国旅券をお持ちの方が申請するのはNZeTAであり、ビザではありません。`,
        },
        WAIVER_SOURCE,
        { h2: "あらかじめ準備するもの" },
        {
          ul: [
            `実際に渡航で使用する旅券。`,
            `${F.totalApp}（公式アプリ）または${F.totalWeb}（公式サイト）を支払える決済手段。`,
            `渡航中も確認できるメールアドレス。`,
          ],
        },
        { h2: "申請のタイミング" },
        {
          p: `審査結果は通常${DECISION}以内に届きますが、それ以上かかる場合もあります。出発当日に申請することは避けてください。航空会社はチェックイン時に認証の有無を確認します。`,
        },
        {
          note: `氏名・旅券番号・生年月日は、旅券に記載されているとおりに正確に入力してください。記載との不一致は、搭乗時のトラブルの最も多い原因です。`,
        },
        {
          source: {
            label: "Immigration New Zealand — NZeTA",
            url: "https://www.immigration.govt.nz/new-zealand-visas/visas/visa/nzeta",
          },
        },
      ],
    },
    {
      slug: "traveller-declaration",
      enSlug: "traveller-declaration",
      nav: "入国申告（NZTD）",
      title: "ニュージーランド入国申告（NZTD）：全員必須・無料・オンライン",
      description: `NZeTAとは別に、すべての渡航者が入国申告を提出する必要があります。無料で、出発の${F.nztdHoursBefore}時間前から提出できます。`,
      blocks: [
        {
          p: `必要な手続きはNZeTAだけではありません。到着前に、すべての渡航者が New Zealand Traveller Declaration（NZTD）を提出する必要があります。お子様も対象です。`,
        },
        { h2: "無料で、NZeTAとは別の手続きです" },
        {
          p: `申告に費用はかかりません。出発の${F.nztdHoursBefore}時間前から提出でき、以前の紙の入国カードに代わるものです。`,
        },
        { h2: "なぜ重要なのか" },
        {
          p: `この申告では、持ち込む食品や植物・動物由来の製品などを申告します。虚偽の申告や申告漏れは生物検疫（バイオセキュリティ）の規定に基づいて処分され、違反すると即時に${F.biosecurityInstantFine}の反則金が科されます。`,
        },
        {
          note: `申告は機内ではなく、出発前に済ませておくことをおすすめします。通信環境がない状態で慌てて入力すると、誤りが生じやすくなります。`,
        },
        {
          source: {
            label: "New Zealand Traveller Declaration",
            url: "https://www.travellerdeclaration.govt.nz/",
          },
        },
      ],
    },
    {
      slug: "biosecurity",
      enSlug: "biosecurity",
      nav: "生物検疫",
      title: `ニュージーランドの生物検疫 — 申告漏れは即時${F.biosecurityInstantFine}`,
      description: `ニュージーランドは食品や自然由来の品物を厳しく検査しています。故意でなくても、申告しなかった品物が一つあれば${F.biosecurityInstantFine}の反則金が科されます。`,
      blocks: [
        {
          p: `ニュージーランドは、特定の病害虫が存在しないことを前提に農業が成り立っている島国です。そのため入国時の検疫は厳しく、実際に厳格に運用されています。`,
        },
        { h2: "反則金はその場で科されます" },
        {
          ul: [
            `申告しなかった検疫対象品：即時${F.biosecurityInstantFine}の反則金。`,
            `悪質な場合：最高${F.biosecurityMaxFine}の罰金、または最長${F.biosecurityMaxPrisonYears}年の禁錮。`,
            `うっかり忘れていたという事情は考慮されません。申告したかどうかが基準です。`,
          ],
        },
        { h2: "よく問題になる品物" },
        {
          p: `機内で出された果物、手荷物の中のナッツやドライフルーツ、はちみつ、肉加工品、土の付いた登山靴、木製の土産品などです。迷った場合は申告してください。申告自体に費用はかからず、最も厳しい場合でも品物が没収されるだけです。`,
        },
        {
          note: `検疫検査の手前に、検疫用の廃棄箱が設置されています。そこに捨てる分には費用はかかりませんが、持ったまま申告しなければ反則金の対象になります。`,
        },
        {
          source: {
            label: "Ministry for Primary Industries",
            url: "https://www.mpi.govt.nz/travel-and-recreation/arriving-in-new-zealand/",
          },
        },
      ],
    },
    {
      slug: "processing-time",
      enSlug: "processing-time",
      nav: "審査期間",
      title: `NZeTAの審査期間 — ${DECISION}を見込んでください`,
      description: `多くの申請は数分で結果が出ますが、Immigration New Zealand は目安として${DECISION}を示しています。日程はこの目安に沿って組むことをおすすめします。`,
      blocks: [
        {
          p: `公式の案内では「最長${DECISION}」とされています。実際には多くの申請が数分以内に自動で承認されますが、それを前提に日程を組むべきではありません。`,
        },
        { h2: "審査が長引く主な要因" },
        {
          ul: [
            `前科や過去の強制退去歴を申告した場合。`,
            `入力内容が旅券の記載と完全に一致しない場合。`,
            `提出した写真が処理できない場合。`,
            `連休前など、申請が集中する時期の申請。`,
          ],
        },
        { h2: "申請すべき時期" },
        {
          p: `渡航が決まったらすぐに、そして払い戻しのできない予約をする前に申請してください。航空会社はチェックイン時に認証を電子的に確認します。審査結果が出るまでは搭乗できません。`,
        },
        {
          note: `公式の経路に、有料の優先審査はありません。追加料金で審査を早めると宣伝している業者があっても、審査の順番を変えることはできません。`,
        },
        {
          source: {
            label: "Immigration New Zealand — NZeTA",
            url: "https://www.immigration.govt.nz/new-zealand-visas/visas/visa/nzeta",
          },
        },
      ],
    },
    {
      slug: "validity",
      enSlug: "validity",
      nav: "有効期間",
      title: `NZeTAの有効期間は${F.validYears}年、複数回の入国が可能`,
      description: `承認されたNZeTAは、発行日から${F.validYears}年間、または旅券の有効期限のいずれか早いほうまで有効です。`,
      blocks: [
        {
          p: `承認されたNZeTAは、発行日から${F.validYears}年間有効です。ただし、ひも付けられた旅券がそれより前に有効期限を迎える場合は、その時点で失効します。いずれか早いほうが適用されます。`,
        },
        { h2: "複数回の入国" },
        {
          p: `有効期間内であれば、何度でも入国できます。それぞれの滞在には認められた滞在期間が適用され、入国の可否は毎回、国境管理当局があらためて判断します。`,
        },
        { h2: "旅券を新しくしたら再申請が必要です" },
        {
          p: `NZeTAは、申請に使用した旅券にひも付けられています。旅券を更新した場合、氏名が変わった場合、別の国籍の旅券で渡航する場合は、新たに申請する必要があります。認証を移し替える手続きはありません。`,
        },
        { h2: "クルーズ船の乗客" },
        {
          p: `クルーズ船の乗客は国籍にかかわらずNZeTAが必要で、有効期間も同じです。航海の日程が有効期限に近い場合は、出航前に確認してください。`,
        },
        {
          note: `有効期限は渡航日ではなく発行日を基準に計算されます。2年前に別の旅行のために取得したNZeTAは、すでに失効している可能性があります。`,
        },
      ],
    },
    {
      slug: "transit",
      enSlug: "transit",
      nav: "オークランドでの乗り継ぎ",
      title: "オークランドで乗り継ぐだけでもNZeTAは必要か",
      description:
        "多くの場合、必要です。空港の外に出ないため、最も見落とされやすい要件です。",
      blocks: [
        {
          p: `多くの場合、必要です。乗り継ぎに何の手続きも求めない国が多いため見落とされがちですが、ニュージーランドは異なります。オークランド国際空港で乗り継ぐ乗客の大半にNZeTAが必要です。`,
        },
        { h2: "見落とされやすい理由" },
        {
          ul: [
            `入国するわけではないため、許可が必要だという意識が働きにくい。`,
            `確認は到着地ではなく、出発空港で行われる。`,
            `認証がなければ航空会社が搭乗を拒否するため、旅行が始まる前に終わってしまう。`,
          ],
        },
        { h2: "必要な対応" },
        {
          p: `ほかの渡航者と同様に、出発前に申請してください。申請料は公式アプリで${F.feeApp}、公式サイトで${F.feeWeb}です。審査には通常${DECISION}程度かかることを見込んでおいてください。`,
        },
        {
          note: `日程が変わり、乗り継ぎの間に空港の外で過ごすことになった場合は、乗り継ぎ客ではなく訪問者として扱われます。その場合は訪問者としての滞在条件が適用されます。`,
        },
        {
          source: {
            label: "Immigration New Zealand — NZeTA",
            url: "https://www.immigration.govt.nz/new-zealand-visas/visas/visa/nzeta",
          },
        },
      ],
    },
    {
      slug: "faq",
      enSlug: "faq",
      nav: "よくある質問",
      title: "NZeTAに関するよくある質問",
      description:
        "ニュージーランドの電子渡航認証について、特に多く寄せられる質問に簡潔にお答えします。",
      blocks: [
        { h2: "日本国旅券でビザは必要ですか？" },
        {
          p: `いいえ。日本はビザ免除国・地域の公式リストに条件なしで掲載されています。観光などの短期滞在に必要なのはNZeTAであり、ビザではありません。`,
        },
        WAIVER_SOURCE,
        { h2: `NZeTAの費用は本当に${F.totalApp}ですか？` },
        {
          p: `申請料は公式アプリで${F.feeApp}、ブラウザからの申請で${F.feeWeb}です。これと同時に観光税${F.ivl}が徴収されます。合計で、ほとんどの方が${F.totalApp}から${F.totalWeb}を支払うことになります。`,
        },
        { h2: "公式アプリは本当に公式サイトより安いのですか？" },
        { p: `はい。NZ$6安く、取得できる認証はまったく同じです。` },
        { h2: "子どもにも個別のNZeTAが必要ですか？" },
        {
          p: `はい。乳幼児を含め、渡航者一人ひとりが、それぞれ自分の旅券で取得する必要があります。`,
        },
        { h2: "乗り継ぎだけでもNZeTAは必要ですか？" },
        {
          p: `オークランドで乗り継ぐ乗客の大半は、空港の外に出ない場合でも必要です。`,
        },
        { h2: "旅券を新しくしました。以前のNZeTAは使えますか？" },
        { p: `いいえ。NZeTAは以前の旅券にひも付けられています。新しい旅券で改めて申請してください。` },
        { h2: "NZeTAがあれば入国は保証されますか？" },
        {
          p: `いいえ。NZeTAは渡航を認めるものです。入国の可否は、到着時に国境管理当局が判断します。`,
        },
        { h2: "NZeTAでニュージーランドで働くことはできますか？" },
        {
          p: `いいえ。会議や学会への出席などの商用訪問は認められていますが、ニュージーランドの雇用主のもとで働くことはできません。`,
        },
        { h2: `どのくらいの期間滞在できますか？` },
        {
          p: `日本国旅券の場合、1回の入国につき最長${F.stayMonths}か月、12か月の間に合計${F.stayMaxInTwelveMonths}か月までです。よく見かける「1回6か月」は、英国旅券の方に限った扱いです。`,
        },
      ],
    },
    {
      slug: "travel-authorisations-compared",
      enSlug: "travel-authorisations-compared",
      nav: "どの認証が必要か",
      title: "NZeTA・eVisitor・K-ETA・ESTA — 渡航先ごとに必要な認証の違い",
      description:
        "名称は似ていても、ルールは大きく異なります。どの制度がどの渡航先に適用されるのか、そして混同すると実際に費用がかかってしまう誤解を整理しました。",
      blocks: [
        {
          p: `電子渡航認証は、外から見るとどれも同じように見えますが、実際には異なります。国ごとに独自の制度があり、対象国のリストも料金も異なります。さらに、その書類がビザにあたるのかどうかという位置づけも制度によって違います。ビザである制度もあれば、明確にビザではない制度もあります。`,
        },
        { h2: "ニュージーランド — NZeTA" },
        {
          p: `日本国旅券をお持ちの方に必要なのは、ビザではなくNZeTAです。合計${F.totalApp}（申請料${F.feeApp}＋観光税${F.ivl}）で、有効期間は${F.validYears}年です。`,
        },
        { h2: "オーストラリア — eVisitor または ETA" },
        {
          p: `オーストラリアでは、旅券に応じて2つの制度が使い分けられています。eVisitor（subclass 651）はビザの一種で、無料です。ETA（subclass 601）は有料の制度で、公式アプリから申請します。`,
        },
        { h2: "韓国 — K-ETA" },
        {
          p: `⚠️ 現在、多くの国籍がK-ETAを一時的に免除されています。そのため、最初に確認すべきは申請方法ではなく、そもそもK-ETAが必要かどうかです。支払いの前に、K-ETAの公式サイトでご確認ください。`,
        },
        { h2: "英国 — ETA" },
        {
          p: `英国、ジャージー、ガーンジー、マン島への最長6か月の訪問が対象です。GOV.UK では料金を£20としています。`,
        },
        {
          source: {
            label: "GOV.UK — Apply for an electronic travel authorisation (ETA)",
            url: "https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta",
          },
        },
        { h2: "米国 — ESTA、カナダ — eTA" },
        {
          p: `いずれの国も、ビザ免除で渡航する方向けに同様の制度を設けています。当サイトでは、執筆時点で最新の料金を公式情報で確認できなかったため、料金は掲載していません。必ず公式サイトで直接ご確認ください。米国は esta.cbp.dhs.gov、カナダは canada.ca です。`,
        },
        { h2: "費用がかかってしまう主な誤解" },
        {
          ul: [
            `一つの認証で複数の国を回れると考えること。渡航先ごとに別々の認証が必要で、空港の外に出る途中降機も同様です。`,
            `ビザだと考えること。ビザにあたる制度もあればそうでない制度もあり、その違いによって現地でできることが変わります。`,
            `表示された金額が最終的な支払額だと考えること。別途、税や負担金を徴収する制度があります。`,
            `有料の代行業者を通せば早く済むと考えること。申請フォームも審査も同じです。`,
          ],
        },
      ],
    },
    /* 入国後の実用ページ（ja-practical.ts） */
    ...JA_PRACTICAL,
  ],
};
