import { FACTS as F, type LangContent } from "./_schema";
import { ZH_TW_PRACTICAL } from "./zh-tw-practical";

/* F.decisionTypical（"72 hours"）の繁体字中国語表記。⚠️ F 側を変えたらここも変える */
const DECISION = "72 小時"; // = F.decisionTypical

/* ビザ免除国リスト（Immigration New Zealand）。読者国の対象可否の出典 */
const WAIVER_LIST_URL =
  "https://www.immigration.govt.nz/visit/what-you-need-to-visit-new-zealand/visa-waiver-countries-and-territories/";

/*
 * 繁体字中国語（/zh-tw/）。読者＝台湾旅券の保持者。
 *
 * ⚠️ 条件つき: 公式リストは "Taiwan (permanent residents travelling on Taiwan passports)"。
 *    台湾の永住者（戸籍あり）が台湾旅券で渡航する場合だけ NZeTA で足りる。
 *    台湾旅券を持っていても台湾の永住者でない人（無戸籍）はビザ免除の対象外
 *    ＝ Immigration New Zealand のビザ確認ツール / Visitor Visa の申請。
 * ⚠️ 滞在は3か月まで。6か月は英国旅券だけの例外。
 * ⚠️ 台湾は eGate 対象（2025年10月追加）。
 * ⚠️ 数値は F（data/facts.ts）から入れる。本文に直接書かない。
 */
