import { FACTS as F } from "./_schema";
import type { LangPage } from "./_schema";

/*
 * 繁體中文（台灣・/zh-tw/）の入国後実用ページ（英語 data/pages-practical.ts に対応・de-practical.ts の構成を踏襲）。
 * ファクト＝~/projects/nz-entry-facts-2026-10-12.md
 *
 * ⚠️ 英語版・ファクトシートに無い事実は足さない。数値は F 経由。
 * ⚠️ 滞在は台湾旅券なら3か月（6か月は英国旅券のみ）。
 * ⚠️ 台湾の運転免許が「英語表記」に当たるか・IDP の扱いは未確認 → 断定しない。
 * ⚠️ 台湾のプラグ形状・電圧は未確認 → 書かない（240V表示の確認と Type I アダプターだけ）。
 * ⚠️ eGate：台湾は 2025年10月に追加された11の国・地域の1つ（英語 news ページ）。
 */
/* 2026-10-12 に公式で確認したページ群（表示の確認日） */
const CHECKED = "2026年10月12日";
/* 2026-11-15 に公式で確認したページ（major-airports / public-transport） */
const CHECKED_NOV = "2026年11月15日";

const RAW: LangPage[] = [
  /* ── Hub ── */
  {
    slug: "arriving-in-new-zealand",
    enSlug: "arriving-in-new-zealand",
    nav: "抵達紐西蘭",
    title: "抵達紐西蘭：取得 NZeTA 之後的實用指南",
    description:
      "NZeTA 只決定您能否登機。落地之後需要知道的 eGate、生物安全、金錢、開車、手機、醫療與國定假日，在此一次整理。",
    related: ["traveller-declaration", "biosecurity", "egate-new-zealand"],
    blocks: [
      {
        p: `NZeTA 只決定您能否登機。飛機落地之後，適用的是另一套規則——從入境審查、生物安全檢查，到開車、金錢與醫療。以下每一頁的內容，都已與紐西蘭主管機關公布的資料核對。`,
      },
      { h2: "入境關口" },
      {
        links: [
          { href: "/zh-tw/traveller-declaration/", label: "入境申報（NZTD）" },
          { href: "/zh-tw/egate-new-zealand/", label: "入境時使用 eGate" },
          { href: "/zh-tw/biosecurity/", label: "生物安全" },
          { href: "/zh-tw/customs-allowances/", label: "免稅額度" },
          { href: "/zh-tw/medicines/", label: "攜帶藥品" },
        ],
      },
      { h2: "停留期間" },
      {
        links: [
          { href: "/zh-tw/airport-security-liquids/", label: "手提行李的液體" },
          { href: "/zh-tw/money-and-tipping/", label: "金錢、刷卡與小費" },
          { href: "/zh-tw/gst-refund-for-visitors/", label: "沒有 GST 退稅" },
          { href: "/zh-tw/phones-and-sim-cards/", label: "手機與 SIM 卡" },
          { href: "/zh-tw/power-plugs/", label: "插座與電壓" },
          { href: "/zh-tw/public-holidays/", label: "2026–2027 國定假日" },
          { href: "/zh-tw/emergency-and-safety/", label: "緊急電話與安全" },
          { href: "/zh-tw/healthcare-for-visitors/", label: "醫療與 ACC" },
          { href: "/zh-tw/driving-in-new-zealand/", label: "在紐西蘭開車" },
          { href: "/zh-tw/smoking-and-alcohol/", label: "吸菸、電子菸與酒類" },
          { href: "/zh-tw/major-airports/", label: "國際機場" },
          { href: "/zh-tw/public-transport/", label: "大眾運輸" },
        ],
      },
    ],
  },

  /* ── eGate ── */
  {
    slug: "egate-new-zealand",
    enSlug: "egate-new-zealand",
    nav: "入境時使用 eGate",
    title: `紐西蘭 eGate：年滿 ${F.egateMinAge} 歲，持台灣護照也可使用`,
    description: `奧克蘭、威靈頓、基督城與皇后鎮設有 eGate：適用 ${F.egateCountries} 個國家與地區的電子護照，年滿 ${F.egateMinAge} 歲。入境申報 NZTD 仍須填寫。`,
    related: ["traveller-declaration", "biosecurity", "airport-security-liquids"],
    blocks: [
      {
        p: `紐西蘭海關（New Zealand Customs）在奧克蘭、威靈頓、基督城與皇后鎮四座機場設有自動查驗通道（eGate），入境與出境皆可使用。閘門會讀取您的電子護照，並以生物辨識比對您的臉部與護照照片。`,
      },
      { h2: "誰可以使用 eGate" },
      {
        ul: [
          `須年滿 ${F.egateMinAge} 歲。`,
          `須持有 ${F.egateCountries} 個適用國家與地區之一所核發的電子護照（封面印有晶片標誌）。`,
          `台灣在名單之內——台灣是紐西蘭海關於 2025 年 10 月新增的 11 個國家與地區之一。英國、愛爾蘭、美國、加拿大、澳洲、日本與韓國等也在名單上。`,
          `攜帶未滿 10 歲兒童的家庭，會被引導至有查驗人員的櫃檯。`,
        ],
      },
      {
        note: `NZeTA 與 eGate 是兩回事。NZeTA 讓您能夠登機；eGate 只是抵達後查驗護照的方式。符合其中一項，並不代表另一項也會符合。`,
      },
      { h2: "入境申報仍須填寫" },
      {
        p: `所有入境旅客都必須在通過護照查驗之前填寫紐西蘭旅客申報（New Zealand Traveller Declaration，NZTD），使用 eGate 的旅客也不例外。申報免費。申報資料會與您的護照連結，在閘門掃描護照時自動核對，因此不必列印。`,
      },
      { h2: "在閘門前" },
      {
        ul: [
          `請先備妥護照以便掃描。`,
          `請取下會遮住部分臉部的帽子、圍巾或面紗。`,
          `如果護照照片上也戴著眼鏡，且鏡框較細，可以不必取下眼鏡。`,
          `出境時，請備妥護照與登機證。`,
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
          label: "New Zealand Customs Service — eleven more countries and territories now eligible to use eGates (Oct 2025)",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/eleven-more-countries-and-territories-now-eligible-to-use-egates",
        },
      },
    ],
    faq: [
      {
        q: "持台灣護照可以使用 eGate 嗎？",
        a: `可以。台灣列在紐西蘭海關的 eGate 適用名單上（2025 年 10 月新增），前提是您持有電子護照且年滿 ${F.egateMinAge} 歲。`,
      },
      {
        q: "使用 eGate 也需要填入境申報嗎？",
        a: "需要。所有旅客都必須在護照查驗前填寫 NZTD。在 eGate 掃描護照時，系統會自動核對。",
      },
      {
        q: "8 歲的孩子可以使用 eGate 嗎？",
        a: `不行。最低年齡為 ${F.egateMinAge} 歲，攜帶未滿 10 歲兒童的家庭會被引導至有查驗人員的櫃檯。`,
      },
    ],
  },

  /* ── 液體 ── */
  {
    slug: "airport-security-liquids",
    enSlug: "airport-security-liquids",
    nav: "手提行李的液體",
    title: `紐西蘭手提行李液體規定：每瓶 ${F.liquidsContainerMl} ml，僅限國際航班`,
    description: `從紐西蘭出發的國際航班：手提行李中的液體須裝在 ${F.liquidsContainerMl} ml 以下的容器，放進一個 ${F.liquidsBagLitres} 公升的夾鏈袋。國內線沒有限制。`,
    related: ["transit", "egate-new-zealand", "biosecurity"],
    blocks: [
      {
        p: `紐西蘭機場的安全檢查由航空保安局（Aviation Security Service，AvSec）負責。其對粉末、液體、噴霧與凝膠的規定，適用於國際航班的手提行李——不適用於國內航班，也不適用於託運行李。`,
      },
      { h2: "國際航班：限制內容" },
      {
        ul: [
          `每個容器的容量不得超過 ${F.liquidsContainerMl} ml——看的是容器大小，而不是裡面還剩多少。`,
          `所有容器必須能放進一個 ${F.liquidsBagCm} × ${F.liquidsBagCm} 公分的可重複封口塑膠袋（約 ${F.liquidsBagLitres} 公升）。`,
          `容器上同時標示毫升與公克時，以毫升為準。`,
          `噴霧罐須蓋上蓋子或有鎖定裝置。`,
          `超過上述規格的物品，請放入託運行李。`,
        ],
      },
      { h2: "粉末另有限制" },
      {
        p: `紐西蘭另外限制無機粉末（例如部分化妝品或沐浴鹽），每人以 ${F.powdersMl} ml 或 ${F.powdersMl} g 為限——大約是一罐飲料的量。粉末不必放進塑膠袋。`,
      },
      { h2: "例外" },
      {
        ul: [
          `飛行途中需要使用的處方藥：須為原包裝、以您的姓名開立（與旅行證件相同），若需求不明顯，須附醫師證明。`,
          `幼兒所需的食物、飲料、嬰兒配方奶、牛奶與嬰兒副食品，以航程合理所需的份量為限。`,
          `特殊飲食用品，須附醫師證明。`,
          `在紐西蘭通過安檢後購買的免稅商品。`,
        ],
      },
      {
        note: `冷凍食品若在室溫下會變成液體或可塗抹的狀態，仍視為液體。如果您的行程還會經過其他國家，AvSec 建議您確認沿途每座機場的規定——在紐西蘭購買的免稅品也一樣。`,
      },
      { h2: "國內航班" },
      {
        p: `紐西蘭境內航班對液體沒有限制，藥品也可以不受限制地攜帶。部分座位數未滿 90 席的區域航班，甚至完全沒有安全檢查。`,
      },
      {
        p: `AvSec 建議，國內航班請於起飛前 90 分鐘、國際航班請於起飛前三小時抵達機場。`,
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
        q: "紐西蘭國內航班有液體限制嗎？",
        a: "沒有。AvSec 的限制只適用於國際航班的手提行李。",
      },
      {
        q: "可以帶嬰兒奶通過安檢嗎？",
        a: "可以。幼兒所需的嬰兒配方奶、牛奶、副食品與飲料，在航程合理所需的份量內，不受上述限制。",
      },
      {
        q: "只剩一半的 200 ml 瓶子可以帶嗎？",
        a: `不行。判斷標準是容器大小——超過 ${F.liquidsContainerMl} ml 的容器，即使裡面所剩不多，也會被拒絕。`,
      },
    ],
  },

  /* ── 金錢 ── */
  {
    slug: "money-and-tipping",
    enSlug: "money-and-tipping",
    nav: "金錢、刷卡與小費",
    title: "紐西蘭的金錢：現金、刷卡、GST 與小費",
    description: `以紐西蘭元付款。標價須含 ${F.gstRate} GST 或明確註明未含，小費並非慣例，攜帶 ${F.customsCashThreshold} 以上現金須申報。`,
    related: ["gst-refund-for-visitors", "cost", "traveller-declaration"],
    blocks: [
      {
        p: `紐西蘭的貨幣是紐西蘭元（NZD）。最普遍接受的是 Visa 與 Mastercard，大城市的許多商店也接受 Apple Pay。旅行支票已不再受理。`,
      },
      { h2: "紙鈔、硬幣與四捨五入" },
      {
        ul: [
          `紙鈔：5、10、20、50 與 100 元。`,
          `硬幣：10、20、50 分，以及 1 元與 2 元——沒有 1 分、2 分或 5 分硬幣。`,
          `以現金付款時金額會進位或捨去：多數商店會將尾數 1–4 分的金額捨去、尾數 6–9 分的金額進位。尾數 5 分如何處理，由各商店決定。`,
        ],
      },
      { h2: `GST 為 ${F.gstRate}` },
      {
        p: `商品與服務須課徵 ${F.gstRate} 的商品及服務稅（Goods and Services Tax，GST）。依商業委員會（Commerce Commission）的說明，標價必須含 GST，或清楚標示未含 GST。您可以合理期待結帳金額與貨架上的標價相同；僅在小字中註明「另加 GST」，通常並不足夠。`,
      },
      {
        note: `旅客在出境時無法申請退還 GST。若想在較大筆的消費中免付 GST，必須在購買當下處理——請參閱 GST 退稅一頁。`,
      },
      { h2: "刷卡手續費" },
      {
        p: `部分商店會對刷卡付款加收手續費。若有加收，必須清楚標示——貼在刷卡機旁的告示，或顯示在網路購物車中。商家應至少提供一種不加收手續費的付款方式；在實體店面，通常是將簽帳金融卡插卡或刷卡，而不是感應付款。`,
      },
      { h2: "小費" },
      {
        p: `在紐西蘭，小費並非必要，在餐廳和酒吧也一樣。飯店與餐廳不會在帳單上加收服務費。若想為良好的服務給小費，完全由您決定。`,
      },
      { h2: `現金 ${F.customsCashThreshold} 以上` },
      {
        p: `攜帶 ${F.customsCashThreshold} 以上的現金（或等值外幣）時，入境與出境都必須向海關申報。出境時以邊境現金申報書（Border Cash Report）申報，可使用紙本，或於出發前 72 小時內線上申報。`,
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
        q: "在紐西蘭需要給小費嗎？",
        a: "不需要。依紐西蘭旅遊局（Tourism New Zealand）的說明，即使在餐廳和酒吧，小費也不是必要的，帳單上也不會有服務費。",
      },
      {
        q: "標價有含稅嗎？",
        a: `通常有。標價必須含 ${F.gstRate} 的 GST，或清楚標示未含。`,
      },
      {
        q: "可以帶多少現金入境紐西蘭？",
        a: `沒有上限，但攜帶 ${F.customsCashThreshold} 以上（或等值外幣）時，入境與出境都必須向海關申報。`,
      },
    ],
  },

  /* ── GST 退税 ── */
  {
    slug: "gst-refund-for-visitors",
    enSlug: "gst-refund-for-visitors",
    nav: "沒有 GST 退稅",
    title: "旅客在紐西蘭可以退 GST 嗎？沒有退稅制度——可行的做法在這裡",
    description: `紐西蘭不退還旅客已付的 GST。${F.gstRate} 的稅只能在購買時避開：免稅店、寄送海外，或在管制區取貨。`,
    related: ["money-and-tipping", "airport-security-liquids", "traveller-declaration"],
    blocks: [
      {
        p: `許多國家會為出境旅客退還營業稅，紐西蘭則不會。紐西蘭海關說得很明確：在紐西蘭購買的商品，沒有 GST 退稅。機場沒有退稅櫃檯，事後也沒有可申請的表格。`,
      },
      { h2: "如何以不含 GST 的方式購物" },
      {
        p: `GST 只能在購買當下就安排好才能避開。海關列出三種方式：`,
      },
      {
        ul: [
          `在免稅店購買。`,
          `請商家將商品寄送到海外。`,
          `請商家將商品送到管制區內——例如國際航廈中、通過海關與安檢之後的取貨處——讓您在出境時領取。`,
        ],
      },
      {
        p: `稅務局（Inland Revenue）將這類銷售視為 GST 零稅率（zero-rated）：商家將商品寄往海外，或送到機場讓您在出境時領取。付款前請先詢問商店是否提供這種方式——並非每家商店都有。`,
      },
      {
        note: `以這種方式購買的商品，會隨您離開紐西蘭或被寄往海外。回國時，仍可能依當地的免稅額度被課徵關稅或稅金。`,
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
        q: "可以在奧克蘭機場退 GST 嗎？",
        a: "不行。紐西蘭沒有針對旅客的 GST 退稅制度。GST 只能在購買時避開——透過免稅店、由商家寄送海外，或送到管制區取貨。",
      },
      {
        q: "免稅店的價格已經不含 GST 了嗎？",
        a: "免稅店對出境國際旅客的銷售屬於 GST 零稅率（zero-rated）——因此店內是以不含 GST 的價格銷售。",
      },
    ],
  },

  /* ── 手機 ── */
  {
    slug: "phones-and-sim-cards",
    enSlug: "phones-and-sim-cards",
    nav: "手機與 SIM 卡",
    title: "在紐西蘭使用手機：SIM 卡、訊號涵蓋與 Wi-Fi",
    description: `要使用當地網路，需要紐西蘭的 SIM 卡。城市訊號良好，鄉間有死角。撥打 ${F.emergencyNumber} 即使沒有餘額也免費。`,
    related: ["emergency-and-safety", "driving-in-new-zealand", "power-plugs"],
    blocks: [
      {
        p: `紐西蘭旅遊局的建議很簡單：若想用外國手機在紐西蘭的網路上通話與使用行動數據，請向當地電信業者購買 SIM 卡——建議使用預付方案。`,
      },
      { h2: "購買之前" },
      {
        ul: [
          `如果您打算使用台灣的 SIM 卡漫遊，請在出發前向您的電信業者確認費用——漫遊費用由您的業者決定，而不是紐西蘭。`,
          `預付方案的差異主要在數據流量；請直接在各業者的網站比較方案內容。`,
        ],
      },
      { h2: "訊號涵蓋" },
      {
        p: `大城市與市鎮的行動訊號良好，也有 5G。在此之外，訊號品質差異很大，部分鄉村與偏遠地區完全收不到訊號。在野外，請不要依賴手機求援。`,
      },
      { h2: "免費 Wi-Fi" },
      {
        p: `主要機場與部分區域機場的航廈提供免費 Wi-Fi，全國各地的公共圖書館也有。`,
      },
      { h2: "緊急電話" },
      {
        p: `撥打 ${F.emergencyNumber} 免費，手機沒有餘額也能撥通。在紐西蘭用手機撥打 112，也會轉接到 ${F.emergencyNumber}。`,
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
        q: "在紐西蘭可以撥打 112 嗎？",
        a: `可以。依紐西蘭警方的說明，在紐西蘭用手機撥打 112，會轉接到 ${F.emergencyNumber}。`,
      },
      {
        q: "登山步道上有訊號嗎？",
        a: "經常沒有。部分鄉村與偏遠地區沒有訊號涵蓋。在野外，請攜帶個人定位信標（Personal Locator Beacon），不要只依賴手機。",
      },
    ],
  },

  /* ── 插座 ── */
  {
    slug: "power-plugs",
    enSlug: "power-plugs",
    nav: "插座與電壓",
    title: `紐西蘭的插座：I 型，${F.voltage} ${F.frequency}`,
    description: `紐西蘭使用兩支扁腳斜插的 I 型插頭，電源為 ${F.voltage}、${F.frequency}。插電前，請確認充電器可支援到 240V。`,
    related: ["phones-and-sim-cards", "money-and-tipping", "what-is-nzeta"],
    blocks: [
      {
        p: `紐西蘭使用 I 型插頭——與澳洲及許多太平洋島國相同。插頭有三支扁腳：兩支斜放成倒 V 字形，下方一支垂直。電源電壓為 ${F.voltage}，頻率 ${F.frequency}。`,
      },
      { h2: "轉接頭還是變壓器？" },
      {
        ul: [
          `轉接頭只改變插頭形狀。只要您的電器不是 I 型插頭，就需要轉接頭。`,
          `變壓器會改變電壓。只有在電器不支援紐西蘭的電壓時才需要。`,
          `請查看電器或充電器上的標示：紐西蘭旅遊局建議確認標示上是否清楚寫明可安全使用到 240 伏特。`,
          `如果沒有——例如部分為美國、加拿大或日本等電壓較低的國家所設計的電器——就還需要變壓器。`,
        ],
      },
      {
        note: `許多飯店與汽車旅館的浴室裡有 110V 插座。它只供電動刮鬍刀使用（設計容量為 20 瓦）——請勿插其他電器。`,
      },
      {
        p: `在紐西蘭販售的電器，必須適用一般 ${F.voltage} ${F.frequency} 的電網，並有相應標示。`,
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
        q: "在台灣用的充電器可以直接在紐西蘭使用嗎？",
        a: "如果充電器上標示可支援到 240V，電壓就沒有問題。插頭若不是 I 型，則需要轉接頭。",
      },
      {
        q: "澳洲的插頭在紐西蘭能用嗎？",
        a: "可以。兩國都使用 I 型插頭。",
      },
    ],
  },

  /* ── 國定假日 ── */
  {
    slug: "public-holidays",
    enSlug: "public-holidays",
    nav: "2026–2027 國定假日",
    title: "紐西蘭 2026 年與 2027 年國定假日（以及商店何時休息）",
    description:
      "紐西蘭 2026 年與 2027 年的法定假日、各地區的週年紀念日（Anniversary Day），以及幾乎所有商店都休息的三天半。",
    related: ["length-of-stay", "money-and-tipping", "driving-in-new-zealand"],
    blocks: [
      {
        p: `以下日期為紐西蘭就業局（Employment New Zealand）公布的國定假日。假日若適逢週末，常會順延到下一個星期一補假（稱為「Mondayisation」）。`,
      },
      { h2: "2026 年" },
      {
        ul: [
          `元旦（New Year's Day）——1 月 1 日（星期四）；元旦翌日——1 月 2 日（星期五）`,
          `懷唐伊日（Waitangi Day）——2 月 6 日（星期五）`,
          `耶穌受難日（Good Friday）——4 月 3 日；復活節星期一（Easter Monday）——4 月 6 日`,
          `澳紐軍團紀念日（Anzac Day）——4 月 25 日（星期六）（多數受僱者於 4 月 27 日星期一補假）`,
          `國王誕辰（King's Birthday）——6 月 1 日（星期一）`,
          `毛利新年（Matariki）——7 月 10 日（星期五）`,
          `勞動節（Labour Day）——10 月 26 日（星期一）`,
          `聖誕節（Christmas Day）——12 月 25 日（星期五）；節禮日（Boxing Day）——12 月 26 日（星期六）（多數受僱者於 12 月 28 日星期一補假）`,
        ],
      },
      { h2: "2027 年" },
      {
        ul: [
          `元旦——1 月 1 日（星期五）；元旦翌日——1 月 2 日（星期六）（補假 1 月 4 日星期一）`,
          `懷唐伊日——2 月 6 日（星期六）（補假 2 月 8 日星期一）`,
          `耶穌受難日——3 月 26 日；復活節星期一——3 月 29 日`,
          `澳紐軍團紀念日——4 月 25 日（星期日）（補假 4 月 26 日星期一）`,
          `國王誕辰——6 月 7 日（星期一）`,
          `毛利新年——6 月 25 日（星期五）`,
          `勞動節——10 月 25 日（星期一）`,
          `聖誕節——12 月 25 日（星期六）（補假 12 月 27 日星期一）；節禮日——12 月 26 日（星期日）（補假 12 月 28 日星期二）`,
        ],
      },
      {
        note: `紐西蘭就業局 2027 年的表格將澳紐軍團紀念日寫為「Saturday 25 April」。但 2027 年 4 月 25 日其實是星期日；4 月 26 日星期一的補假不受影響。`,
      },
      { h2: "各地區的週年紀念日" },
      {
        p: `每個地區另有自己的週年紀念日（Anniversary Day），通常定在最接近歷史日期的星期一。例如：`,
      },
      {
        ul: [
          `威靈頓——2026 年 1 月 19 日（星期一）／2027 年 1 月 25 日（星期一）`,
          `奧克蘭——2026 年 1 月 26 日（星期一）／2027 年 2 月 1 日（星期一）`,
          `奧塔哥（Otago）——2026 年 3 月 23 日（星期一）／2027 年 3 月 22 日（星期一）`,
          `坎特伯里（Canterbury）——2026 年 11 月 13 日（星期五）／2027 年 11 月 12 日（星期五）（Christchurch Show Day）`,
        ],
      },
      {
        p: `紐西蘭就業局提醒，地區假日清單可能有誤，當地的地方政府（Council）才是最可靠的資訊來源。`,
      },
      { h2: "幾乎所有商店都休息的日子" },
      {
        ul: [
          `聖誕節`,
          `耶穌受難日`,
          `復活節星期日（不是國定假日，但商店須休息——部分 Council 允許當地商店營業）`,
          `澳紐軍團紀念日下午 1 點前`,
        ],
      },
      {
        p: `在這些日子，仍有部分商店可以營業，例如販售食品與飲料或即食餐點的商店。皇后鎮、陶波（Taupō）等部分觀光地區另有例外規定。`,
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
        q: "毛利新年（Matariki）是哪一天？",
        a: "2026 年 7 月 10 日（星期五），以及 2027 年 6 月 25 日（星期五）。",
      },
      {
        q: "紐西蘭的商店在聖誕節有營業嗎？",
        a: "幾乎所有商店在聖誕節、耶穌受難日、復活節星期日，以及澳紐軍團紀念日上午都必須休息。販售食品與飲料的商店，以及部分觀光地區則有例外。",
      },
    ],
  },

  /* ── 緊急 ── */
  {
    slug: "emergency-and-safety",
    enSlug: "emergency-and-safety",
    nav: "緊急電話與安全",
    title: `紐西蘭緊急電話：${F.emergencyNumber}、${F.policeNonEmergency} 與戶外安全`,
    description: `${F.emergencyNumber} 可聯絡警察、消防與救護，${F.policeNonEmergency} 是非緊急的警察專線。遇到地震、海嘯，以及健行前該做的事。`,
    related: ["healthcare-for-visitors", "phones-and-sim-cards", "driving-in-new-zealand"],
    blocks: [
      { h2: "重要電話" },
      {
        ul: [
          `${F.emergencyNumber}——警察、消防或救護。免費，手機沒有餘額也能撥通。用手機撥打 112 也會轉接到 ${F.emergencyNumber}。`,
          `${F.policeNonEmergency}——非緊急情況的警察專線，24 小時服務（也可線上通報）。`,
          `${F.roadIncidentMobile}——緊急但不危及生命的道路事件，可用手機免費撥打（市話不可）。`,
          `Healthline ${F.healthline}——24 小時免費健康諮詢，提供口譯服務。`,
        ],
      },
      {
        p: `如果您不確定是否屬於真正的緊急情況，但感到擔心，紐西蘭警方的建議是：撥打 ${F.emergencyNumber}，向勤務中心詢問。`,
      },
      { h2: "地震：趴下、掩護、穩住（Drop, Cover, Hold）" },
      {
        p: `紐西蘭全境都有地震風險。發生地震時：雙手雙膝著地，保護頭部與頸部（如果幾步之內有堅固的桌子，就躲到桌下），並抓牢直到搖晃停止。不要往外跑，也不要站在門框下。`,
      },
      { h2: "海嘯：搖得久或搖得強，立刻離開（Long or Strong, Get Gone）" },
      {
        p: `任何海岸都可能受到影響。如果您在海岸附近，而地震持續超過一分鐘，或搖晃強烈到難以站穩，請立即前往高處，或盡可能往內陸移動——盡量步行或騎自行車。不要等待官方警報，也絕對不要前往觀看海嘯。`,
      },
      { h2: "緊急行動警報（Emergency Mobile Alerts）" },
      {
        p: `主管機關可以向受影響地區內的手機發送警報。警報會伴隨響亮的警示音；請暫停手邊的事，依指示行動。不需要事先登記。2017 年以後購買的手機大多能接收警報。`,
      },
      { h2: "健行之前" },
      {
        ul: [
          `選擇符合自身體能與經驗的路線，並確認天氣——山區天氣變化很快。`,
          `攜帶保暖衣物與額外的食物。`,
          `將行程告知可信任的人，並約定一個時間點：若屆時您還沒回來，就請對方通報求援。`,
          `攜帶求救的工具。手機訊號並不完整；個人定位信標（Personal Locator Beacon，PLB）在手機收不到訊號的地方也能運作。PLB 可以租借，部分保育部（Department of Conservation）遊客中心也有提供。`,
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
        q: "紐西蘭的緊急電話是幾號？",
        a: `${F.emergencyNumber}。可聯絡警察、消防與救護，免費撥打，手機沒有餘額也能撥通。用手機撥打 112 會轉接到 ${F.emergencyNumber}。`,
      },
      {
        q: "在海灘感覺到強烈地震時該怎麼做？",
        a: "先趴下、掩護、穩住，直到搖晃停止——然後立即前往高處或往內陸移動。搖得久或搖得強的地震，本身就是海嘯警報。",
      },
    ],
  },

  /* ── 醫療 ── */
  {
    slug: "healthcare-for-visitors",
    enSlug: "healthcare-for-visitors",
    nav: "醫療與 ACC",
    title: "旅客在紐西蘭就醫：ACC、費用與保險",
    description:
      "ACC 可能給付旅客的意外傷害，但不包括疾病。紐西蘭只與英國和澳洲簽有醫療協定，台灣不在其中。",
    related: ["emergency-and-safety", "phones-and-sim-cards", "length-of-stay"],
    blocks: [
      {
        p: `對大多數旅客來說，紐西蘭的公共醫療並不免費。您要支付多少，取決於兩個不同的問題：是否因意外而受傷，以及是否具有享受公費醫療的資格。`,
      },
      { h2: "意外：ACC" },
      {
        p: `紐西蘭設有不論過失的意外傷害補償制度，由意外事故賠償公司（Accident Compensation Corporation，ACC）負責。無論居留身分為何，ACC 都可能給付意外傷害的治療費用——旅客也包括在內。是否提出申請由您的醫師或醫院決定；您會在接受治療時填寫申請表，ACC 必須核准申請後才會給付。`,
      },
      {
        note: `ACC 適用於意外造成的傷害，並不是健康保險：疾病不屬於意外，即使是受傷，ACC 也不會給付所有費用。依政府的說明，您可能需要自行負擔部分費用。`,
      },
      { h2: "生病：通常須自費" },
      {
        p: `沒有公費醫療資格的旅客，仍可使用公共醫療服務，但通常須自行付費。家庭醫師診所（GP）是民營機構，自訂收費，對未登記的病患通常收取較高的費用（「casual rate」）。只有具公費醫療資格的人才能登記。看診前請先詢問費用。`,
      },
      { h2: "醫療協定僅限英國與澳洲" },
      {
        ul: [
          `英國：通常居住在英國的英國公民，對於抵達後發生或惡化的病症，可依與紐西蘭人相同的條件及時接受治療。具英國永久居留權但非英國公民者不適用。`,
          `澳洲：短期造訪的澳洲人可接受立即必要的治療，包括住院與補助藥品——但不包括補助的家醫門診，也不包括免費救護車運送。`,
          `與其他國家或地區都沒有協定——台灣也不在其中。`,
        ],
      },
      {
        p: `紐西蘭衛生局（Health New Zealand）提醒，兩項協定都不是全額保障，且自 2026 年 12 月 1 日起，具公費醫療資格的對象將有所變更。`,
      },
      { h2: "旅遊保險" },
      {
        p: `紐西蘭政府強烈建議旅客投保涵蓋完整醫療保障的綜合旅遊保險——尤其是沒有公費醫療資格的人。由於紐西蘭與台灣之間沒有醫療協定，持台灣護照的旅客正屬於這種情況。`,
      },
      { h2: "尋求協助" },
      {
        ul: [
          `緊急情況：${F.emergencyNumber}`,
          `Healthline：${F.healthline}——24 小時免費諮詢，提供口譯。也可以告訴您附近的家醫急診或藥局。`,
          `威靈頓地區的救護車出勤免費；其他地區的部分出勤，St John 會收費。`,
          `較大的市鎮設有夜間或假日營業的藥局。`,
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
        q: "觀光客也能獲得 ACC 給付嗎？",
        a: "無論居留身分為何，只要 ACC 核准申請，就可能給付意外傷害的治療費用。ACC 不給付疾病，部分費用也可能需要自行負擔。",
      },
      {
        q: "持台灣護照的旅客就醫免費嗎？",
        a: "不免費。紐西蘭只與英國和澳洲簽有醫療協定，其他旅客通常須自費——因此政府建議投保含完整醫療保障的旅遊保險。",
      },
    ],
  },

  /* ── 開車 ── */
  {
    slug: "driving-in-new-zealand",
    enSlug: "driving-in-new-zealand",
    nav: "在紐西蘭開車",
    title: "持外國駕照在紐西蘭開車：旅客需要知道的事",
    description:
      "靠左行駛，隨身攜帶駕照；駕照若非英文，須另備翻譯或國際駕照（IDP）。酒駕標準與 2026 年 11 月的規定變更。",
    related: ["emergency-and-safety", "length-of-stay", "smoking-and-alcohol", "phones-and-sim-cards"],
    blocks: [
      {
        p: `旅客可以持外國駕照在紐西蘭開車，前提是駕照目前有效，且您在紐西蘭沒有被吊銷或暫停駕駛資格。這與 NZeTA 無關——NZeTA 既不能取代駕照，也不會限制駕照的使用。`,
      },
      { h2: "外國駕照可使用多久" },
      {
        ul: [
          `至 2026 年 10 月 31 日：持外國小客車駕照，自最近一次入境起最長 18 個月；機車或大貨車駕照為 12 個月。`,
          `自 2026 年 11 月 1 日起：小客車駕照的期限縮短為自最近一次入境日起 12 個月。`,
          `若您是在 2024 年 11 月 1 日至 2026 年 10 月 31 日之間入境，仍適用 18 個月的期限。`,
        ],
      },
      {
        p: `持台灣護照的旅客，每次入境最長可停留 ${F.stayMonths} 個月（${F.stayUkMonths} 個月僅適用於英國護照）。因此，上述期限只有在您以其他簽證停留更久時才有實際影響。`,
      },
      { h2: "如果您的駕照不是英文" },
      {
        p: `您必須另外攜帶正確的英文翻譯或國際駕照（IDP），並且一律隨身攜帶原本的駕照。翻譯必須來自紐西蘭交通局（NZ Transport Agency，NZTA）認可的翻譯服務、大使館、領事館或高級專員公署，或核發您駕照的機關。依聯合國道路交通公約核發的 IDP 可視為翻譯；小客車駕照的 IDP 須在有效期內，或過期未滿六個月。`,
      },
      {
        note: `如果您打算租車，NZTA 建議在簽約前先向租車公司確認，您的駕照能否駕駛想租的車輛。最低年齡等租車條件由各公司自行規定。`,
      },
      { h2: "旅客常感到意外的規則" },
      {
        ul: [
          `靠左行駛——在每個路口與駛入道路時都要靠左。`,
          `遇到停車再開標誌（STOP）須完全停下，並禮讓所有車輛。圓環內順時針行駛，並禮讓右方來車。`,
          `在單線橋上，標誌上的紅色小箭頭表示哪一方須等候。`,
          `中線靠您這一側若有黃色實線，代表禁止超車。`,
          `車上所有人都必須繫安全帶；未滿 7 歲的兒童須使用合格的兒童安全座椅。`,
          `開車時手持手機是違法的——罰款 NZ$150，並記 20 點違規點數。`,
          `速限以公里／小時標示在標誌上。總重超過 3,500 公斤或拖掛拖車（包括露營拖車）的車輛，即使在速限 100 的路段，最高也只能開 90 公里／小時。`,
        ],
      },
      { h2: "酒駕、毒駕與超速" },
      {
        ul: [
          `20 歲以上駕駛人：吐氣酒精濃度上限為每公升 250 微克（血液每 100 ml 50 mg）。`,
          `未滿 20 歲駕駛人：上限為零。`,
          `警方可隨時實施呼氣酒測與唾液毒品檢測。`,
          `超速罰款從 NZ$30（超速未滿 10 公里／小時）到 NZ$630（超速最多 50 公里／小時）不等；超速超過 40 公里／小時，還可能被處以 28 天禁止駕駛。`,
        ],
      },
      {
        p: `警方要攔停您時，會開著紅藍燈並鳴笛跟在您後方。請盡快在安全處靠邊停車，並在車內等候。緊急但不危及生命的道路事件，請用手機撥打 ${F.roadIncidentMobile} 通報。`,
      },
      {
        note: `NZTA 以多種語言提供旅客版手冊「Driving in New Zealand」，並在網路上公開完整的紐西蘭道路交通規則（Road Code）。`,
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
        q: "可以持外國駕照在紐西蘭開車嗎？",
        a: "可以，只要駕照目前有效。駕照若非英文，請將認可的英文翻譯或國際駕照與原本的駕照一起隨身攜帶。",
      },
      {
        q: "紐西蘭的酒駕標準是多少？",
        a: "20 歲以上駕駛人為吐氣每公升 250 微克（血液每 100 ml 50 mg），未滿 20 歲為零。",
      },
      {
        q: "紐西蘭是靠哪一側行駛？",
        a: "靠左。在每個路口與駛入道路時都請靠左。",
      },
    ],
  },

  /* ── 吸菸與酒類 ── */
  {
    slug: "smoking-and-alcohol",
    enSlug: "smoking-and-alcohol",
    nav: "吸菸、電子菸與酒類",
    title: "紐西蘭的吸菸、電子菸與飲酒規定",
    description:
      "酒、菸與電子菸須年滿 18 歲才能購買，旅客以護照證明年齡。酒吧室內禁菸，另有各地的禁酒區。",
    related: ["driving-in-new-zealand", "public-holidays", "traveller-declaration"],
    blocks: [
      { h2: "買酒：年滿 18 歲，出示護照" },
      {
        p: `法定購買年齡為 18 歲。看起來 25 歲或更年輕的人，可能會被要求出示年齡證明。認可的證件只有護照、紐西蘭駕照或 Kiwi Access Card。外國駕照不在名單上——想喝酒時，請隨身攜帶護照。`,
      },
      {
        ul: [
          `酒吧、酒館與夜店最晚須於凌晨 4 點打烊；超市與酒類專賣店的酒類販售時間為上午 7 點至晚上 11 點（各 Council 可另訂時間）。`,
          `不得供酒給已酒醉的人，也不得讓其進入領有執照的場所。`,
          `使用偽造的年齡證明，可處 NZ$250 罰款。`,
          `只有父母或監護人，或經其明確同意者，才可以提供酒類給未滿 18 歲的人。`,
        ],
      },
      { h2: "禁酒區" },
      {
        p: `大多數城市在特定公共場所設有禁酒令，例如市中心或體育場周邊。在禁酒區內飲酒或攜帶已開封的容器，可處 NZ$250 罰款或遭逮捕——禁酒區也可能包括停車場，而不只是街道和公園。在大眾運輸工具上飲酒（包括計程車），也可能被罰款。`,
      },
      {
        p: `各 Council 自行劃定禁酒區與時段。以漢米爾頓（Hamilton）為例，市中心全天禁止在公共場所飲酒，其他公共場所則在晚上 10 點至早上 6 點禁止。請查閱您所在城市 Council 的網站。`,
      },
      { h2: "吸菸與電子菸" },
      {
        ul: [
          `工作場所、領有執照的場所以及部分封閉公共區域的室內，任何時候都禁止吸菸與使用電子菸——酒吧、餐廳、咖啡館、賭場與俱樂部的室內自 2004 年起全面禁菸。`,
          `學校與托育機構的整個場域內，無論室內室外，兩者皆禁止。`,
          `車上有兒童時，禁止吸菸與使用電子菸。`,
          `許多 Council 設有無菸公園、遊樂場或活動。`,
          `菸草與電子菸產品須年滿 18 歲才能購買。`,
        ],
      },
      {
        p: `自 2025 年 6 月 17 日起，拋棄式電子菸已禁止販售。原本將禁止向某一出生年次以後的所有人販售菸草的「無菸世代」法律從未生效，並已於 2024 年廢止，因此最低年齡仍為 18 歲。`,
      },
      { h2: "自行攜帶入境" },
      {
        p: `年滿 ${F.customsAlcoholAgeMin} 歲的旅客，可免稅攜帶最多 ${F.customsWineBeerLitres} 公升葡萄酒或啤酒、${F.customsSpiritsBottles} 瓶烈酒或利口酒（每瓶不超過 1.125 公升），以及 ${F.customsCigarettes} 支香菸或 50 公克菸草製品。超過的部分必須申報。`,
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
        q: "在紐西蘭幾歲可以買酒？",
        a: "法定購買年齡為 18 歲。只有父母或監護人，或經其同意的其他人，才可以提供酒類給未滿 18 歲的人。",
      },
      {
        q: "在酒吧可以用台灣的駕照證明年齡嗎？",
        a: "不行。認可的年齡證明只有護照、紐西蘭駕照或 Kiwi Access Card。",
      },
      {
        q: "可以在餐廳的露天座位吸菸嗎？",
        a: "法律禁止在室內吸菸與使用電子菸。戶外在法律上是允許的，但店家可以自行禁止，部分 Council 也設有戶外無菸區。",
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
    nav: "國際機場",
    title: "紐西蘭的國際機場：奧克蘭、威靈頓、基督城與皇后鎮",
    description:
      "設有海關 eGate 的四座機場、抵達時的流程，以及如何從各機場搭乘大眾運輸進入市區。",
    related: ["public-transport", "egate-new-zealand", "traveller-declaration", "biosecurity"],
    blocks: [
      {
        p: `紐西蘭海關在奧克蘭、威靈頓、基督城與皇后鎮四座機場設有 eGate，入境與出境旅客皆可使用。這四座機場中，只有奧克蘭處理過境旅客。`,
      },
      { h2: "抵達時" },
      {
        ul: [
          `請在抵達護照查驗前填寫紐西蘭旅客申報（NZTD）。依海關說明，在 eGate 掃描護照或由查驗人員檢查護照時，申報會自動核對；不必列印。`,
          `海關提醒，海關查驗、行李提領與生物安全檢查可能比平常更花時間，排隊的情況很常見。`,
          `所有國際航班抵達的旅客，都會接受生物安全的風險評估。`,
        ],
      },
      { h2: "eGate 將於 2027 年 9 月前完成更換" },
      {
        p: `海關正在全國更換 eGate，預計於 2027 年 9 月前完成，並提醒期間等候時間可能比平常更長。依海關說明，在此期間從紐西蘭出境的旅客，務必為出境與通關預留更多時間。`,
      },
      { h2: "奧克蘭" },
      {
        p: `奧克蘭國際機場是唯一可以在紐西蘭過境的機場，過境旅客必須留在過境區內。機場與市區之間的大眾運輸由奧克蘭交通局（Auckland Transport）營運：橘色的 AirportLink 巴士在國際航廈的 A 站、國內航廈的 B 站發車。路線與付款方式，請參閱本站的大眾運輸一頁。`,
      },
      { h2: "威靈頓" },
      {
        ul: [
          `Airport Express 每週七天行駛於威靈頓機場與威靈頓火車站（Wellington Railway Station）之間。`,
          `車程視交通狀況約 25–35 分鐘。`,
          `請從航廈一樓的 E 門離開，依 Airport Express 的指標前往。`,
          `依威靈頓機場的說明，可在一樓 E 門旁（靠近 International Arrivals）的 Snapper 售票機以 NZ$10 購買 Snapper 卡或儲值。`,
        ],
      },
      { h2: "基督城" },
      {
        ul: [
          `巴士在 International Arrivals 北端、Novotel 旁發車（從 9 號門出去）。`,
          `3 號路線從機場經 Avonhead 與市中心開往 Sumner。基督城機場說明其為平日每 10 分鐘、週末每 15 分鐘一班的固定班次。`,
          `29 號路線從機場經 Fendalton 開往市區，每週七天每 30 分鐘一班。`,
        ],
      },
      { h2: "皇后鎮" },
      {
        ul: [
          `國際航班抵達時，先通過護照查驗，再提領行李。`,
          `公車站位於航廈前方，指標清楚；公車約每 15 分鐘停靠一次，停靠點靠近抵達與出發區。`,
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
    nav: "大眾運輸",
    title: "紐西蘭的大眾運輸：奧克蘭、威靈頓、基督城與皇后鎮",
    description:
      "旅客在各城市如何支付公車與火車車資、機場交通、車資上限，以及 Interislander 渡輪——依各營運單位公布的資訊整理。",
    related: ["major-airports", "driving-in-new-zealand", "money-and-tipping", "phones-and-sim-cards"],
    blocks: [
      {
        p: `每個地區各自營運大眾運輸，也各有自己的票卡。在多個城市可以用銀行卡感應付款，但各地規則不同。以下整理各營運單位公布的內容。`,
      },
      { h2: "奧克蘭：從機場到市區" },
      {
        ul: [
          `橘色的 AirportLink 巴士連接奧克蘭機場與 Puhinui 車站及 Manukau 巴士站。`,
          `從 Puhinui 車站發車的班次為凌晨 4:30 至午夜 0:40，每 10 分鐘一班，每週七天。`,
          `從 Puhinui 車站到國際航廈需 18 至 20 分鐘，到國內航廈需 13 至 17 分鐘。`,
          `在 Puhinui，East West Line 與 South City Line 的列車開往 Karanga-a-Hape、Te Waihorotiu 與 Waitematā。`,
          `另一選擇是 38 號路線，經 Māngere Town Centre 行駛於機場與 Onehunga 之間；從 Onehunga 到機場需 30 至 35 分鐘。`,
          `若因施工停駛列車，請搭乘接駁巴士前往 Puhinui。`,
        ],
      },
      { h2: "奧克蘭：付款方式" },
      {
        p: `奧克蘭交通局接受 AT HOP 卡、感應式簽帳金融卡或信用卡（Visa、Mastercard、American Express、銀聯 UnionPay），以及智慧型手機或智慧手錶。`,
      },
      {
        ul: [
          `AT HOP 卡臨櫃購買為 NZ$5（購買時須至少儲值 NZ$1），自動售票機購買為 NZ$25，含 NZ$20 儲值金。奧克蘭機場的國內與國際航廈都有販售。`,
          `感應付款以成人 HOP 票價計費。`,
          `每個人都必須用自己的感應卡或裝置上下車刷卡；無法以感應付款替他人付費。`,
          `使用 AT HOP 卡，7 天內最多支付 NZ$50。感應付款沒有 7 天上限，而是每日上限 NZ$20。`,
          `轉乘時，須在下車刷卡後 30 分鐘內再次上車刷卡，並在 4 小時內完成整趟行程。`,
          `前往 Waiheke 的 Fullers360 與觀光渡輪不適用感應付款。`,
          `紙本車票只適用於火車與渡輪，不適用於公車。`,
          `若您一天內的感應付款超過 NZ$35，帳單上可能會顯示為 2 筆。`,
        ],
      },
      { h2: "威靈頓：Airport Express" },
      {
        ul: [
          `Metlink 的 Airport Express（AX）每週七天行駛，每 10–20 分鐘一班，早晚的首末班次除外。`,
          `從威靈頓火車站到機場約需 25–35 分鐘。`,
          `可在車上以 Snapper、現金或感應方式付款。`,
          `成人：現金或感應 NZ$12.00，Snapper 卡 NZ$9.23。兒童：現金或感應 NZ$6.00，Snapper 卡 NZ$4.62。`,
          `Airport Express 有自己的感應付款系統：上車時將卡片在車前方的讀卡機感應一次即可，下車不必刷卡。`,
          `離峰優惠與免費轉乘不適用於 Airport Express。`,
          `一張 Snapper 卡最多可供 5 人刷卡上車。`,
        ],
      },
      {
        p: `Metlink 提醒，外國類似 SuperGold 卡的敬老卡，無法享有離峰時段免費搭乘。`,
      },
      { h2: "基督城：Motu Move" },
      {
        ul: [
          `基督城、Selwyn 與 Waimakariri 的 Metro 公車與渡輪，以 Motu Move 付款與購票。`,
          `可用信用卡或簽帳金融卡感應付款，也可使用 Apple Pay 與 Google Pay——但每張卡或每個裝置只限一人使用。`,
          `如果您不在基督城，可上網訂購 Motu Move 卡，每張 NZ$10，最低儲值 NZ$5。`,
          `Motu Move 的所有付款方式都適用車資上限，並可在 2 小時內免費轉乘最多兩次。`,
        ],
      },
      {
        note: `依基督城機場的說明，Metro 公車目前仍接受 Metrocard 與現金，但將於 2026 年 11 月 23 日停止。自該日起，搭乘 Metro 將無法再使用 Metrocard 或現金付款。`,
      },
      { h2: "皇后鎮：Orbus 與 Bee Card" },
      {
        ul: [
          `Orbus 路網由奧塔哥地區議會（Otago Regional Council）營運。`,
          `已登記的 Bee Card 票價最便宜；車上也接受現金。`,
          `未登記的卡片適用成人票價。`,
          `Bee Card 可上網取得，或在機場航廈內的 PaperPlus 商店、或於營業時間至 Frankton 的奧塔哥地區議會辦公室購買。`,
          `使用同一張 Bee Card 於 45 分鐘內轉乘，可免費轉乘一次。`,
        ],
      },
      { h2: "跨島交通與鐵路" },
      {
        p: `KiwiRail 旗下的 Great Journeys New Zealand 營運橫越庫克海峽、往返威靈頓與皮克頓（Picton）的 Interislander 渡輪——航程 93 公里，需時三個半小時——以及三條鐵路路線：Northern Explorer（奧克蘭－威靈頓）、TranzAlpine（基督城－格雷茅斯）與 Coastal Pacific（基督城－皮克頓）。`,
      },
      {
        note: `車資、時刻表與異動，均由各營運單位自行公布。請在出發當天查閱各營運單位的網站。`,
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

export const ZH_TW_PRACTICAL: LangPage[] = RAW.map((p) => ({ ...p, checked: p.checked ?? CHECKED }));
