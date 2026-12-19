import { FACTS as F } from "./_schema";
import type { LangPage } from "./_schema";

/*
 * 指南（繁體中文・台灣版）— 結構與 de-guides.ts 相同。
 * ⚠️ 數字一律取自 F（data/facts.ts），不在內文直接寫金額或期間。
 * ⚠️ 讀者：持台灣護照者。適用資格「有條件」：官方清單載明
 *    "Taiwan (permanent residents travelling on Taiwan passports)"。
 *    在台設有戶籍的台灣永久居民持台灣護照 → NZeTA，免簽證；
 *    不具此身分的台灣護照持有人 → 不在免簽範圍內，請用 Immigration New Zealand 的簽證查詢工具確認或申請訪客簽證（Visitor Visa）。
 * ⚠️ 停留：每次入境最長 3 個月（6 個月僅限英國護照），12 個月內合計最長 6 個月。
 * ⚠️ eGate：台灣護照已列入（2025 年 10 月 13 日新增的 11 個國家與地區之一）。台灣不屬於歐盟。
 */

/* 英文 pages-guides.ts 各頁的確認日（= "15 November 2026"） */
const CHECKED = "2026年11月15日";
const DECISION = "72 小時"; // = F.decisionTypical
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

export const zhTwGuides: LangPage[] = [
  /* ── required-documents ── */
  {
    slug: "required-documents",
    enSlug: "required-documents",
    added: ADDED,
    nav: "申請所需資料",
    title: "申請 NZeTA 需要準備什麼",
    description:
      "有效護照、臉部照片、電子郵件信箱與付款用的卡片。照片的要求，以及申請時還會被問到哪些問題。",
    related: ["how-to-apply", "passport-validity", "children-and-infants", "processing-time"],
    blocks: [
      { p: `NZeTA 的申請流程很短。對大多數旅客而言，備妥以下四項即可。` },
      {
        p: `在準備之前，請先確認您的護照是否適用 NZeTA。紐西蘭官方的免簽國家與地區清單中，台灣附有條件：「Taiwan (permanent residents travelling on Taiwan passports)」，也就是僅限持台灣護照入境的台灣永久居民（在台設有戶籍者）。符合此條件者申請 NZeTA 即可，不需要簽證。持台灣護照但不具此身分者，不在免簽範圍內，請使用 Immigration New Zealand 的查詢工具確認需要哪一種簽證，或申請訪客簽證（Visitor Visa）。`,
      },
      { source: INZ_WAIVER_LIST },
      { h2: "最重要的四項" },
      {
        ul: [
          `一本在旅行期間有效的護照——許可會與這本護照綁定。`,
          `一張您的臉部照片，於申請過程中拍攝。`,
          `一個旅途中也能收信的電子郵件信箱。`,
          `一張用於付款的信用卡或簽帳金融卡。`,
        ],
      },
      { h2: "關於照片" },
      {
        p: `App 會直接拍攝照片。請正視鏡頭、確保光線均勻、摘下帽子與太陽眼鏡，並選擇單純的背景。最需要避免的是臉上出現陰影。`,
      },
      { h2: "必須回答的問題" },
      {
        ul: [
          `刑事紀錄，即使判決已是多年前的事。`,
          `是否曾被任何國家驅逐出境或拒絕入境。`,
          `旅行目的，以及——郵輪旅客——所搭乘的船隻。`,
        ],
      },
      {
        note: `請據實回答。需要查核的回答會延後審查結果；不實的回答則可能導致申請被拒，並影響日後的申請。`,
      },
    ],
  },

  /* ── status-check ── */
  {
    slug: "status-check",
    enSlug: "status-check",
    added: ADDED,
    nav: "查詢申請狀態",
    title: "如何查詢 NZeTA 的申請狀態",
    description:
      "審查結果會寄到哪裡、如何確認已持有的 NZeTA，以及收不到電子郵件時該怎麼辦。",
    related: ["processing-time", "official-website", "validity", "if-declined"],
    blocks: [
      {
        p: `審查結果會以電子郵件寄送到您在申請時填寫的信箱。您不需要列印任何文件——許可以電子方式與您的護照連結。`,
      },
      { h2: "沒有收到電子郵件時" },
      {
        ul: [
          `請先檢查垃圾郵件或促銷郵件資料夾。`,
          `確認申請時輸入的電子郵件地址是否有錯字。`,
          `Immigration New Zealand 設有專門查詢申請狀態的頁面：nzeta.immigration.govt.nz/check-status。`,
          `請等候完整的審查期間結束，再判斷是否出了問題。`,
        ],
      },
      { h2: "確認先前取得的 NZeTA" },
      {
        p: `如果您是在 ${F.validYears} 年以前申請的，該 NZeTA 已經過期。若不確定手上的 NZeTA 是否仍然有效，最可靠的方式是透過 Immigration New Zealand 的官方管道確認——而不是透過要求您輸入護照號碼的第三方網站。`,
      },
      {
        note: `請留意在哪裡輸入護照資料。真正的官方管道只有 immigration.govt.nz 與官方 App。`,
      },
    ],
  },

  /* ── six-months-in-12-months ── */
  {
    slug: "six-months-in-12-months",
    enSlug: "six-months-in-12-months",
    added: ADDED,
    nav: `12 個月內 ${F.stayMaxInTwelveMonths} 個月`,
    title: `真正限制停留時間的規定：12 個月內最多 ${F.stayMaxInTwelveMonths} 個月`,
    description: `每次入境 ${F.stayMonths} 個月並不是全部：無論入境幾次，12 個月內在紐西蘭停留的時間合計最多 ${F.stayMaxInTwelveMonths} 個月。`,
    related: ["length-of-stay", "leaving-and-returning", "extending-your-stay", "nzeta-or-visitor-visa"],
    blocks: [
      {
        p: `許多指南只寫到「每次入境 ${F.stayMonths} 個月」。這沒有錯，但旅客實際上卡關的並不是這個上限。Immigration New Zealand 也限制了停留的總時間：在 ${2 * F.stayMaxInTwelveMonths} 個月內，以訪客身分停留紐西蘭的時間最多 ${F.stayMaxInTwelveMonths} 個月。`,
      },
      { h2: "為什麼有兩個數字" },
      {
        p: `每次入境的上限決定單次停留可以多長：持台灣護照為 ${F.stayMonths} 個月（${F.stayUkMonths} 個月僅適用於英國護照）。「${2 * F.stayMaxInTwelveMonths} 個月內 ${F.stayMaxInTwelveMonths} 個月」的規定則決定一年當中您總共可以在紐西蘭待多久。兩項上限都必須遵守。`,
      },
      { h2: "實際上代表什麼" },
      {
        ul: [
          `一年內分兩次、每次停留 ${F.stayMonths} 個月，就會達到 ${F.stayMaxInTwelveMonths} 個月的上限。`,
          `這段期間是滾動計算，不是日曆年——從您預定入境的那一天往回推算。`,
        ],
      },
      { h2: `已用完 ${F.stayMaxInTwelveMonths} 個月時` },
      {
        p: `Immigration New Zealand 的說明很明確：在 12 個月內已於紐西蘭停留滿 ${F.stayMaxInTwelveMonths} 個月者，必須在出發前申請訪客簽證（Visitor Visa）。此時無法再持 NZeTA 前往，而且在您登機之前就會被判定。`,
      },
      { source: INZ_WAIVER },
      {
        note: `取得 NZeTA 並不會讓這項規定失效。NZeTA 允許您搭機前往，但並不代表您尚未用完 ${F.stayMaxInTwelveMonths} 個月的額度。`,
      },
    ],
  },

  /* ── leaving-and-returning ── */
  {
    slug: "leaving-and-returning",
    enSlug: "leaving-and-returning",
    added: ADDED,
    nav: "出境後再入境",
    title: `短暫出境後，${F.stayMonths} 個月會重新計算嗎？`,
    description: `順道去一趟澳洲再回來，並不會讓您多出新的 ${F.stayMonths} 個月。哪些會重新計算、哪些不會，以及為什麼反覆入境會引來詢問。`,
    related: ["six-months-in-12-months", "length-of-stay", "extending-your-stay", "passport-validity"],
    blocks: [
      {
        p: `免簽入境紐西蘭時，這一點經常被誤解。簡短的答案是：不會。先去澳洲或太平洋島國一趟再回來，並不會讓您獲得全新的 ${F.stayMonths} 個月。`,
      },
      { h2: "哪些重新計算、哪些不會" },
      {
        ul: [
          `每次入境的期限確實會重新起算——每一次入境都是一段最長 ${F.stayMonths} 個月的新停留。`,
          `總上限不會重新起算——仍然是 ${2 * F.stayMaxInTwelveMonths} 個月內最多 ${F.stayMaxInTwelveMonths} 個月。`,
          `您的 NZeTA 不受任何影響：有效期 ${F.validYears} 年，可多次入境。`,
        ],
      },
      {
        p: `換句話說，出境並不會創造新的時間，只是把您原本擁有的時間分成幾段停留。如果 ${F.stayMaxInTwelveMonths} 個月中已用掉 4 個月，出境再入境後，剩下的仍然是 2 個月。`,
      },
      { h2: "入境模式和計算一樣重要" },
      {
        p: `邊境官員會綜合檢視您的旅行紀錄，而不是逐次單獨判斷。每三個月出境三天、其餘時間都待在紐西蘭的人，實際上就是住在當地——無論入境章怎麼蓋。請預期會被問到您與台灣的連結、您的工作，以及如何負擔長期停留的費用。`,
      },
      { h2: "再入境時應攜帶的資料" },
      {
        ul: [
          `續程或回程機票。`,
          `足夠資金的證明——每月 ${F.fundsPerMonth}，若住宿費已預付則為每月 ${F.fundsPerMonthPrepaid}。`,
          `能證明您會返國的資料：工作、租約、學籍、家庭責任等。`,
        ],
      },
      { source: INZ_WAIVER },
      {
        note: `如果您的計畫確實需要一年停留超過 ${F.stayMaxInTwelveMonths} 個月，請在出發前申請訪客簽證，不要依賴反覆入境。`,
      },
    ],
  },

  /* ── extending-your-stay ── */
  {
    slug: "extending-your-stay",
    enSlug: "extending-your-stay",
    added: ADDED,
    nav: "延長停留",
    title: "免簽停留紐西蘭可以延長嗎？",
    description:
      "NZeTA 本身無法延長。可行的做法是在紐西蘭境內申請訪客簽證——而申請的時機非常關鍵。",
    related: ["six-months-in-12-months", "length-of-stay", "nzeta-or-visitor-visa", "medical-treatment"],
    blocks: [
      {
        p: `NZeTA 不是簽證，也沒有延期程序。效期 ${F.validYears} 年的許可，涉及的是允許您登機，而不是允許您停留更久。想在免簽停留期限之後繼續留下的人，需要另一種身分：訪客簽證（Visitor Visa）。`,
      },
      { h2: "請在停留期限結束前申請" },
      {
        p: `在仍合法停留於紐西蘭期間提出的申請，與停留期限屆滿後才提出的申請，處理方式截然不同。一旦超過期限，您就屬於非法停留。這會影響日後在紐西蘭的申請，也可能在其他國家造成影響。請不要在猶豫之間讓期限過去。`,
      },
      { h2: `${F.stayMaxInTwelveMonths} 個月的上限依然適用` },
      {
        p: `訪客簽證同樣受訪客總停留上限的限制。依照 Immigration New Zealand 的規定，訪客在 ${2 * F.stayMaxInTwelveMonths} 個月內停留紐西蘭最多 ${F.stayMaxInTwelveMonths} 個月；若要停留更久，必須另外說明理由。`,
      },
      { h2: "訪客簽證要求、但 NZeTA 不要求的事項" },
      {
        ul: [
          `足以支應整段延長期間的資金證明。`,
          `符合「訪問」性質的延長停留理由。`,
          `您將會離境的證明——與本國的連結。`,
          `部分情況下需要醫療文件或品行相關證明。`,
        ],
      },
      { h2: "延長停留不會帶給您的東西" },
      {
        ul: [
          `為紐西蘭雇主工作的權利。`,
          `不受限制的就學——以訪客身分就學，${2 * F.stayMaxInTwelveMonths} 個月內最多 ${F.studyMonthsInTwelveMonths} 個月。`,
          `居留權（Residence）或取得居留權的途徑。`,
        ],
      },
      { source: INZ_WAIVER },
      {
        note: `申請只能向 Immigration New Zealand 提出。任何第三方都無法替您延長停留，也沒有任何付費服務能加快審查結果。`,
      },
    ],
  },

  /* ── passport-validity ── */
  {
    slug: "passport-validity",
    enSlug: "passport-validity",
    added: ADDED,
    nav: "護照效期",
    title: "前往紐西蘭，護照還需要多久的效期？",
    description: `護照效期必須在預定離開紐西蘭之後仍至少有 ${F.passportValidityMonths} 個月——是從離境日起算，不是從入境日。換發新護照後，原本的 NZeTA 即無法使用。`,
    related: ["validity", "dual-nationals", "children-and-infants", "length-of-stay"],
    blocks: [
      {
        p: `Immigration New Zealand 要求護照在您預定離開紐西蘭的日期之後，仍至少有 ${F.passportValidityMonths} 個月的效期。請仔細閱讀：是從離境日起算，而不是從入境日。即使護照在抵達後四個月才到期，如果您要停留三個月，仍可能不夠。`,
      },
      { h2: "從旅程結束日往後推算" },
      {
        ul: [
          `找出您預定離開紐西蘭的日期。`,
          `加上 ${F.passportValidityMonths} 個月。`,
          `您的護照在那一天必須仍然有效。`,
        ],
      },
      { h2: "換新護照，就要重新申請 NZeTA" },
      {
        p: `NZeTA 以電子方式與您申請時使用的護照連結。換發護照後，許可不會轉移到新護照上——即使原本 ${F.validYears} 年的效期尚未屆滿。您必須在出發前重新申請。`,
      },
      { h2: "請持申請時使用的護照旅行" },
      {
        p: `如果您擁有一個以上的國籍，辦理登機手續時出示的護照，必須是與 NZeTA 連結的那一本。出示另一本護照時，系統查不到許可，您將無法登機。`,
      },
      { source: INZ_WAIVER },
      {
        note: `護照損壞是另一項風險。資料頁泡水或破損的護照，即使效期足夠也可能不被接受，而且 NZeTA App 也可能無法讀取晶片。`,
      },
    ],
  },

  /* ── customs-allowances ── */
  {
    slug: "customs-allowances",
    enSlug: "customs-allowances",
    added: ADDED,
    nav: "免稅額度",
    title: "紐西蘭的免稅額度：物品、酒類、菸品與現金",
    description: `價值超過 ${F.customsGoodsAllowance} 的物品、超過 ${F.customsCigarettes} 支的香菸，以及 ${F.customsCashThreshold} 以上的現金，入境時都必須申報。`,
    related: ["biosecurity", "traveller-declaration", "medicines", "money-and-tipping"],
    blocks: [
      {
        p: `海關與生物安全是兩項各自獨立、規則不同的檢查。生物安全針對任何可能危害紐西蘭自然環境的物品；海關則針對關稅、GST 與禁止進口的物品。您可能通過其中一項檢查，卻在另一項被攔下。`,
      },
      { h2: "在海外購買的物品" },
      {
        p: `在海外取得或於免稅店購買、總價值超過 ${F.customsGoodsAllowance} 的物品必須申報——包括禮品在內。同行旅客不能把各自的免稅額度合併成較大的金額。`,
      },
      { h2: "酒類與菸品" },
      {
        ul: [
          `酒類與菸品的免稅額度僅適用於年滿 ${F.customsAlcoholAgeMin} 歲者。`,
          `酒類：超過 ${F.customsSpiritsBottles} 瓶烈酒（每瓶不超過 1.125 公升）及 ${F.customsWineBeerLitres} 公升葡萄酒或啤酒，必須申報。`,
          `菸品：超過 ${F.customsCigarettes} 支香菸或 ${F.customsCigarettes} 公克菸草製品，必須申報。`,
        ],
      },
      { h2: "現金" },
      {
        p: `攜帶 ${F.customsCashThreshold} 以上——或等值外幣——的人必須申報。除紙鈔外，旅行支票、銀行本票與匯票也包括在內。申報本身沒有問題；不申報才是問題。`,
      },
      { h2: "出錯的代價" },
      {
        p: `申報不實或錯誤，會當場被處以 ${F.biosecurityInstantFine} 的罰款——與未申報生物安全風險物品的金額相同。`,
      },
      {
        source: {
          label: "New Zealand Customs Service — On your arrival",
          url: "https://www.customs.govt.nz/travel-to-and-from-new-zealand/travel-by-air/on-your-arrival",
        },
      },
      {
        note: `前往紐西蘭途中購買的免稅商品，同樣計入物品的免稅額度。即使是在管制區內購買的，也不會因此不同。`,
      },
    ],
  },

  /* ── medicines ── */
  {
    slug: "medicines",
    enSlug: "medicines",
    added: ADDED,
    nav: "攜帶藥品",
    title: "攜帶處方藥品入境紐西蘭",
    description: `處方藥最多可攜帶 ${F.medsMonthsPrescription} 個月份，屬於管制藥品者僅限 ${F.medsMonthsControlled} 個月份。兩者都需要證明文件並申報。`,
    related: ["customs-allowances", "traveller-declaration", "healthcare-for-visitors", "airport-security-liquids"],
    blocks: [
      {
        p: `紐西蘭將個人自用的藥品視為進口物品，適用的規則依藥品種類而不同。這部分若處理不當，是少數會讓原本順利的入境變成在邊境長時間問話的情況之一。`,
      },
      { h2: "兩種上限" },
      {
        ul: [
          `處方藥：最多 ${F.medsMonthsPrescription} 個月份。`,
          `口服避孕藥：最多 ${F.medsMonthsContraceptive} 個月份。`,
          `同時屬於管制藥品（controlled drugs）的藥物：僅限 ${F.medsMonthsControlled} 個月份。`,
        ],
      },
      {
        p: `需要特別注意的是管制藥品。強效止痛藥、部分 ADHD 藥物與部分安眠藥都屬於此類，即使在本國是很常見的處方。`,
      },
      { h2: "必須攜帶的資料" },
      {
        ul: [
          `處方箋影本，或醫師出具的、說明您正在使用該藥物治療的信函。`,
          `裝在有標示的原包裝中的藥品——不要放在分裝藥盒裡。`,
          `管制藥品的信函應載明藥品名稱與劑量。`,
        ],
      },
      { h2: "申報" },
      {
        p: `藥品請在紐西蘭旅客申報單（New Zealand Traveller Declaration）中填寫。管制藥品必須申報。申報本身沒有問題；攜帶未申報的管制藥品入境才是問題。`,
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
        note: `如果旅程比允許攜帶的藥量還長，請安排在紐西蘭當地接受治療，而不是多帶藥品。超過允許數量的部分會被視為進口，而不再屬於個人自用。`,
      },
    ],
  },

  /* ── cruise-passengers ── */
  {
    slug: "cruise-passengers",
    enSlug: "cruise-passengers",
    added: ADDED,
    nav: "郵輪旅客",
    title: "郵輪旅客都需要 NZeTA——與國籍無關",
    description:
      "搭乘郵輪抵達時，免簽國家清單並不是判斷標準：每一位乘客都需要 NZeTA，嬰兒也不例外。",
    related: ["validity", "children-and-infants", "how-to-apply", "traveller-declaration"],
    blocks: [
      {
        p: `這項規定的運作方式和許多人想的不一樣。搭機前往時，NZeTA 只適用於免簽國家或地區的護照；搭乘郵輪時，則適用於所有乘客——不論持哪一國護照。因此，即使是不符合台灣免簽條件（在台設有戶籍）的台灣護照持有人，搭乘郵輪抵達時同樣需要 NZeTA；符合條件者則無論搭機或搭郵輪都需要 NZeTA。`,
      },
      { h2: "為什麼不同" },
      {
        p: `郵輪會在幾天內停靠好幾個港口。紐西蘭不在每個港口逐一審查每位乘客，而是要求所有乘客事先取得許可，並把整艘船的抵達一次辦理完畢。`,
      },
      { h2: "實際上代表什麼" },
      {
        ul: [
          `每位乘客都需要自己的 NZeTA，嬰兒也一樣。`,
          `國籍並不能免除這項要求——此時免簽國家清單不是判斷標準。`,
          `請在登船前申請 NZeTA，不要等到抵達紐西蘭第一個港口才申請。`,
        ],
      },
      { h2: "不要依賴郵輪公司" },
      {
        p: `有些郵輪公司會提醒乘客，有些不會——無論如何，責任都在您自己身上。在郵輪啟航時被拒絕登船，比在機場被拒更糟，因為船不會等您。`,
      },
      { source: INZ_NZETA },
      {
        note: `許可的效期為 ${F.validYears} 年。因此一次申請也涵蓋這段期間內的其他郵輪行程——只要您仍使用同一本護照。`,
      },
    ],
  },

  /* ── if-declined ── */
  {
    slug: "if-declined",
    enSlug: "if-declined",
    added: ADDED,
    nav: "NZeTA 被拒",
    title: "NZeTA 申請被拒時會怎麼樣",
    description:
      "NZeTA 被拒並不代表旅程就此結束。但用相同資料重新申請，結果也不會改變。接下來該怎麼做。",
    related: ["processing-time", "nzeta-or-visitor-visa", "status-check", "common-mistakes"],
    blocks: [
      {
        p: `大多數 NZeTA 申請會自動核准。未獲核准的申請，要不是轉交人工審查——只是需要比較久——就是被拒絕。這是兩種不同的情況，需要不同的應對方式。`,
      },
      { h2: "先確認是哪一種情況" },
      {
        ul: [
          `仍在審查中：審查結果通常需要 ${DECISION}，有時更久。請耐心等候，不要重新申請。`,
          `已被拒絕：您的申請經過審查後遭到拒絕。以相同資料再申請一次 NZeTA，結果也會相同。`,
        ],
      },
      { h2: "NZeTA 被拒的原因" },
      {
        ul: [
          `您的護照不在免簽範圍內——持台灣護照者，例如未在台設有戶籍的情況。`,
          `輸入的資料與護照不一致。`,
          `與刑事紀錄或移民紀錄相關、需要完整審查的問題。`,
          `您已用完訪客停留的額度。`,
        ],
      },
      { h2: "可以改採的做法" },
      {
        p: `如果是輸入錯誤造成的，更正後重新申請是正當的做法。如果 NZeTA 不適用於您，就要改走訪客簽證——這是一份較詳細、由審查人員親自審核的申請。請不要一次又一次地申請 NZeTA、期待得到不同的結果：這種模式本身也會成為您紀錄的一部分。`,
      },
      { h2: "不要讓第三方幫您「處理」" },
      {
        p: `沒有任何代辦業者能影響審查結果，也沒有人能替您提出申訴。申請只能向 Immigration New Zealand 提出：App 為 ${F.feeApp}，網站為 ${F.feeWeb}。`,
      },
      { source: INZ_NZETA },
      {
        note: `即使 NZeTA 已獲核准，也不保證一定能入境。是否准許入境由抵達時的邊境機關決定，在邊境被拒絕入境與 NZeTA 被拒是兩回事。`,
      },
    ],
  },

  /* ── dual-nationals ── */
  {
    slug: "dual-nationals",
    enSlug: "dual-nationals",
    added: ADDED,
    nav: "雙重國籍",
    title: "雙重國籍：該用哪一本護照申請 NZeTA？",
    description:
      "NZeTA 只綁定一本護照，您必須持這本護照旅行。擁有第二個國籍不是問題——在辦理登機時拿錯護照才是問題。",
    related: ["passport-validity", "validity", "common-mistakes", "how-to-apply"],
    blocks: [
      {
        p: `規則很簡單：NZeTA 以電子方式與您申請時使用的護照連結，而您必須持這本護照旅行。其他一切都由此而來。`,
      },
      { h2: "選擇哪一本護照" },
      {
        ul: [
          `必須是免簽國家或地區的護照——否則無法以該證件申請 NZeTA。台灣護照僅在持有人為台灣永久居民（在台設有戶籍）時符合此條件；不具此身分的台灣護照不在免簽範圍內。`,
          `如果只有一本護照符合條件，就使用那一本。`,
          `如果兩本都符合，請選擇您實際攜帶、並在辦理登機時出示的那一本。`,
        ],
      },
      { h2: "容易出錯的地方" },
      {
        p: `航空公司會把您手上的護照與系統紀錄比對。如果 NZeTA 連結的是另一本護照，系統就查不到任何資料——而櫃檯人員正是依此判斷。`,
      },
      { h2: "換發其中一本護照時" },
      {
        p: `換新護照就要重新申請 NZeTA，即使原本的許可應有 ${F.validYears} 年效期。這適用於與 NZeTA 連結的那一本護照。`,
      },
      { h2: "具有紐西蘭國籍時" },
      {
        p: `如果您的國籍之一是紐西蘭，請持紐西蘭護照旅行，完全不需要 NZeTA。用另一本護照申請也不會改變這一點。`,
      },
      { source: INZ_NZETA },
      { source: INZ_WAIVER_LIST },
    ],
  },

  /* ── children-and-infants ── */
  {
    slug: "children-and-infants",
    enSlug: "children-and-infants",
    added: ADDED,
    nav: "兒童與嬰兒",
    title: "兒童與嬰兒需要自己的 NZeTA 嗎？",
    description:
      "需要。每一位旅客都需要以本人名義申請的 NZeTA——包括坐在父母腿上、沒有自己座位的嬰兒。",
    related: ["cost", "required-documents", "passport-validity", "cruise-passengers"],
    blocks: [
      {
        p: `需要——每一位旅客都需要，嬰兒也不例外。NZeTA 沒有家庭申請，也不能把孩子登記在父母的許可裡。每個人都有自己的護照，因此也有自己的 NZeTA。`,
      },
      { h2: "以下情況同樣適用" },
      {
        ul: [
          `坐在父母腿上、沒有自己座位的嬰兒。`,
          `列在父母訂位紀錄上、但持有自己護照的兒童。`,
          `任何年齡的郵輪旅客。`,
        ],
      },
      { h2: "替兒童申請" },
      {
        ul: [
          `請使用孩子本人的護照資料，而不是父母的。`,
          `照片要求同樣適用於兒童——替嬰兒拍照時請特別留意。`,
          `每份申請的費用為 App ${F.feeApp} 或網站 ${F.feeWeb}，另加須繳納時的 ${F.ivl} 規費。`,
        ],
      },
      { h2: "請以全家人計算" },
      {
        p: `四口之家要提出四份申請，並繳納四次規費。每份申請都透過 App 提出，每人可省下 ${F.feeApp} 與 ${F.feeWeb} 之間的差額——累積起來相當可觀。`,
      },
      { h2: "兒童護照較早到期" },
      {
        p: `兒童護照的效期比成人護照短。NZeTA 的效期為 ${F.validYears} 年，但孩子的護照可能更早到期——到期後 NZeTA 也就無法使用。在認定去年取得的許可也涵蓋今年的旅行之前，請先確認護照的到期日。`,
      },
      { source: INZ_WAIVER },
    ],
  },

  /* ── australian-citizens-and-residents ── */
  {
    slug: "australian-citizens-and-residents",
    enSlug: "australian-citizens-and-residents",
    added: ADDED,
    nav: "居住在澳洲",
    title: "澳洲公民不需要 NZeTA，澳洲永久居民則需要",
    description:
      "澳洲公民前往紐西蘭既不需要簽證，也不需要 NZeTA。僅持有澳洲永久居留權的人，則必須在出發前取得。",
    related: ["dual-nationals", "what-is-nzeta", "how-to-apply", "travel-authorisations-compared"],
    blocks: [
      {
        p: `如果您住在澳洲，或除了台灣籍之外也擁有澳洲國籍，本頁就與您有關。紐西蘭對澳洲公民與澳洲永久居民（Permanent Residence）的處理方式不同——訂票前應先了解。`,
      },
      { h2: "如果您是澳洲公民" },
      {
        p: `您既不需要簽證，也不需要 NZeTA。Immigration New Zealand 將澳洲公民列為兩者皆不需要的旅客。您仍須持澳洲護照旅行，並和其他人一樣填寫入境申報。如果您同時持有台灣護照，關鍵在於您持哪一本護照旅行——請參閱雙重國籍的頁面。`,
      },
      { h2: "如果您是澳洲永久居民" },
      {
        p: `您需要 NZeTA。澳洲的永久居留並不具有與公民相同的入境權利，航空公司會在登機前確認是否已取得許可。若您的台灣護照符合免簽條件（台灣永久居民、在台設有戶籍），請和其他旅客一樣以台灣護照申請——在出發前，而不是在機場。若不符合此條件，請先以 Immigration New Zealand 的查詢工具確認您需要哪一種許可。`,
      },
      {
        note: `澳洲簽證與澳洲永久居留並不相同。如果不確定自己持有的是哪一種，請先查看澳洲內政部（Department of Home Affairs）的核准函（grant letter），再據以判斷。`,
      },
      { h2: "續程前往澳洲" },
      {
        p: `如果您經由紐西蘭前往或離開澳洲，入境澳洲需要澳洲政府核發的有效簽證。紐西蘭不核發此簽證，NZeTA 也不能取代它。`,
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
    nav: "就醫",
    title: "前往紐西蘭就醫？NZeTA 並不足夠",
    description:
      "若旅行目的是接受醫療，Immigration New Zealand 要求申請 Medical Treatment Visitor Visa。NZeTA 並不涵蓋這種情況。",
    related: ["healthcare-for-visitors", "nzeta-or-visitor-visa", "extending-your-stay", "medicines"],
    blocks: [
      {
        p: `NZeTA 涵蓋一般性的訪問——觀光、探親、商務洽談。專程前往接受治療的人，則適用其他規定。`,
      },
      { h2: "需要改辦什麼" },
      {
        p: `Immigration New Zealand 會將前往接受醫療的旅客導向 Medical Treatment Visitor Visa。這是一項有其專屬要求的簽證申請，不能以 NZeTA 代替。`,
      },
      { h2: "在旅途中生病時" },
      {
        p: `這是另一種情況。因訪問期間發生的狀況而接受治療，與為了治療而前往並不相同。如果因此需要停留超過允許的期間，那就屬於延長停留的問題——請在目前的停留期限結束前提出。`,
      },
      {
        note: `紐西蘭的公共醫療體系不涵蓋大多數訪客。無論旅行目的為何，都請在出發前投保含醫療保障的旅遊保險。`,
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
    nav: "NZeTA 還是簽證？",
    title: "NZeTA 還是訪客簽證：您真正需要的是哪一個？",
    description: `NZeTA 適用於持免簽護照的短期訪問。台灣護照僅限在台設有戶籍的台灣永久居民適用。較長的停留、工作、超過 ${F.studyMonthsInTwelveMonths} 個月的就學與就醫，都需要簽證。`,
    related: ["what-is-nzeta", "length-of-stay", "work-and-study", "medical-treatment"],
    blocks: [
      {
        p: `大多數旅客只需要回答兩個問題：我的護照是否在免簽範圍內？我的旅行是否符合訪問的範圍？兩者的答案都是「是」，NZeTA 就是正確的途徑。對台灣護照而言，第一個問題附有條件：官方免簽清單載明「Taiwan (permanent residents travelling on Taiwan passports)」，也就是僅限持台灣護照入境的台灣永久居民（在台設有戶籍者）。符合此條件者申請 NZeTA 即可，不需要簽證，因此關鍵在第二個問題。不具此身分的台灣護照持有人不在免簽範圍內：請使用 Immigration New Zealand 的查詢工具確認，或申請訪客簽證（Visitor Visa）。`,
      },
      { source: INZ_WAIVER_LIST },
      { h2: "以下情況只需 NZeTA" },
      {
        ul: [
          `您持有免簽國家或地區的護照——台灣護照的情況，限於在台設有戶籍的台灣永久居民。`,
          `每次停留不超過 ${F.stayMonths} 個月（${F.stayUkMonths} 個月僅適用於持英國護照的旅客）。`,
          `您不工作，且就學期間不超過 ${F.studyMonthsInTwelveMonths} 個月。`,
        ],
      },
      { h2: "以下情況則需要訪客簽證" },
      {
        ul: [
          `您的護照不在免簽國家清單上，或不符合清單所附的條件（例如未在台設有戶籍的台灣護照持有人）。`,
          `您想停留的時間超過免簽所允許的期間。`,
          `您在過去 12 個月內已在紐西蘭停留滿 ${F.stayMaxInTwelveMonths} 個月。`,
          `您前往的目的是接受醫療。`,
          `您經由奧克蘭以外的機場轉機。`,
        ],
      },
      { h2: "費用差距很大" },
      {
        p: `NZeTA 透過官方 App 申請為 ${F.feeApp}，另加 ${F.ivl} 的規費，合計 ${F.totalApp}。訪客簽證的費用高出許多，審查也較慢。這也是付款前應先確認自己適用哪一種的另一個理由。`,
      },
      {
        note: `Immigration New Zealand 提供查詢工具，可依您的護照與行程準確回答這個問題。請使用該工具，而不要只根據摘要推論——包括本頁在內。`,
      },
      {
        source: {
          label: "Immigration New Zealand — Check if you need a visa or an NZeTA",
          url: "https://www.immigration.govt.nz/new-zealand-visas/visas/visa/nzeta",
        },
      },
    ],
  },

  /* ── common-mistakes（英文 pages-guides.ts・確認日 15 November 2026） ── */
  {
    slug: "common-mistakes",
    enSlug: "common-mistakes",
    added: ADDED,
    checked: CHECKED,
    nav: "常見錯誤",
    title: "申請 NZeTA 的常見錯誤——以及如何避免",
    description:
      "用錯護照、資料不一致、太晚申請、忘了 NZTD：可能讓您無法登機的錯誤，每一項都根據官方說明整理。",
    related: ["how-to-apply", "dual-nationals", "traveller-declaration", "nzeta-app"],
    blocks: [
      {
        p: `以下每一點都根據 Immigration New Zealand 與紐西蘭海關（New Zealand Customs）公布的內容整理。只要在申請前先了解，大多數都很容易避免。`,
      },
      { h2: "1. 用另一本護照申請 NZeTA" },
      {
        p: `依照 Immigration New Zealand 的說明，申請 NZeTA 必須使用護照，而且必須是您旅行時使用的同一本。如果您有一本以上的護照，請用辦理登機時要出示的那一本申請。`,
      },
      { h2: "2. 資料與護照不一致" },
      {
        p: `NZeTA 上的資料必須始終與您前往紐西蘭時所持護照上的資料一致。送出前，請對照護照本身核對姓名、護照號碼與各項日期。`,
      },
      { h2: "3. 太接近出發日才申請" },
      {
        p: `Immigration New Zealand 請申請人預留 ${DECISION}。依其說明，審查最長可能需要 3 天，需要進一步查核時還會更久。請在出發前提早申請 NZeTA。`,
      },
      { h2: "4. 以為一份申請可涵蓋全家" },
      {
        p: `透過網站申請時，每位同行旅客都需要各自提出申請。使用官方 App 則可一次替最多 10 人申請 NZeTA。`,
      },
      { h2: "5. 未攜帶確認信就去辦理登機" },
      {
        p: `依照 Immigration New Zealand 的說明，辦理登機手續時必須備妥 NZeTA 的確認電子郵件。請將它保存在機場也能開啟的地方。`,
      },
      { h2: "6. 使用非官方管道" },
      {
        p: `Immigration New Zealand 建議透過官方網站或官方 App 申請 NZeTA。這兩個管道的網址，請參閱本站關於官方網站與 App 的頁面。`,
      },
      { h2: "7. 忘了填寫紐西蘭旅客申報單" },
      {
        p: `NZeTA 與紐西蘭旅客申報單（New Zealand Traveller Declaration，NZTD）是兩件不同的事。依照紐西蘭海關的說明，所有入境紐西蘭的人都必須填寫 NZTD。`,
      },
      { h2: "8. 把轉機和中途停留混為一談" },
      {
        ul: [
          `經由紐西蘭轉機，只能在奧克蘭國際機場（Auckland International Airport）進行。`,
          `您必須留在機場的轉機區內。`,
          `轉機停留最長 24 小時。需要停留超過 24 小時者，不屬於轉機旅客。`,
        ],
      },
      { h2: "9. 忽略 12 個月的上限" },
      {
        p: `依照 Immigration New Zealand 的說明，12 個月內在紐西蘭停留最多 ${F.stayMaxInTwelveMonths} 個月。規劃下一趟旅程前，請先把過去的停留期間加總。此外，您必須擁有每月至少 ${F.fundsPerMonth} 的資金，若住宿費已預付則為每月 ${F.fundsPerMonthPrepaid}。`,
      },
      {
        note: `如果不確定上述任何一點是否影響您的旅程，請在出發前查看 Immigration New Zealand 的 NZeTA 頁面。`,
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
    nav: "NZeTA App",
    title: "官方 NZeTA App：功能與發行單位",
    description:
      "免費的 NZeTA App 由紐西蘭商業、創新與就業部（MBIE）發行。支援 iOS 與 Android，一次付款最多可申請 10 人，費用比網站便宜。",
    related: ["how-to-apply", "official-website", "children-and-infants", "common-mistakes"],
    blocks: [
      {
        p: `Immigration New Zealand 提供兩種申請 NZeTA 的方式：網站與行動 App。App 的發行單位是紐西蘭商業、創新與就業部（Ministry of Business, Innovation and Employment，MBIE），並將其說明為紐西蘭政府免費的官方 App。`,
      },
      { h2: "下載管道" },
      {
        ul: [
          `Apple App Store（iOS）：名稱為 NZeTA，開發者為 Ministry of Business, Innovation and Employment。`,
          `Google Play（Android）：開發者為 Ministry Of Business, Innovation & Employment，套件名稱為 nz.govt.mbie.eta。`,
          `兩個商店的連結都可以在 Immigration New Zealand 的 NZeTA 頁面找到。`,
        ],
      },
      {
        p: `App 可免費下載。申請以及包含國際觀光客保育與旅遊稅（International Visitor Conservation and Tourism Levy，IVL）在內的費用繳納，都在 App 內完成。`,
      },
      { h2: "App 的功能" },
      {
        ul: [
          `掃描您的護照，自動帶入個人資料。`,
          `掃描您的信用卡或簽帳金融卡進行付款。`,
          `可替家人或團體一次申請並支付最多 10 份 NZeTA。`,
          `MBIE 表示 App 是取得 NZeTA 最快的方式，申請時間不到 5 分鐘。`,
        ],
      },
      { h2: "為什麼選 App 而不是網站" },
      {
        p: `依照 Immigration New Zealand 的說明，App 比網站便宜，而且可以一次替最多 10 人申請。透過網站申請時，每個人都需要各自申請。Immigration New Zealand 標示的價格為「${F.feeApp} 起」。`,
      },
      { h2: "MBIE 公布的更新內容" },
      {
        ul: [
          `1.6.0 版（2025年10月26日）：自 2025年11月3日起，中國及太平洋島國論壇（Pacific Islands Forum）成員國的旅客，持有符合資格的澳洲簽證者，可申請從澳洲前往紐西蘭的 NZeTA。`,
          `1.7.8 版：改善了護照資料讀取畫面，並增加 Immigration New Zealand 如何蒐集與保存資料（特別是生物特徵資料）的說明。`,
        ],
      },
      {
        note: `申請狀態可在 Immigration New Zealand 的頁面 nzeta.immigration.govt.nz/check-status 查詢。`,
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
    nav: "官方網站",
    title: "NZeTA 官方網站與 App：如何辨別",
    description:
      "申請 NZeTA 的官方管道有兩個：Immigration New Zealand 的網站與其 App。應留意哪些網址，以及哪些頁面是官方的。",
    related: ["how-to-apply", "nzeta-app", "status-check", "traveller-declaration"],
    blocks: [
      {
        p: `Immigration New Zealand 建議透過官方網站或官方 App 申請 NZeTA。本頁列出這些管道的網址，讓您在輸入護照或信用卡資料之前，先確認自己所在的網站。`,
      },
      { h2: "官方管道" },
      {
        ul: [
          `資訊：immigration.govt.nz——NZeTA 頁面附有申請表與 App 的連結。`,
          `申請表：nzeta.immigration.govt.nz`,
          `狀態查詢：nzeta.immigration.govt.nz/check-status`,
          `App：App Store 上名為 NZeTA、開發者為 Ministry of Business, Innovation and Employment；Google Play 上套件名稱為 nz.govt.mbie.eta。`,
        ],
      },
      { h2: "官方價格" },
      {
        p: `Immigration New Zealand 標示的價格為「${F.feeApp} 起」，並說明 App 比網站便宜。申請費與規費如何組成，請參閱本站的費用頁面。`,
      },
      { h2: "旅行時會用到的其他官方網站" },
      {
        ul: [
          `紐西蘭旅客申報單（New Zealand Traveller Declaration，NZTD）：travellerdeclaration.govt.nz`,
          `紐西蘭海關（New Zealand Customs Service）：customs.govt.nz`,
        ],
      },
      {
        p: `依照紐西蘭海關的說明，所有入境紐西蘭的人都必須提出申報，而且申報是免費的。`,
      },
      {
        note: `本網站為獨立的資訊指南，不受理任何申請或付款。NZeTA 的申請只能透過上述官方網站與 App 提出。`,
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
    nav: "最新消息",
    title: "NZeTA 與邊境最新消息：根據官方資料、附日期的變更",
    description:
      "影響紐西蘭訪客的 NZeTA、eGate 與機場交通變更——每一項都附上日期與官方出處。",
    related: ["egate-new-zealand", "what-is-nzeta", "public-transport", "nzeta-app"],
    blocks: [
      {
        p: `本頁依時間由新到舊，列出我們在紐西蘭政府與交通機構官方網頁上確認過的變更。這份清單並不完整：只收錄能在官方網頁上確認的內容。`,
      },
      { h2: "2026年11月23日——基督城 Metro 停止接受 Metrocard 與現金" },
      {
        p: `基督城的 Metro 公車目前仍接受 Metrocard 與現金，但根據基督城機場的說明，兩者將於 2026年11月23日廢止。自該日起，搭乘 Metro 將無法再以 Metrocard 或現金付款。Metro 目前以 Motu Move 處理付款與票券。`,
      },
      {
        source: {
          label: "Christchurch Airport — Public transport",
          url: "https://www.christchurchairport.co.nz/travellers/parking-and-transport/public-transport/",
        },
      },
      { h2: "至 2027年9月——更換 eGate 設備" },
      {
        p: `紐西蘭海關正在全國更換 eGate，預計至 2027年9月完成，並表示期間等候時間可能比平常更長。海關強烈建議在此期間出境的旅客，為出境手續與通關預留充裕的時間。`,
      },
      {
        source: {
          label: "New Zealand Customs Service — eGate",
          url: "https://www.customs.govt.nz/travel-to-and-from-new-zealand/travel-by-air/egate",
        },
      },
      { h2: "2025年11月3日——中國及太平洋島國論壇國民自澳洲出發可申請 NZeTA" },
      {
        p: `持有符合資格的澳洲簽證、從澳洲前往紐西蘭的中國或太平洋島國論壇（Pacific Islands Forum）成員國國民，可以申請 NZeTA。根據 MBIE 公布的 NZeTA App 1.6.0 版更新說明，此規定適用於 2025年11月3日起的旅行。哪些澳洲簽證符合資格由 Immigration New Zealand 決定，申請前請先查看其 NZeTA 頁面。這項變更對持台灣護照的旅客沒有影響。`,
      },
      { source: INZ_NZETA },
      { source: { label: "Apple App Store — NZeTA (version history)", url: "https://apps.apple.com/nz/app/nzeta/id1470900142" } },
      { h2: "2025年10月13日——eGate 新增 11 個國家與地區，台灣列入其中" },
      {
        p: `海關開放阿根廷、巴西、智利、墨西哥、香港、馬來西亞、台灣、泰國、菲律賓、塞席爾與聖馬利諾的護照持有人使用 eGate。也就是說，自 2025年10月13日起，持台灣護照的旅客可在入境與出境時使用紐西蘭的 eGate。`,
      },
      {
        source: {
          label: "New Zealand Customs Service — Eleven more countries and territories now eligible to use eGates",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/eleven-more-countries-and-territories-now-eligible-to-use-egates",
        },
      },
      { h2: "2025年5月——eGate 新增 11 個國家與地區" },
      {
        p: `海關將安道爾、冰島、列支敦斯登、摩納哥、挪威、梵蒂岡、澳門、阿曼、科威特、巴林與阿拉伯聯合大公國加入 eGate 適用名單。`,
      },
      {
        source: {
          label: "New Zealand Customs Service — Customs opens eGates to 11 more countries and territories",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/customs-opens-egates-to-11-more-countries-and-territories",
        },
      },
      { h2: "2024年9月23日——eGate 開放給歐盟全部 27 個會員國" },
      {
        p: `自 2024年9月23日起，歐洲聯盟全部 27 個會員國的電子護照持有人，可在入境與出境時使用紐西蘭的 eGate。台灣不屬於歐盟，台灣護照是在上述 2025年10月13日的擴大中列入。`,
      },
      {
        source: {
          label: "New Zealand Customs Service — Customs opens eGates for all European Union member states",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/customs-opens-egates-for-all-european-union-member-states",
        },
      },
      { h2: `2024年5月27日——eGate 最低年齡由 12 歲降為 ${F.egateMinAge} 歲` },
      {
        p: `海關將 eGate 的最低使用年齡由 12 歲降為 ${F.egateMinAge} 歲，並新增 6 個適用國家。`,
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