export const zhTw: LangContent = {
  code: "zh-tw",
  htmlLang: "zh-TW",
  label: "繁體中文",
  audience: "持台灣護照的旅客",
  siteName: "NZeTA 指南",
  tagline: "紐西蘭電子旅行授權，一步一步為您說明",
  homeTitle: `紐西蘭 NZeTA：合計 ${F.totalApp}，效期 ${F.validYears} 年`,
  homeDescription: `NZeTA 繁體中文指南：申請費 ${F.feeApp}，另加 IVL 稅費 ${F.ivl}，合計 ${F.totalApp}。效期 ${F.validYears} 年，每次入境最長可停留 ${F.stayMonths} 個月。`,
  homeLead: `持台灣護照、且為台灣永久居民（在台灣設有戶籍）的旅客，前往紐西蘭不需要簽證，但必須申請 NZeTA；這是紐西蘭官方免簽國家名單所列的條件。持台灣護照但並非台灣永久居民（未在台灣設有戶籍）者，不在免簽範圍內，請使用紐西蘭移民局（Immigration New Zealand）網站的簽證查詢工具確認，並申請訪客簽證（Visitor Visa）。NZeTA 透過官方 App 申請為 ${F.feeApp}，另加 ${F.ivl} 的稅費，合計 ${F.totalApp}。審核結果通常在 ${DECISION}內出爐。`,
  officialLinkLabel: "前往紐西蘭官方網站申請",
  sticky: {
    title: `申請 NZeTA — 含稅費合計 ${F.totalApp}`,
    sub: "紐西蘭移民局官方 App 與網站 · 獨立資訊指南",
    button: "立即申請",
  },
  disclaimer:
    "本站為獨立的資訊指南，與紐西蘭政府無任何隸屬關係，不受理申請，也不收取任何費用。",
  ui: {
    updated: "更新日期",
    pages: "所有主題",
    backToTop: "回到頁首",
    languages: "語言",
    years: "年效期",
    monthsPerEntry: "個月／每次入境",
    decision: "審核通常在以下時間內",
    faq: "常見問題",
  },
  pages: [
    {
      slug: "what-is-nzeta",
      enSlug: "what-is-nzeta",
      nav: "什麼是 NZeTA",
      title: "什麼是 NZeTA？是旅行授權，不是簽證",
      description:
        "NZeTA 是適用於免簽護照的事前授權。說明它涵蓋哪些情況、哪些人需要申請，以及它明確不是什麼。",
      blocks: [
        {
          p: `紐西蘭電子旅行授權（New Zealand Electronic Travel Authority，NZeTA）是出發前必須取得的許可。持免簽國家或地區護照的旅客、郵輪旅客，以及經奧克蘭（Auckland）轉機的旅客，都需要申請。`,
        },
        {
          p: `台灣列於紐西蘭移民局的免簽國家與地區名單中，但附有條件。名單上的官方原文為「Taiwan (permanent residents travelling on Taiwan passports)」，也就是說，只有台灣的永久居民（在台灣設有戶籍者）持台灣護照入境時，才適用免簽，以 NZeTA 即可前往。持台灣護照但並非台灣永久居民（未在台灣設有戶籍）者，不在免簽範圍內，請使用紐西蘭移民局的簽證查詢工具確認，並申請訪客簽證（Visitor Visa）。`,
        },
        {
          source: {
            label: "Immigration New Zealand — Visa waiver countries and territories",
            url: WAIVER_LIST_URL,
          },
        },
        { h2: "它不是簽證" },
        {
          p: `這是最重要的一點。NZeTA 讓您可以登機，並在抵達時接受入境查驗。是否准許入境，由紐西蘭的邊境機關決定，而不是由 NZeTA 決定。`,
        },
        {
          ul: [
            `以電子方式與您的護照連結，不需要列印任何文件。`,
            `效期 ${F.validYears} 年，可多次入境。`,
            `每次入境最長可停留 ${F.stayMonths} 個月。`,
          ],
        },
        {
          note: `可停留 6 個月的規定只適用於英國護照。持台灣護照每次入境最長為 ${F.stayMonths} 個月，即使您看到其他說法不同的摘要資訊，也請以此為準。`,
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
      slug: "cost",
      enSlug: "cost",
      nav: "費用",
      title: `NZeTA 要多少錢？合計 ${F.totalApp}，分為兩部分`,
      description: `透過官方 App 申請的申請費為 ${F.feeApp}（以瀏覽器申請為 ${F.feeWeb}），另需支付 IVL 稅費 ${F.ivl}。`,
      blocks: [
        {
          p: `NZeTA 的價格常被誤傳，原因是費用由兩部分組成，而且依申請管道不同而有差異。`,
        },
        { h2: "費用的兩個部分" },
        {
          ul: [
            `申請費：透過官方 App 為 ${F.feeApp}，透過網站為 ${F.feeWeb}。`,
            `國際旅客保育與觀光稅（International Visitor Conservation and Tourism Levy，IVL）：${F.ivl}。`,
            `合計：透過 App 為 ${F.totalApp}，透過網站為 ${F.totalWeb}。`,
          ],
        },
        { h2: "為什麼其他網站收費較高" },
        {
          p: `民間代辦業者填寫的是同一份表格，再另外加收服務費。他們無法決定審核結果，也無法加快審核速度。無論透過哪個管道，做出決定的都是同一個政府機關。`,
        },
        {
          note: `App 比瀏覽器申請便宜。這不是代辦業者的折扣，而是官方本身的價差。`,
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
      nav: "停留期間",
      title: `持 NZeTA 可以停留多久？${F.stayMonths} 個月`,
      description: `持台灣護照每次入境最長可停留 ${F.stayMonths} 個月，且任何 12 個月內合計不得超過 ${F.stayMaxInTwelveMonths} 個月。`,
      blocks: [
        {
          p: `每次入境最長可停留 ${F.stayMonths} 個月。不過，背後還有另一項許多人忽略的上限。`,
        },
        { h2: `12 個月內最多 ${F.stayMaxInTwelveMonths} 個月` },
        {
          p: `紐西蘭以您預定的出境日為基準往回計算。在這 12 個月期間內，您在紐西蘭境內的停留時間合計不得超過 ${F.stayMaxInTwelveMonths} 個月。反覆出境再入境，並不能重新計算這項上限。`,
        },
        { h2: "邊境機關還會確認的事項" },
        {
          ul: [
            `護照在出境時仍有至少 ${F.passportValidityMonths} 個月的效期。`,
            `離境或續程的證明（例如回程機票）。`,
            `停留期間的資金：每月約 ${F.fundsPerMonth}，若住宿費用已預付則為每月 ${F.fundsPerMonthPrepaid}。`,
          ],
        },
        {
          note: `護照效期是從預定出境日起算，而不是從入境日起算。`,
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
      nav: "工作與就學",
      title: `持 NZeTA 可以工作嗎？不行，但可就學最長 ${F.studyMonthsInTwelveMonths} 個月`,
      description: `以訪客身分停留時，可修讀最長 ${F.studyMonthsInTwelveMonths} 個月的課程。工作則不被允許，而且「工作」的定義比許多人想像的更廣。`,
      blocks: [
        {
          p: `NZeTA 讓您以訪客身分入境。您在當地可以做什麼，取決於訪客停留的條件，而這些條件相當嚴格。`,
        },
        { h2: "不得工作" },
        {
          p: `即使工作時間很短、看起來沒有報酬，或是由紐西蘭以外的雇主支付薪資，也一樣不被允許。如果賺取收入是此行目的的一部分，就需要申請工作簽證。`,
        },
        { h2: `就學最長 ${F.studyMonthsInTwelveMonths} 個月` },
        {
          p: `短期課程是可以的，上限為 12 個月內合計 ${F.studyMonthsInTwelveMonths} 個月的課程。若要修讀更長的課程，需要申請學生簽證；即使已經完成註冊，也不會改變這一點。`,
        },
        {
          ul: [
            `參加研討會通常沒有問題，但在會上有償演講則不同。`,
            `志工活動若取代了原本應支薪的職位，可能被視為工作。`,
            `為海外雇主遠端工作，並不當然沒有問題。`,
          ],
        },
        {
          note: `若有任何疑問，請在出發前向紐西蘭移民局確認。在邊境被拒絕入境所付出的代價，遠高於事先詢問。`,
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
      nav: "如何申請",
      title: "如何申請 NZeTA，以及在哪裡申請",
      description: `透過紐西蘭官方 App 或官方網站申請。審核結果通常在 ${DECISION}內出爐。`,
      blocks: [
        {
          p: `官方管道只有兩個：紐西蘭移民局的 App，以及其官方網站。除此之外的都是代辦業者。`,
        },
        {
          p: `申請前，請先確認您是否符合免簽條件。官方免簽名單對台灣的規定，是台灣的永久居民持台灣護照入境。在台灣設有戶籍、持台灣護照的旅客，可以直接申請 NZeTA。持台灣護照但並非台灣永久居民（未在台灣設有戶籍）者，不在免簽範圍內：請不要申請 NZeTA，而是使用紐西蘭移民局的簽證查詢工具確認，並申請訪客簽證（Visitor Visa）。`,
        },
        {
          source: {
            label: "Immigration New Zealand — Visa waiver countries and territories",
            url: WAIVER_LIST_URL,
          },
        },
        { h2: "需要準備的資料" },
        {
          ul: [
            `您實際旅行時將使用的護照。`,
            `可支付 ${F.totalApp}（App）或 ${F.totalWeb}（網站）的付款方式，例如信用卡。`,
            `旅途中也能收信的電子郵件地址。`,
          ],
        },
        { h2: "申請時機" },
        {
          p: `審核結果通常在 ${DECISION}內出爐，但也可能更久。請不要等到出發當天才申請。航空公司會在辦理報到時確認您的授權狀態。`,
        },
        {
          note: `請完全依照護照上的記載填寫姓名、護照號碼與出生日期。資料不一致是登機時發生問題最常見的原因。`,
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
      nav: "入境申報",
      title: "紐西蘭旅客申報（NZTD）：必填、免費、線上辦理",
      description: `除了 NZeTA 之外，所有旅客都必須填寫入境申報。申報免費，可於出發前 ${F.nztdHoursBefore} 小時內提交。`,
      blocks: [
        {
          p: `NZeTA 並不是唯一需要的文件。抵達前，所有旅客都必須填寫紐西蘭旅客申報（New Zealand Traveller Declaration，NZTD），兒童也不例外。`,
        },
        { h2: "免費，且與 NZeTA 分開辦理" },
        {
          p: `申報不需要任何費用。可於出發前 ${F.nztdHoursBefore} 小時內提交，取代了過去的紙本入境卡。`,
        },
        { h2: "為什麼這份申報很重要" },
        {
          p: `您需要在申報中說明攜帶了哪些食品、植物或動物製品等。申報不實或漏報，將依生物安全規定處理，違規者當場罰款 ${F.biosecurityInstantFine}。`,
        },
        {
          note: `請在登機前填寫申報，不要等到上了飛機才處理。在沒有網路的情況下，只會讓自己手忙腳亂。`,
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
      nav: "生物安全",
      title: `紐西蘭的生物安全：申報不實當場罰款 ${F.biosecurityInstantFine}`,
      description: `紐西蘭對食品與天然製品的檢查非常嚴格。未申報的物品，即使並非故意，也會被罰款 ${F.biosecurityInstantFine}。`,
      blocks: [
        {
          p: `紐西蘭是島國，其農業仰賴境內沒有特定病蟲害。因此入境檢查相當嚴格，而且確實執行。`,
        },
        { h2: "罰款當場開立" },
        {
          ul: [
            `未申報的風險物品：當場罰款 ${F.biosecurityInstantFine}。`,
            `情節較重者：最高可處 ${F.biosecurityMaxFine} 罰金或最長 ${F.biosecurityMaxPrisonYears} 年徒刑。`,
            `一時疏忽不能作為理由，關鍵在於您是否已經申報。`,
          ],
        },
        { h2: "經常出問題的物品" },
        {
          p: `機上拿到的水果、隨身行李中的堅果與果乾、蜂蜜、肉製品、鞋底沾有泥土的登山鞋、木製紀念品等。如有疑慮，請一律申報。申報本身不需要任何費用，最壞的情況也只是物品被沒收。`,
        },
        {
          note: `檢查區前設有生物安全專用的丟棄箱。把物品丟進去不需任何費用，但留著不申報就會被罰。`,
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
      nav: "審核時間",
      title: `NZeTA 審核要多久？請預留 ${DECISION}`,
      description: `大多數申請在幾分鐘內就有結果。不過紐西蘭移民局公布的參考時間仍是 ${DECISION}，請以此為準來安排行程。`,
      blocks: [
        {
          p: `官方的說明是最長 ${DECISION}。實際上，有相當多的申請會在幾分鐘內自動核准，但請不要以此為前提來安排行程。`,
        },
        { h2: "可能延誤審核的情況" },
        {
          ul: [
            `申報有犯罪紀錄，或曾遭驅逐出境。`,
            `填寫的資料與護照記載不完全一致。`,
            `上傳的照片無法處理。`,
            `在連假或旅遊旺季前夕申請，同時申請的人數眾多。`,
          ],
        },
        { h2: "什麼時候申請" },
        {
          p: `行程一確定就申請，並且在預訂任何不可退款的項目之前完成。航空公司會在辦理報到時以電子方式確認授權。在審核結果出來之前，您無法搭機。`,
        },
        {
          note: `官方管道並沒有提供付費加急服務。宣稱加價即可加快審核的業者，無法改變審核的排隊順序。`,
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
      nav: "效期",
      title: `NZeTA 的效期多久？${F.validYears} 年，可多次入境`,
      description: `核准的 NZeTA 自核發日起 ${F.validYears} 年內有效，或至您的護照到期為止，以較早者為準。`,
      blocks: [
        {
          p: `核准的 NZeTA 自核發日起 ${F.validYears} 年內有效，或至所連結的護照到期為止，以兩者中較早的日期為準。`,
        },
        { h2: "可多次入境" },
        {
          p: `在效期內，您可以不限次數入境。每次停留都適用可停留期間的規定，而每次入境時，邊境機關也都會重新判斷是否准許入境。`,
        },
        { h2: "換發新護照，就需要新的 NZeTA" },
        {
          p: `授權與您申請時使用的護照綁定。如果您換發護照、變更姓名，或改持另一國籍的護照旅行，都必須重新申請。授權無法移轉。`,
        },
        { h2: "郵輪旅客" },
        {
          p: `郵輪旅客無論國籍為何都需要 NZeTA，效期規定也相同。如果您的行程接近授權到期日，請在出航前確認。`,
        },
        {
          note: `到期日是依核發日計算，而不是依您的行程計算。兩年前為另一趟旅行申請的 NZeTA，可能剛好已經到期。`,
        },
      ],
    },
    {
      slug: "transit",
      enSlug: "transit",
      nav: "奧克蘭轉機",
      title: "只在奧克蘭轉機也需要 NZeTA 嗎？",
      description:
        "多數情況下需要。轉機是最常被忽略需要授權的情況，即使您根本不會離開機場航廈。",
      blocks: [
        {
          p: `多數情況下需要。轉機正是最常被忽略的要求，因為在許多國家轉機不需要任何手續。紐西蘭並非如此：經奧克蘭國際機場（Auckland International Airport）轉機的旅客，大多數都需要 NZeTA。`,
        },
        { h2: "為什麼常常出錯" },
        {
          ul: [
            `您並沒有入境，感覺上不像是需要許可的事。`,
            `檢查是在出發機場進行，而不是在抵達時。`,
            `沒有授權，航空公司會拒絕讓您登機，旅程在開始之前就結束了。`,
          ],
        },
        { h2: "應該怎麼做" },
        {
          p: `與其他旅客一樣，在出發前申請 NZeTA：透過官方 App 為 ${F.feeApp}，透過網站為 ${F.feeWeb}，並預留審核通常所需的 ${DECISION}。`,
        },
        {
          note: `如果行程變更，轉機變成在機場外較長時間的停留，您就不再是轉機旅客，而是訪客，屆時將適用訪客停留的條件。`,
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
      nav: "常見問題",
      title: "NZeTA 常見問題",
      description:
        "針對紐西蘭電子旅行授權最常被問到的問題，提供簡要的回答。",
      blocks: [
        { h2: "持台灣護照需要簽證嗎？" },
        {
          p: `取決於您是否為台灣的永久居民。官方免簽名單對台灣的條件，是台灣的永久居民持台灣護照入境。在台灣設有戶籍、持台灣護照的旅客適用免簽，觀光或商務短期訪問只需申請 NZeTA。持台灣護照但並非台灣永久居民（未在台灣設有戶籍）者，不在免簽範圍內，請使用紐西蘭移民局的簽證查詢工具確認，並申請訪客簽證（Visitor Visa）。`,
        },
        {
          source: {
            label: "Immigration New Zealand — Visa waiver countries and territories",
            url: WAIVER_LIST_URL,
          },
        },
        { h2: `NZeTA 真的要 ${F.totalApp} 嗎？` },
        {
          p: `申請費透過 App 為 ${F.feeApp}，透過瀏覽器為 ${F.feeWeb}，同時還會收取 ${F.ivl} 的稅費。合計下來，多數旅客支付的金額為 ${F.totalApp} 至 ${F.totalWeb}。`,
        },
        { h2: "App 真的比網站便宜嗎？" },
        { p: `是的，便宜 NZ$6，而取得的是完全相同的授權。` },
        { h2: "兒童需要自己的 NZeTA 嗎？" },
        {
          p: `需要。每位旅客都需要各自的 NZeTA，嬰兒也不例外，並分別以各自的護照申請。`,
        },
        { h2: "只是轉機也需要 NZeTA 嗎？" },
        {
          p: `經奧克蘭轉機的旅客大多需要，即使不離開機場也一樣。`,
        },
        { h2: "我換了新護照，原本的 NZeTA 還能用嗎？" },
        { p: `不能。NZeTA 與舊護照綁定，請以新護照重新申請。` },
        { h2: "有了 NZeTA 就保證能入境嗎？" },
        {
          p: `不保證。NZeTA 讓您可以前往紐西蘭，是否准許入境則由抵達時的邊境機關決定。`,
        },
        { h2: "持 NZeTA 可以在紐西蘭工作嗎？" },
        {
          p: `不行。開會、參加研討會等商務訪問是允許的，但受僱於紐西蘭雇主則不被允許。`,
        },
        { h2: "可以停留多久？" },
        {
          p: `持台灣護照每次入境最長 ${F.stayMonths} 個月，且 12 個月內合計不得超過 ${F.stayMaxInTwelveMonths} 個月。常被提到的「每次 6 個月」只適用於英國護照。`,
        },
      ],
    },
    {
      slug: "travel-authorisations-compared",
      enSlug: "travel-authorisations-compared",
      nav: "該申請哪一種？",
      title: "NZeTA、eVisitor、K-ETA、ESTA：哪一種授權適用於哪裡？",
      description:
        "名稱相似，規定卻大不相同。說明哪個制度適用於哪個目的地，以及哪些混淆真的會讓您多花錢。",
      blocks: [
        {
          p: `從外表看，各國的電子旅行授權似乎可以互相替代，其實不然。每個國家都有自己的制度，各有各的適用名單、價格，以及對這份文件性質的認定：有些是簽證，有些則明確不是簽證。`,
        },
        { h2: "紐西蘭 — NZeTA" },
        {
          p: `持台灣護照的台灣永久居民（在台灣設有戶籍者）：申請 NZeTA，不需要簽證。合計 ${F.totalApp}（申請費 ${F.feeApp} 加上 ${F.ivl} 稅費），效期 ${F.validYears} 年。NZeTA 不是簽證。持台灣護照但並非台灣永久居民者，請向紐西蘭移民局確認您的情況，並申請訪客簽證（Visitor Visa）。`,
        },
        { h2: "澳洲 — eVisitor 或 ETA" },
        {
          p: `澳洲依護照不同而採用兩種制度。eVisitor（subclass 651）屬於簽證，而且免費；ETA（subclass 601）則是需付費的另一種選擇，透過官方 App 申請。`,
        },
        { h2: "韓國 — K-ETA" },
        {
          p: `⚠️ 目前有許多國籍暫時免除 K-ETA，因此首先要確認的不是如何申請，而是您到底需不需要申請。`,
        },
        { h2: "英國 — ETA" },
        {
          p: `適用於前往英國、澤西島、根西島與曼島最長 6 個月的訪問。GOV.UK 公布的費用為 £20，透過官方服務申請。`,
        },
        {
          source: {
            label: "GOV.UK — Apply for an electronic travel authorisation (ETA)",
            url: "https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta",
          },
        },
        { h2: "美國 — ESTA，以及加拿大 — eTA" },
        {
          p: `兩國都為免簽旅客設有類似的制度。由於撰寫本頁時，我們無法向官方來源確認目前的費用，而過時的價格比沒有價格更糟，因此這裡不列出金額。請直接查閱官方網站，而且只查閱官方網站：美國為 esta.cbp.dhs.gov，加拿大為 canada.ca。`,
        },
        { h2: "真的會讓您多花錢的混淆" },
        {
          ul: [
            `以為一份授權就能涵蓋多國行程。每個目的地都是分開的，包括會離開機場的中途停留。`,
            `以為它就是簽證。有些是，有些不是，而這會決定您在當地可以做什麼。`,
            `以為標示的價格就是最終價格。有些制度會另外收取稅費，或依申請管道收取不同金額。`,
            `以為透過付費代辦業者申請會比較快。其實是同一份表格、同一個審核結果。`,
          ],
        },
      ],
    },
    // 入国後の実用ページ（zh-tw-practical.ts）
    ...ZH_TW_PRACTICAL,
  ],
};
