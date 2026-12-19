import { FACTS as F } from "./_schema";
import type { LangPage } from "./_schema";

/*
 * フィンランド語版の入国後実用ページ（英語 data/pages-practical.ts の12本＋2本に対応、構成はドイツ語版と同一）。
 * 読者：フィンランド旅券の所持者（査証免除・条件なし → NZeTA、eGate 対象）。
 * ⚠️ 英語版・ファクトシートに無い事実は足さない。
 * ⚠️ 滞在はフィンランド旅券なら3か月（6か月は英国旅券のみ）。
 * ⚠️ フィンランドの運転免許が「英語表記」に当たるかは未確認 → 断定しない。
 * ⚠️ 数値は F 経由。
 */
/* 2026-10-12 に公式で確認したページ群（表示の確認日） */
const CHECKED = "12. lokakuuta 2026";
/* 2026-11-15 に公式で確認したページ（英語 major-airports / public-transport） */
const CHECKED_NOV = "15. marraskuuta 2026";

const RAW: LangPage[] = [
  /* ── Hub ── */
  {
    slug: "saapuminen-uuteen-seelantiin",
    enSlug: "arriving-in-new-zealand",
    nav: "Saapuminen Uuteen-Seelantiin",
    title: "Saapuminen Uuteen-Seelantiin: käytännön opas NZeTA:n jälkeen",
    description:
      "NZeTA vie sinut koneeseen. Sen jälkeen merkitsevät eGate, bioturvallisuus, raha, autolla ajo, puhelin, terveys ja pyhäpäivät.",
    related: ["saapumisilmoitus", "bioturvallisuus", "egate-uusi-seelanti"],
    blocks: [
      {
        p: `NZeTA ratkaisee ainoastaan sen, pääsetkö lentokoneeseen. Kun olet laskeutunut, voimaan tulevat muut säännöt – rajatarkastuksesta ja bioturvallisuudesta autolla ajoon, rahaan ja terveydenhuoltoon. Jokainen alla olevista sivuista on tarkistettu asiasta vastaavan uusiseelantilaisen viranomaisen tiedoista.`,
      },
      { h2: "Rajalla" },
      {
        links: [
          { href: "/fi/saapumisilmoitus/", label: "Saapumisilmoitus (NZTD)" },
          { href: "/fi/egate-uusi-seelanti/", label: "eGate maahan saavuttaessa" },
          { href: "/fi/bioturvallisuus/", label: "Bioturvallisuus" },
          { href: "/fi/tullittomat-maarat/", label: "Tullittomat määrät" },
          { href: "/fi/laakkeet/", label: "Lääkkeiden mukaan ottaminen" },
        ],
      },
      { h2: "Oleskelun aikana" },
      {
        links: [
          { href: "/fi/nesteet-kasimatkatavarat/", label: "Nesteet käsimatkatavaroissa" },
          { href: "/fi/raha-ja-juomarahat/", label: "Raha, kortit ja juomarahat" },
          { href: "/fi/ei-gst-palautusta/", label: "Ei GST-palautusta" },
          { href: "/fi/puhelin-ja-sim-kortti/", label: "Puhelin ja SIM-kortti" },
          { href: "/fi/pistorasiat-ja-sahko/", label: "Pistorasiat ja sähkö" },
          { href: "/fi/pyhapaivat/", label: "Pyhäpäivät 2026–2027" },
          { href: "/fi/hatanumerot-ja-turvallisuus/", label: "Hätänumerot ja turvallisuus" },
          { href: "/fi/terveydenhuolto/", label: "Terveys ja ACC" },
          { href: "/fi/autolla-ajo-uudessa-seelannissa/", label: "Autolla ajo Uudessa-Seelannissa" },
          { href: "/fi/tupakka-ja-alkoholi/", label: "Tupakointi, sähkösavukkeet ja alkoholi" },
          { href: "/fi/lentoasemat-uusi-seelanti/", label: "Kansainväliset lentoasemat" },
          { href: "/fi/julkinen-liikenne/", label: "Julkinen liikenne" },
        ],
      },
    ],
  },

  /* ── eGate ── */
  {
    slug: "egate-uusi-seelanti",
    enSlug: "egate-new-zealand",
    nav: "eGate maahan saavuttaessa",
    title: `eGate Uudessa-Seelannissa: ${F.egateMinAge} vuodesta alkaen, myös Suomen passilla`,
    description: `eGate-portit Aucklandissa, Wellingtonissa, Christchurchissa ja Queenstownissa: e-passit ${F.egateCountries} maasta, ${F.egateMinAge} vuodesta alkaen. NZTD on silti pakollinen.`,
    related: ["saapumisilmoitus", "bioturvallisuus", "nesteet-kasimatkatavarat"],
    blocks: [
      {
        p: `Uuden-Seelannin tulli (New Zealand Customs) ylläpitää automaattisia eGate-portteja neljällä lentoasemalla – Aucklandissa, Wellingtonissa, Christchurchissa ja Queenstownissa – sekä maahan saavuttaessa että maasta lähdettäessä. Portti lukee sähköisen passisi ja vertaa kasvojasi biometrisesti passikuvaan.`,
      },
      { h2: "Kuka voi käyttää eGatea" },
      {
        ul: [
          `Sinun on oltava vähintään ${F.egateMinAge}-vuotias.`,
          `Tarvitset e-passin (kannessa sirun symboli) jostakin ${F.egateCountries} hyväksytystä maasta tai alueesta.`,
          `Suomi on listalla – samoin kaikki muut EU-maat, Yhdistynyt kuningaskunta, Irlanti, Yhdysvallat, Kanada, Australia, Japani ja Etelä-Korea.`,
          `Perheet, joissa on alle 10-vuotiaita lapsia, ohjataan rajavirkailijan tarkastuspisteelle.`,
        ],
      },
      {
        note: `NZeTA ja eGate ovat kaksi eri asiaa. NZeTA vie sinut lentokoneeseen; eGate on vain tapa, jolla passisi tarkastetaan saapuessasi. Toisesta ei seuraa mitään toisen osalta.`,
      },
      { h2: "Saapumisilmoitus on silti pakollinen" },
      {
        p: `Kaikkien saapuvien on täytettävä New Zealand Traveller Declaration (NZTD) ennen passintarkastusta – myös niiden, jotka käyttävät eGatea. Ilmoitus on maksuton. Se on yhdistetty passiisi ja tarkistetaan automaattisesti, kun passi skannataan portilla, joten mitään ei tarvitse tulostaa.`,
      },
      { h2: "Portilla" },
      {
        ul: [
          `Pidä passi valmiina skannausta varten.`,
          `Riisu hatut, huivit tai hunnut, jotka peittävät osan kasvoista.`,
          `Silmälasit voit pitää päässä, jos käytät niitä myös passikuvassa ja kehykset ovat ohuet.`,
          `Maasta lähtiessä pidä passi ja tarkastuskortti valmiina.`,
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
          label: "New Zealand Customs Service — eGate-porttien käyttö laajeni yhteentoista uuteen maahan ja alueeseen (lokakuu 2025)",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/eleven-more-countries-and-territories-now-eligible-to-use-egates",
        },
      },
    ],
    faq: [
      {
        q: "Voivatko Suomen passin haltijat käyttää eGatea?",
        a: `Kyllä. Suomi on Uuden-Seelannin tullin eGate-listalla – edellyttäen, että sinulla on e-passi ja olet vähintään ${F.egateMinAge}-vuotias.`,
      },
      {
        q: "Tarvitsenko saapumisilmoituksen, vaikka käytän eGatea?",
        a: "Kyllä. Kaikkien matkustajien on täytettävä NZTD ennen passintarkastusta. eGate tarkistaa sen automaattisesti, kun skannaat passisi.",
      },
      {
        q: "Voiko kahdeksanvuotias lapseni käyttää eGatea?",
        a: `Ei. Alaikäraja on ${F.egateMinAge} vuotta, ja perheet, joissa on alle 10-vuotiaita lapsia, ohjataan rajavirkailijan tarkastuspisteelle.`,
      },
    ],
  },

  /* ── Nesteet ── */
  {
    slug: "nesteet-kasimatkatavarat",
    enSlug: "airport-security-liquids",
    nav: "Nesteet käsimatkatavaroissa",
    title: `Nesteet käsimatkatavaroissa Uudessa-Seelannissa: ${F.liquidsContainerMl} ml, vain kansainvälisillä lennoilla`,
    description: `Kansainväliset lennot Uudesta-Seelannista: käsimatkatavaroiden nesteet enintään ${F.liquidsContainerMl} ml:n pakkauksissa, yksi ${F.liquidsBagLitres} litran pussi. Kotimaan lennoilla ei rajoitusta.`,
    related: ["kauttakulku-auckland", "egate-uusi-seelanti", "bioturvallisuus"],
    blocks: [
      {
        p: `Turvatarkastuksen Uuden-Seelannin lentoasemilla tekee Aviation Security Service (AvSec). Sen jauheita, nesteitä, aerosoleja ja geelejä koskevat säännöt koskevat kansainvälisten lentojen käsimatkatavaroita – eivät kotimaan lentoja eivätkä ruumaan kirjattuja matkatavaroita.`,
      },
      { h2: "Kansainväliset lennot: rajat" },
      {
        ul: [
          `Kunkin pakkauksen tilavuus saa olla enintään ${F.liquidsContainerMl} ml – ratkaisevaa on pakkauksen koko, ei se, paljonko siinä on jäljellä.`,
          `Kaikkien pakkausten on mahduttava yhteen uudelleen suljettavaan ${F.liquidsBagCm} × ${F.liquidsBagCm} cm:n muovipussiin (noin ${F.liquidsBagLitres} litraa).`,
          `Jos pakkauksessa on sekä millilitrat että grammat, millilitrat ratkaisevat.`,
          `Suihkepulloissa on oltava korkki tai lukitus.`,
          `Kaikki suuremmat pakkaukset kuuluvat ruumaan kirjattaviin matkatavaroihin.`,
        ],
      },
      { h2: "Jauheille oma raja" },
      {
        p: `Uusi-Seelanti rajoittaa lisäksi epäorgaaniset jauheet (esimerkiksi osan kosmetiikasta tai kylpysuoloista) ${F.powdersMl} ml:aan tai ${F.powdersMl} grammaan henkeä kohden – suunnilleen juomatölkin verran. Jauheita ei tarvitse laittaa muovipussiin.`,
      },
      { h2: "Poikkeukset" },
      {
        ul: [
          `Reseptilääkkeet, joita tarvitset lennon aikana: alkuperäispakkauksessa, sinun nimelläsi (kuten matkustusasiakirjassa), ja lääkärin todistuksen kanssa, jos tarve ei ole ilmeinen.`,
          `Pienen lapsen ruoka, juomat, äidinmaidonkorvike, maito ja vauvanruoka lennon kannalta kohtuullinen määrä.`,
          `Erityisruokavaliotuotteet lääkärin todistuksen kanssa.`,
          `Tax free -tuotteet, jotka olet ostanut Uudessa-Seelannissa turvatarkastuksen jälkeen.`,
        ],
      },
      {
        note: `Pakastettu ruoka katsotaan silti nesteeksi, jos se on huoneenlämmössä nestemäistä tai levitettävää. Jos matkasi kulkee muiden maiden kautta, AvSec neuvoo tarkistamaan säännöt reitin jokaisella lentoasemalla – myös Uudesta-Seelannista ostettujen tax free -tuotteiden osalta.`,
      },
      { h2: "Kotimaan lennot" },
      {
        p: `Uuden-Seelannin sisäisillä lennoilla nesteitä ei rajoiteta, ja lääkkeitä saa ottaa mukaan rajoituksetta. Joillakin alle 90-paikkaisten koneiden alueellisilla lennoilla ei ole turvatarkastusta lainkaan.`,
      },
      {
        p: `AvSec suosittelee saapumaan lentoasemalle 90 minuuttia ennen kotimaan lentoa ja kolme tuntia ennen kansainvälistä lentoa.`,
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
        q: "Onko Uuden-Seelannin kotimaan lennoilla nesteraja?",
        a: "Ei. AvSecin rajat koskevat vain kansainvälisten lentojen käsimatkatavaroita.",
      },
      {
        q: "Saanko viedä vauvanmaitoa turvatarkastuksen läpi?",
        a: "Kyllä. Pienen lapsen äidinmaidonkorvike, maito, vauvanruoka ja juomat ovat sallittuja rajoista riippumatta lennon kannalta kohtuullinen määrä.",
      },
      {
        q: "Lasketaanko puolityhjä 200 ml:n pullo?",
        a: `Sitä ei päästetä läpi. Ratkaisevaa on pakkauksen koko – jokainen yli ${F.liquidsContainerMl} ml:n pakkaus hylätään, vaikka siinä olisi vähemmän.`,
      },
    ],
  },

  /* ── Raha ── */
  {
    slug: "raha-ja-juomarahat",
    enSlug: "money-and-tipping",
    nav: "Raha, kortit ja juomarahat",
    title: "Raha Uudessa-Seelannissa: käteinen, kortit, GST ja juomarahat",
    description: `Maksuvälineenä on Uuden-Seelannin dollari. Hinnat sisältävät ${F.gstRate} GST:n tai kertovat siitä, juomarahaa ei odoteta, ${F.customsCashThreshold} ylittävä käteinen ilmoitetaan.`,
    related: ["ei-gst-palautusta", "hinta", "saapumisilmoitus"],
    blocks: [
      {
        p: `Valuuttana on Uuden-Seelannin dollari (NZD). Visa ja Mastercard ovat yleisimmin hyväksytyt kortit, ja monet suurempien kaupunkien liikkeet ottavat vastaan Apple Payn. Matkashekkejä ei enää hyväksytä.`,
      },
      { h2: "Setelit, kolikot ja pyöristys" },
      {
        ul: [
          `Setelit: 5, 10, 20, 50 ja 100 dollaria.`,
          `Kolikot: 10, 20 ja 50 senttiä sekä 1 ja 2 dollaria – 1, 2 tai 5 sentin kolikoita ei ole.`,
          `Käteismaksut pyöristetään: useimmat liikkeet pyöristävät 1–4 senttiin päättyvät summat alaspäin ja 6–9 senttiin päättyvät ylöspäin. Viiden sentin käsittelystä päättää liike.`,
        ],
      },
      { h2: `GST on ${F.gstRate}` },
      {
        p: `Tavaroihin ja palveluihin sisältyy ${F.gstRate} Goods and Services Tax (GST). Commerce Commissionin mukaan hintojen on sisällettävä GST tai niissä on kerrottava selvästi, ettei se sisälly hintaan. Hyllyssä näkyvää hintaa voit kohtuudella odottaa myös kassalla. Pienellä präntättyä mainintaa siitä, että GST lisätään, ei yleensä pidetä riittävänä.`,
      },
      {
        note: `Matkailijat eivät voi saada GST:tä takaisin maasta lähtiessään. Jos haluat välttää sen suuremmassa ostoksessa, asia on hoidettava jo ostohetkellä – katso GST-palautusta käsittelevä sivu.`,
      },
      { h2: "Korttimaksujen lisämaksut" },
      {
        p: `Jotkin liikkeet perivät korttimaksuista lisämaksun. Siitä on silloin ilmoitettava selvästi – maksupäätteen kyltissä tai verkkokaupan ostoskorissa. Yritysten odotetaan tarjoavan vähintään yhden maksutavan ilman lisämaksua; paikan päällä tämä tarkoittaa yleensä sitä, että pankkikortti työnnetään lukijaan tai vedetään sen läpi lähimaksun sijaan.`,
      },
      { h2: "Juomarahat" },
      {
        p: `Juomarahat eivät ole Uudessa-Seelannissa pakollisia, eivät myöskään ravintoloissa ja baareissa. Hotellit ja ravintolat eivät lisää laskuun palvelumaksua. Juomarahan antaminen hyvästä palvelusta on täysin oma päätöksesi.`,
      },
      { h2: `Käteinen ${F.customsCashThreshold} tai enemmän` },
      {
        p: `Käteisvarat, joiden arvo on ${F.customsCashThreshold} tai enemmän (tai vastaava summa ulkomaan valuuttana), on ilmoitettava tullille – sekä maahan saavuttaessa että maasta lähdettäessä. Maasta lähdettäessä ilmoitus tehdään Border Cash Report -lomakkeella, paperisena tai verkossa 72 tunnin kuluessa ennen matkaa.`,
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
        q: "Annetaanko Uudessa-Seelannissa juomarahaa?",
        a: "Sitä ei odoteta. Tourism New Zealandin mukaan juomaraha ei ole pakollinen ravintoloissa eikä baareissa, eikä laskussa ole palvelumaksua.",
      },
      {
        q: "Sisältävätkö hinnat veron?",
        a: `Yleensä kyllä. Hintojen on sisällettävä ${F.gstRate} GST tai niissä on kerrottava selvästi, ettei se sisälly hintaan.`,
      },
      {
        q: "Paljonko käteistä saan viedä Uuteen-Seelantiin?",
        a: `Ylärajaa ei ole, mutta ${F.customsCashThreshold} tai enemmän (tai vastaava summa ulkomaan valuuttana) on ilmoitettava tullille maahan saavuttaessa ja maasta lähdettäessä.`,
      },
    ],
  },

  /* ── GST-palautus ── */
  {
    slug: "ei-gst-palautusta",
    enSlug: "gst-refund-for-visitors",
    nav: "Ei GST-palautusta",
    title: "GST-palautus turisteille Uudessa-Seelannissa? Sellaista ei ole – näin toimit sen sijaan",
    description: `Uusi-Seelanti ei palauta GST:tä matkailijoille. ${F.gstRate} veron voi välttää vain ostohetkellä: tax free, lähetys ulkomaille tai nouto turva-alueelta.`,
    related: ["raha-ja-juomarahat", "nesteet-kasimatkatavarat", "saapumisilmoitus"],
    blocks: [
      {
        p: `Monet maat palauttavat lähteville matkailijoille arvonlisäveron. Uusi-Seelanti ei. Uuden-Seelannin tulli toteaa asian yksiselitteisesti: Uudesta-Seelannista ostetuista tavaroista ei makseta GST-palautusta. Lentoasemalla ei ole palautustiskiä eikä myöhemmin täytettävää lomaketta.`,
      },
      { h2: "Näin ostat ilman GST:tä" },
      {
        p: `GST:n voi välttää vain, jos asia hoidetaan jo ostohetkellä. Tulli mainitsee kolme vaihtoehtoa:`,
      },
      {
        ul: [
          `Osta tax free -myymälästä.`,
          `Pyydä myyjää lähettämään tuote ulkomaille.`,
          `Pyydä myyjää toimittamaan tuote turva-alueelle – esimerkiksi kansainvälisen terminaalin noutopisteeseen tulli- ja turvatarkastuksen jälkeen –, josta noudat sen lähtiessäsi.`,
        ],
      },
      {
        p: `Verohallinto Inland Revenue käsittelee tällaisia myyntejä GST-vapaina (zero-rated): myyjä lähettää tuotteen ulkomaille tai toimittaa sen lentoasemalle, josta noudat sen lähtiessäsi. Kysy ennen maksamista, tarjoaako liike tätä mahdollisuutta – kaikki myyjät eivät tarjoa.`,
      },
      {
        note: `Näin ostetut tavarat lähtevät Uudesta-Seelannista mukanasi tai ne lähetetään ulkomaille. Kotimaassasi voidaan tällöin periä tullia tai veroja sen omien tullittomien määrien mukaan.`,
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
        q: "Voinko saada GST:n takaisin Aucklandin lentoasemalla?",
        a: "Et. Uudessa-Seelannissa ei ole matkailijoille tarkoitettua GST-palautusmenettelyä. GST:n voi välttää vain ostohetkellä – tax free -myymälöiden, myyjän toimittaman lähetyksen tai turva-alueelle toimituksen avulla.",
      },
      {
        q: "Onko tax free -myymälän hinta jo ilman GST:tä?",
        a: "Tax free -myymälöiden myynnit lähteville kansainvälisille matkustajille ovat GST-vapaita (zero-rated) – siksi niissä myydään ilman GST:tä.",
      },
    ],
  },

  /* ── Puhelin ── */
  {
    slug: "puhelin-ja-sim-kortti",
    enSlug: "phones-and-sim-cards",
    nav: "Puhelin ja SIM-kortti",
    title: "Puhelin Uudessa-Seelannissa: SIM-kortti, verkon kattavuus ja wifi",
    description: `Paikalliseen verkkoon tarvitset uusiseelantilaisen SIM-kortin. Kaupungeissa kattavuus on hyvä, maaseudulla katvealueita. ${F.emergencyNumber} on maksuton myös ilman saldoa.`,
    related: ["hatanumerot-ja-turvallisuus", "autolla-ajo-uudessa-seelannissa", "pistorasiat-ja-sahko"],
    blocks: [
      {
        p: `Tourism New Zealandin neuvo on yksinkertainen: jos haluat käyttää ulkomaisella puhelimella puheluita ja mobiilidataa Uuden-Seelannin verkossa, osta SIM-kortti joltakin paikalliselta operaattorilta – suositeltava vaihtoehto on prepaid-liittymä.`,
      },
      { h2: "Ennen ostamista" },
      {
        ul: [
          `Jos haluat sen sijaan käyttää verkkovierailua suomalaisella SIM-kortillasi, kysy hinta omalta operaattoriltasi ennen matkaa – verkkovierailun hinnat päättää operaattori, ei Uusi-Seelanti.`,
          `Prepaid-paketit eroavat toisistaan lähinnä datamäärän osalta; vertaile tarjouksia suoraan operaattoreiden sivuilla.`,
        ],
      },
      { h2: "Verkon kattavuus" },
      {
        p: `Suuremmissa kaupungeissa ja taajamissa mobiiliverkon kattavuus on hyvä, ja 5G on käytettävissä. Niiden ulkopuolella kattavuus vaihtelee suuresti. Joillakin maaseutu- ja syrjäseuduilla kuuluvuutta ei ole lainkaan. Älä luota erämaassa siihen, että voit kutsua apua puhelimella.`,
      },
      { h2: "Maksuton wifi" },
      {
        p: `Suurimmilla lentoasemilla ja joillakin alueellisilla lentoasemilla on terminaaleissa maksuton wifi, samoin yleisissä kirjastoissa eri puolilla maata.`,
      },
      { h2: "Hätäpuhelut" },
      {
        p: `Puhelut numeroon ${F.emergencyNumber} ovat maksuttomia ja toimivat matkapuhelimella myös ilman saldoa. Kun soitat Uudessa-Seelannissa matkapuhelimella numeroon 112, puhelu yhdistetään myös numeroon ${F.emergencyNumber}.`,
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
        q: "Toimiiko 112 Uudessa-Seelannissa?",
        a: `Kyllä. Uuden-Seelannin poliisin mukaan matkapuhelimesta Uudessa-Seelannissa soitettu 112-puhelu yhdistetään numeroon ${F.emergencyNumber}.`,
      },
      {
        q: "Onko vaellusreiteillä kuuluvuutta?",
        a: "Usein ei. Joillakin maaseutu- ja syrjäseuduilla verkkoa ei ole lainkaan. Ota erämaahan mukaan henkilökohtainen hätälähetin (Personal Locator Beacon) sen sijaan, että luottaisit puhelimeen.",
      },
    ],
  },

  /* ── Pistorasiat ── */
  {
    slug: "pistorasiat-ja-sahko",
    enSlug: "power-plugs",
    nav: "Pistorasiat ja sähkö",
    title: `Pistorasiat Uudessa-Seelannissa: tyyppi I, ${F.voltage} ${F.frequency} – adapteri tarvitaan`,
    description: `Uudessa-Seelannissa käytetään tyypin I pistokkeita, joissa on kaksi vinoa litteää piikkiä, verkkojännite ${F.voltage}, ${F.frequency}. Suomalaisiin pistokkeisiin tarvitaan adapteri.`,
    related: ["puhelin-ja-sim-kortti", "raha-ja-juomarahat", "mika-on-nzeta"],
    blocks: [
      {
        p: `Uudessa-Seelannissa käytetään tyypin I pistoketta – samaa kuin Australiassa ja monilla Tyynenmeren saarilla. Siinä on kolme litteää piikkiä: kaksi vinossa kuin ylösalaisin käännetty V ja yksi pystysuora niiden alapuolella. Verkkojännite on ${F.voltage} ja taajuus ${F.frequency}.`,
      },
      { h2: "Adapteri vai jännitemuunnin?" },
      {
        ul: [
          `Adapteri muuttaa vain pistokkeen muodon. Tarvitset sen, ellei laitteessasi ole jo tyypin I pistoketta – suomalaiset pistokkeet (tyyppi C/F) eivät sovi uusiseelantilaisiin pistorasioihin.`,
          `Jännitemuunnin (muuntaja) muuttaa jännitettä. Tarvitset sen vain, jos laitettasi ei ole suunniteltu Uuden-Seelannin jännitteelle.`,
          `Katso laitteen tai laturin arvokilpeä: Tourism New Zealand neuvoo tarkistamaan, lukeeko siinä selvästi, että laitetta voi käyttää turvallisesti 240 volttiin asti.`,
          `Jos ei – kuten joissakin pienemmän jännitteen maihin, esimerkiksi Yhdysvaltoihin, Kanadaan tai Japaniin, tarkoitetuissa laitteissa –, tarvitset lisäksi jännitemuuntimen.`,
        ],
      },
      {
        note: `Monien hotellien ja motellien kylpyhuoneissa on 110 V:n pistorasia. Se on tarkoitettu vain sähköparranajokoneille (mitoitettu 20 watille) – älä kytke siihen mitään muuta.`,
      },
      {
        p: `Uudessa-Seelannissa myytävien sähkölaitteiden on oltava suunniteltuja tavanomaiseen ${F.voltage} ${F.frequency} -verkkoon ja merkittyjä sen mukaisesti.`,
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
        q: "Sopivatko suomalaiset pistokkeet Uudessa-Seelannissa?",
        a: "Eivät. Eurooppalaiset pistokkeet (tyyppi C/F) tarvitsevat adapterin uusiseelantilaisiin tyypin I pistorasioihin.",
      },
      {
        q: "Toimiiko australialainen pistoke Uudessa-Seelannissa?",
        a: "Kyllä. Molemmissa maissa käytetään tyypin I pistoketta.",
      },
    ],
  },

  /* ── Pyhäpäivät ── */
  {
    slug: "pyhapaivat",
    enSlug: "public-holidays",
    nav: "Pyhäpäivät 2026–2027",
    title: "Uuden-Seelannin pyhäpäivät 2026 ja 2027 (ja milloin kaupat ovat kiinni)",
    description:
      "Uuden-Seelannin viralliset pyhäpäivät 2026 ja 2027, alueelliset Anniversary Day -päivät sekä ne kolme ja puoli päivää, jolloin lähes kaikki kaupat ovat kiinni.",
    related: ["oleskelun-pituus", "raha-ja-juomarahat", "autolla-ajo-uudessa-seelannissa"],
    blocks: [
      {
        p: `Alla olevat päivämäärät ovat Employment New Zealandin julkaisemat pyhäpäivät. Jos pyhäpäivä osuu viikonloppuun, se siirretään usein seuraavalle maanantaille (”Mondayisation”).`,
      },
      { h2: "2026" },
      {
        ul: [
          `Uudenvuodenpäivä (New Year's Day) – torstai 1. tammikuuta; uudenvuodenpäivää seuraava päivä – perjantai 2. tammikuuta`,
          `Waitangi Day – perjantai 6. helmikuuta`,
          `Pitkäperjantai – 3. huhtikuuta; toinen pääsiäispäivä – 6. huhtikuuta`,
          `Anzac Day – lauantai 25. huhtikuuta (useimmille työntekijöille maanantai 27. huhtikuuta)`,
          `King's Birthday (kuninkaan syntymäpäivä) – maanantai 1. kesäkuuta`,
          `Matariki – perjantai 10. heinäkuuta`,
          `Labour Day – maanantai 26. lokakuuta`,
          `Joulupäivä (Christmas Day) – perjantai 25. joulukuuta; Boxing Day – lauantai 26. joulukuuta (useimmille työntekijöille maanantai 28. joulukuuta)`,
        ],
      },
      { h2: "2027" },
      {
        ul: [
          `Uudenvuodenpäivä – perjantai 1. tammikuuta; uudenvuodenpäivää seuraava päivä – lauantai 2. tammikuuta (maanantai 4. tammikuuta)`,
          `Waitangi Day – lauantai 6. helmikuuta (maanantai 8. helmikuuta)`,
          `Pitkäperjantai – 26. maaliskuuta; toinen pääsiäispäivä – 29. maaliskuuta`,
          `Anzac Day – sunnuntai 25. huhtikuuta (maanantai 26. huhtikuuta)`,
          `King's Birthday – maanantai 7. kesäkuuta`,
          `Matariki – perjantai 25. kesäkuuta`,
          `Labour Day – maanantai 25. lokakuuta`,
          `Joulupäivä – lauantai 25. joulukuuta (maanantai 27. joulukuuta); Boxing Day – sunnuntai 26. joulukuuta (tiistai 28. joulukuuta)`,
        ],
      },
      {
        note: `Employment New Zealandin vuoden 2027 taulukossa Anzac Day on merkitty muodossa ”Saturday 25 April”. 25. huhtikuuta 2027 on kuitenkin sunnuntai; vapaapäiväksi siirtyvään maanantaihin 26. huhtikuuta tämä ei vaikuta.`,
      },
      { h2: "Alueelliset Anniversary Day -päivät" },
      {
        p: `Lisäksi jokaisella alueella on oma vuosipäivänsä (Anniversary Day), yleensä historiallista päivämäärää lähinnä olevana maanantaina. Esimerkkejä:`,
      },
      {
        ul: [
          `Wellington – maanantai 19. tammikuuta 2026 / maanantai 25. tammikuuta 2027`,
          `Auckland – maanantai 26. tammikuuta 2026 / maanantai 1. helmikuuta 2027`,
          `Otago – maanantai 23. maaliskuuta 2026 / maanantai 22. maaliskuuta 2027`,
          `Canterbury – perjantai 13. marraskuuta 2026 / perjantai 12. marraskuuta 2027 (Christchurch Show Day)`,
        ],
      },
      {
        p: `Employment New Zealand huomauttaa, että alueellisessa luettelossa voi olla virheitä ja että paikallinen kunta (council) on luotettavin tietolähde.`,
      },
      { h2: "Milloin lähes kaikki kaupat ovat kiinni" },
      {
        ul: [
          `Joulupäivä`,
          `Pitkäperjantai`,
          `Pääsiäispäivä (ei pyhäpäivä, mutta kauppojen on oltava kiinni – jotkin councilit sallivat aukiolon paikallisesti)`,
          `Anzac Day kello 13:een asti`,
        ],
      },
      {
        p: `Näinä päivinä osa liikkeistä saa silti olla auki, esimerkiksi ruokaa ja juomaa tai valmisruokaa myyvät. Tietyillä matkailupaikkakunnilla, kuten Queenstownissa ja Taupōssa, on poikkeusjärjestelyjä.`,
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
        q: "Milloin on Matariki?",
        a: "Perjantaina 10. heinäkuuta 2026 ja perjantaina 25. kesäkuuta 2027.",
      },
      {
        q: "Ovatko kaupat Uudessa-Seelannissa auki jouluna?",
        a: "Lähes kaikkien kauppojen on oltava kiinni joulupäivänä, pitkäperjantaina, pääsiäispäivänä ja Anzac Dayn aamupäivänä. Poikkeuksia on esimerkiksi ruoan ja juoman myynnissä sekä joillakin matkailupaikkakunnilla.",
      },
    ],
  },

  /* ── Hätänumerot ── */
  {
    slug: "hatanumerot-ja-turvallisuus",
    enSlug: "emergency-and-safety",
    nav: "Hätänumerot ja turvallisuus",
    title: `Hätänumerot Uudessa-Seelannissa: ${F.emergencyNumber}, ${F.policeNonEmergency} ja turvallisuus luonnossa`,
    description: `${F.emergencyNumber} poliisille, palokunnalle ja ambulanssille, ${F.policeNonEmergency} poliisille muissa kuin hätätilanteissa. Näin toimit maanjäristyksessä, tsunamissa ja ennen vaellusta.`,
    related: ["terveydenhuolto", "puhelin-ja-sim-kortti", "autolla-ajo-uudessa-seelannissa"],
    blocks: [
      { h2: "Tärkeät numerot" },
      {
        ul: [
          `${F.emergencyNumber} – poliisi, palokunta tai ambulanssi. Maksuton, toimii matkapuhelimella myös ilman saldoa. Matkapuhelimesta soitettu 112 yhdistetään myös numeroon ${F.emergencyNumber}.`,
          `${F.policeNonEmergency} – poliisi muissa kuin hätätilanteissa, ympäri vuorokauden (tai ilmoitus verkossa).`,
          `${F.roadIncidentMobile} – kiireelliset mutta eivät hengenvaaralliset liikennetapahtumat, maksuton matkapuhelimesta (ei lankapuhelimesta).`,
          `Healthline ${F.healthline} – maksuton terveysneuvonta ympäri vuorokauden, tulkkipalvelu saatavilla.`,
        ],
      },
      {
        p: `Jos et ole varma, onko kyse todellisesta hätätilanteesta, ja olet huolissasi, Uuden-Seelannin poliisi neuvoo: soita numeroon ${F.emergencyNumber} ja kysy hätäkeskuksesta.`,
      },
      { h2: "Maanjäristys: Drop, Cover, Hold" },
      {
        p: `Koko Uusi-Seelanti on maanjäristysaluetta. Kun maa järisee: mene käsillesi ja polvillesi, suojaa päätäsi ja niskaasi (tukevan pöydän alla, jos sellainen on vain muutaman askeleen päässä) ja pidä kiinni, kunnes järistys loppuu. Älä juokse ulos äläkä asetu oviaukkoon.`,
      },
      { h2: "Tsunami: Long or Strong, Get Gone" },
      {
        p: `Mikä tahansa rannikon osa voi joutua tsunamin kohteeksi. Jos olet rannikon lähellä ja maanjäristys kestää yli minuutin tai sen aikana on vaikea pysyä pystyssä, siirry heti korkeammalle maastoon tai niin kauas sisämaahan kuin mahdollista – mieluiten jalan tai pyörällä. Älä odota virallista varoitusta, äläkä koskaan mene katsomaan tsunamia.`,
      },
      { h2: "Emergency Mobile Alerts" },
      {
        p: `Viranomaiset voivat lähettää varoituksia vaara-alueella oleviin matkapuhelimiin. Viesti saapuu kovan äänimerkin kera; keskeytä se, mitä olet tekemässä, ja noudata ohjeita. Rekisteröitymistä ei tarvita. Useimmat vuoden 2017 jälkeen ostetut puhelimet pystyvät vastaanottamaan varoitukset.`,
      },
      { h2: "Ennen vaellusta" },
      {
        ul: [
          `Valitse reitti, joka sopii kuntoosi ja kokemukseesi, ja tarkista sää – vuoristossa se muuttuu nopeasti.`,
          `Pakkaa mukaan lämmintä vaatetta ja ylimääräistä ruokaa.`,
          `Kerro suunnitelmistasi luotetulle henkilölle ja sovi ajankohta, jolloin hänen pitää hälyttää apua, jos et ole palannut.`,
          `Ota mukaan keino kutsua apua. Matkapuhelinverkon kuuluvuus on katkonaista; henkilökohtainen hätälähetin (Personal Locator Beacon, PLB) toimii myös siellä, missä puhelimet eivät toimi. PLB-lähettimiä voi vuokrata muun muassa useista Department of Conservationin opastuskeskuksista.`,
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
        q: "Mikä on Uuden-Seelannin hätänumero?",
        a: `${F.emergencyNumber}. Se on poliisin, palokunnan ja ambulanssin yhteinen numero, maksuton ja toimii matkapuhelimella myös ilman saldoa. Matkapuhelimesta soitettu 112 yhdistetään numeroon ${F.emergencyNumber}.`,
      },
      {
        q: "Mitä teen, jos tunnen rannalla voimakkaan maanjäristyksen?",
        a: "Drop, Cover, Hold, kunnes järistys loppuu – sitten heti korkeammalle tai sisämaahan. Pitkä tai voimakas maanjäristys on jo itsessään tsunamivaroitus.",
      },
    ],
  },

  /* ── Terveys ── */
  {
    slug: "terveydenhuolto",
    enSlug: "healthcare-for-visitors",
    nav: "Terveys ja ACC",
    title: "Terveydenhuolto Uudessa-Seelannissa matkailijoille: ACC, kustannukset, vakuutus",
    description:
      "ACC voi korvata matkailijoiden tapaturmavammat, mutta ei sairauksia. Sopimus on vain Yhdistyneen kuningaskunnan ja Australian kanssa, ei Suomen.",
    related: ["hatanumerot-ja-turvallisuus", "puhelin-ja-sim-kortti", "oleskelun-pituus"],
    blocks: [
      {
        p: `Uuden-Seelannin julkinen terveydenhuolto ei ole useimmille matkailijoille maksutonta. Se, mitä maksat, riippuu kahdesta erillisestä kysymyksestä: loukkaannuitko tapaturmassa, ja onko sinulla oikeus julkisesti rahoitettuun hoitoon.`,
      },
      { h2: "Tapaturmat: ACC" },
      {
        p: `Uudessa-Seelannissa on syyllisyydestä riippumaton tapaturmavakuutus, jota hoitaa Accident Compensation Corporation (ACC). Se voi korvata tapaturmavammojen hoidon asumisstatuksesta riippumatta – siis myös matkailijoille. Hakemuksen tekemisestä päättää lääkärisi tai sairaala; täytät hakemuslomakkeen hoidon aikana, ja ACC:n on hyväksyttävä hakemus ennen kuin se maksaa.`,
      },
      {
        note: `ACC koskee tapaturmista aiheutuneita vammoja. Se ei ole sairausvakuutus: sairaus ei ole tapaturma, eikä ACC korvaa vammoissakaan kaikkea. Hallituksen mukaan saatat joutua maksamaan osan kustannuksista itse.`,
      },
      { h2: "Sairaus: maksat yleensä itse" },
      {
        p: `Matkailijat, joilla ei ole oikeutta julkisesti rahoitettuun hoitoon, voivat silti käyttää julkisia palveluja, mutta joutuvat yleensä maksamaan niistä. Yleislääkärin vastaanotot (GP) ovat yksityisiä yrityksiä, jotka päättävät hinnoistaan itse ja perivät rekisteröitymättömiltä potilailta yleensä korkeamman hinnan (”casual rate”). Rekisteröityä voivat vain ne, joilla on oikeus julkisesti rahoitettuun hoitoon. Kysy hinta ennen vastaanottoa.`,
      },
      { h2: "Sopimus vain Yhdistyneen kuningaskunnan ja Australian kanssa" },
      {
        ul: [
          `Yhdistynyt kuningaskunta: Britannian kansalaiset, joiden vakituinen asuinpaikka on Yhdistyneessä kuningaskunnassa, saavat viivytyksettä hoitoa saapumisen jälkeen ilmenneisiin tai pahentuneisiin vaivoihin samoin ehdoin kuin uusiseelantilaiset. Britanniassa pysyvästi asuvat, jotka eivät ole sen kansalaisia, eivät kuulu sopimuksen piiriin.`,
          `Australia: Tilapäisesti vierailevat australialaiset saavat välittömästi tarpeellisen hoidon, mukaan lukien sairaalahoidon ja tuetut lääkkeet – mutta eivät tuettuja yleislääkärikäyntejä eivätkä maksutonta ambulanssikuljetusta.`,
          `Minkään muun maan kanssa sopimusta ei ole – ei myöskään Suomen kanssa.`,
        ],
      },
      {
        p: `Health New Zealand huomauttaa, ettei kumpikaan sopimus kata kaikkea ja että julkisesti rahoitettuihin terveyspalveluihin oikeutettujen piiri muuttuu 1. joulukuuta 2026 alkaen.`,
      },
      { h2: "Matkavakuutus" },
      {
        p: `Uuden-Seelannin hallitus suosittelee matkailijoille painokkaasti kattavaa matkavakuutusta, jossa on täysi sairauskuluturva – etenkin jos sinulla ei ole oikeutta julkisesti rahoitettuun hoitoon. Koska Suomen kanssa ei ole sopimusta, tämä koskee suoraan Suomen passin haltijoita.`,
      },
      { h2: "Mistä saat apua" },
      {
        ul: [
          `Hätätilanne: ${F.emergencyNumber}`,
          `Healthline: ${F.healthline} – maksuton neuvonta ympäri vuorokauden, tulkkipalvelu saatavilla. Sieltä saat myös tiedon päivystävästä yleislääkäristä tai apteekista.`,
          `Ambulanssikäynnit ovat Wellingtonin alueella maksuttomia; muualla St John perii joistakin käynneistä maksun.`,
          `Suuremmilla paikkakunnilla on päivystäviä apteekkeja.`,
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
        q: "Maksaako ACC myös turistien hoidon?",
        a: "ACC voi korvata tapaturmavammojen hoidon asumisstatuksesta riippumatta, kun se on hyväksynyt hakemuksen. Sairauksia ACC ei korvaa, ja osan kustannuksista saatat joutua maksamaan itse.",
      },
      {
        q: "Onko hoito maksutonta suomalaisille matkailijoille?",
        a: "Ei. Uudella-Seelannilla on terveydenhuoltosopimus vain Yhdistyneen kuningaskunnan ja Australian kanssa. Muut matkailijat maksavat yleensä itse – siksi hallitus suosittelee matkavakuutusta, jossa on täysi sairauskuluturva.",
      },
    ],
  },

  /* ── Autolla ajo ── */
  {
    slug: "autolla-ajo-uudessa-seelannissa",
    enSlug: "driving-in-new-zealand",
    nav: "Autolla ajo Uudessa-Seelannissa",
    title: "Autolla ajo Uudessa-Seelannissa ulkomaisella ajokortilla: mitä matkailija tarvitsee",
    description:
      "Vasemmanpuoleinen liikenne, ajokortti aina mukana, muu kuin englanninkielinen kortti vaatii käännöksen tai IDP:n. Promillerajat ja marraskuun 2026 muutos.",
    related: ["hatanumerot-ja-turvallisuus", "oleskelun-pituus", "tupakka-ja-alkoholi", "puhelin-ja-sim-kortti"],
    blocks: [
      {
        p: `Matkailijat saavat ajaa Uudessa-Seelannissa ulkomaisella ajokortillaan, kunhan se on voimassa ja ajo-oikeuttasi ei ole Uudessa-Seelannissa peruutettu tai pidätetty. NZeTA:lla ei ole tämän kanssa mitään tekemistä – se ei korvaa ajokorttia eikä myöskään rajoita sitä.`,
      },
      { h2: "Kuinka kauan ulkomainen ajokortti on voimassa" },
      {
        ul: [
          `31. lokakuuta 2026 asti: ulkomaisella henkilöauton ajokortilla enintään 18 kuukautta viimeisimmästä maahantulosta, moottoripyörän tai kuorma-auton ajokortilla 12 kuukautta.`,
          `1. marraskuuta 2026 alkaen: henkilöauton ajokorttien määräaika lyhenee 12 kuukauteen viimeisimmästä maahantulopäivästä.`,
          `Jos saavuit maahan 1. marraskuuta 2024 ja 31. lokakuuta 2026 välisenä aikana, sinuun sovelletaan edelleen 18 kuukauden määräaikaa.`,
        ],
      },
      {
        p: `Suomen passilla saat matkailijana oleskella enintään ${F.stayMonths} kuukautta maahantuloa kohden (${F.stayUkMonths} kuukautta koskee vain Britannian passeja). Näillä määräajoilla on siis merkitystä vain, jos oleskelet jollakin toisella viisumilla huomattavasti pidempään.`,
      },
      { h2: "Jos ajokorttisi ei ole englanninkielinen" },
      {
        p: `Tällöin tarvitset lisäksi tarkan englanninkielisen käännöksen tai kansainvälisen ajokortin (IDP) – ja aina myös alkuperäisen ajokortin. Käännöksen on oltava NZ Transport Agencyn (NZTA) hyväksymän käännöspalvelun, suurlähetystön, konsulaatin tai High Commissionin taikka ajokorttisi myöntäneen viranomaisen laatima. Tieliikennettä koskevan YK:n yleissopimuksen mukaisesti myönnetty IDP hyväksytään käännöksenä; henkilöauton ajokorttien osalta se saa olla voimassa tai enintään kuusi kuukautta sitten vanhentunut.`,
      },
      {
        note: `Uuden-Seelannin viranomaiset eivät sano erikseen, katsotaanko suomalainen ajokortti ”englanninkieliseksi”. Sääntö kuuluu vain: jos kortti ei ole englanninkielinen, mukana on oltava hyväksytty käännös tai IDP sekä alkuperäinen kortti. Jos aiot vuokrata auton, NZTA suosittelee varmistamaan vuokraamolta ennen sopimuksen tekemistä, että ajokorttisi kelpaa haluamaasi ajoneuvoon. Ikärajan ja muut ehdot päättää kukin yritys itse.`,
      },
      { h2: "Säännöt, jotka usein yllättävät matkailijat" },
      {
        ul: [
          `Aja vasemmalla – ja pysy vasemmalla jokaisessa risteyksessä ja tielle kääntyessäsi.`,
          `Pysähdy stop-merkin kohdalla kokonaan ja anna sitten tietä kaikelle liikenteelle. Kiertoliittymässä ajetaan myötäpäivään ja väistetään oikealta tulevaa liikennettä.`,
          `Yksikaistaisilla silloilla merkin pieni punainen nuoli osoittaa, kumman suunnan on odotettava.`,
          `Yhtenäinen keltainen viiva keskiviivan sinun puolellasi tarkoittaa ohituskieltoa.`,
          `Kaikkien ajoneuvossa olevien on käytettävä turvavyötä; alle 7-vuotiaat tarvitsevat hyväksytyn turvaistuimen.`,
          `Puhelimen pitäminen kädessä ajon aikana on kielletty – NZ$150:n sakko ja 20 virhepistettä.`,
          `Nopeudet ilmoitetaan km/h ja näkyvät liikennemerkeissä. Yli 3 500 kg painavat tai perävaunua (myös asuntovaunua) vetävät ajoneuvot saavat ajaa enintään 90 km/h, vaikka sallittu nopeus olisi 100.`,
        ],
      },
      { h2: "Alkoholi, huumeet ja ylinopeus" },
      {
        ul: [
          `Vähintään 20-vuotiaat kuljettajat: raja on 250 mikrogrammaa alkoholia litrassa uloshengitysilmaa (50 mg 100 ml:ssa verta).`,
          `Alle 20-vuotiaat kuljettajat: raja on nolla.`,
          `Poliisi saa tehdä puhalluskokeita ja sylkihuumetestejä milloin tahansa.`,
          `Ylinopeussakot vaihtelevat NZ$30:stä (alle 10 km/h ylitys) NZ$630:een (enintään 50 km/h ylitys); yli 40 km/h ylityksestä voi lisäksi seurata 28 päivän ajokielto.`,
        ],
      },
      {
        p: `Kun poliisi haluaa pysäyttää sinut, se ajaa takanasi punaiset ja siniset valot päällä ja sireeni soiden. Pysähdy turvallisesti tien sivuun niin pian kuin mahdollista ja odota autossa. Kiireelliset mutta eivät hengenvaaralliset liikennetapahtumat ilmoitetaan matkapuhelimesta numeroon ${F.roadIncidentMobile}.`,
      },
      {
        note: `NZTA julkaisee matkailijoille tarkoitetun ”Driving in New Zealand” -oppaansa monella kielellä sekä koko New Zealand Road Coden verkossa.`,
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
        q: "Saanko ajaa Uudessa-Seelannissa suomalaisella ajokortillani?",
        a: "Kyllä, jos se on voimassa. Jos se ei ole englanninkielinen, pidä mukanasi hyväksytty englanninkielinen käännös tai kansainvälinen ajokortti yhdessä alkuperäisen kortin kanssa.",
      },
      {
        q: "Mikä on promilleraja Uudessa-Seelannissa?",
        a: "250 mikrogrammaa litrassa uloshengitysilmaa (50 mg 100 ml:ssa verta) vähintään 20-vuotiaille kuljettajille, nolla alle 20-vuotiaille.",
      },
      {
        q: "Kummalla puolella tietä ajetaan?",
        a: "Vasemmalla. Pysy vasemmalla jokaisessa risteyksessä ja tielle kääntyessäsi.",
      },
    ],
  },

  /* ── Tupakka ja alkoholi ── */
  {
    slug: "tupakka-ja-alkoholi",
    enSlug: "smoking-and-alcohol",
    nav: "Tupakointi, sähkösavukkeet ja alkoholi",
    title: "Tupakointi, sähkösavukkeet ja alkoholi Uudessa-Seelannissa: säännöt",
    description:
      "Alkoholi, tupakka ja sähkösavukkeet 18 vuodesta alkaen, matkailijan henkilöllisyystodistuksena käy passi. Baarien sisätiloissa tupakointikielto sekä paikalliset alkoholikiellot.",
    related: ["autolla-ajo-uudessa-seelannissa", "pyhapaivat", "saapumisilmoitus"],
    blocks: [
      { h2: "Alkoholin ostaminen: 18 vuotta, passi mukaan" },
      {
        p: `Lakisääteinen ostoikäraja on 18 vuotta. Jos näytät 25-vuotiaalta tai nuoremmalta, sinua voidaan pyytää todistamaan ikäsi. Hyväksyttyjä ovat vain passi, uusiseelantilainen ajokortti tai Kiwi Access Card. Ulkomainen ajokortti ei ole luettelossa – ota siis passi mukaan, jos aiot juoda jotain.`,
      },
      {
        ul: [
          `Baarien, pubien ja klubien on suljettava viimeistään kello 4; supermarketit ja alkoholimyymälät myyvät alkoholia kello 7–23 (councilit voivat määrätä muita aikoja).`,
          `Päihtyneille ei saa tarjoilla eikä heitä saa päästää anniskeluluvallisiin paikkoihin.`,
          `Väärennetyn ikätodistuksen käyttäjä voi saada NZ$250:n sakon.`,
          `Alle 18-vuotiaille alkoholia saavat luovuttaa vain vanhemmat tai huoltajat taikka muut heidän nimenomaisella suostumuksellaan.`,
        ],
      },
      { h2: "Alkoholikieltoalueet" },
      {
        p: `Useimmissa kaupungeissa alkoholin nauttiminen on kielletty tietyillä julkisilla paikoilla, esimerkiksi keskustassa tai stadionien ympäristössä. Jos juot siellä tai sinulla on mukanasi avattu juomapakkaus, voit saada NZ$250:n sakon tai joutua pidätetyksi – ja kieltoalue voi kattaa myös pysäköintialueet, ei vain katuja ja puistoja. Myös juominen julkisissa kulkuneuvoissa, taksit mukaan lukien, voi johtaa sakkoon.`,
      },
      {
        p: `Kukin council päättää alueistaan ja ajoistaan itse. Esimerkiksi Hamiltonissa juominen julkisilla paikoilla on keskustassa kielletty ympäri vuorokauden ja kaikilla muilla julkisilla paikoilla kello 22–6. Tarkista asia sen kaupungin councilin verkkosivuilta, jossa olet.`,
      },
      { h2: "Tupakointi ja sähkösavukkeet" },
      {
        ul: [
          `Tupakointi ja sähkösavukkeiden käyttö on aina kielletty työpaikkojen, anniskeluluvallisten paikkojen ja joidenkin suljettujen julkisten tilojen sisätiloissa – baarien, ravintoloiden, kahviloiden, kasinoiden ja klubien sisätilat ovat olleet savuttomia vuodesta 2004.`,
          `Koulujen ja päiväkotien koko alueella molemmat ovat kiellettyjä sekä sisällä että ulkona.`,
          `Tupakointi ja sähkösavukkeiden käyttö autossa, jossa on lapsia, on kielletty.`,
          `Monilla councileilla on savuttomia puistoja, leikkipaikkoja tai tapahtumia.`,
          `Tupakkaa ja sähkösavuketuotteita saa ostaa vasta 18-vuotiaana.`,
        ],
      },
      {
        p: `Kertakäyttöisiä sähkösavukkeita ei ole saanut myydä 17. kesäkuuta 2025 jälkeen. ”Savuton sukupolvi” -laki, joka olisi kieltänyt tupakan myynnin kaikille tietyn vuoden jälkeen syntyneille, ei koskaan tullut voimaan; se kumottiin vuonna 2024, joten ikäraja on edelleen 18 vuotta.`,
      },
      { h2: "Omat tuliaiset" },
      {
        p: `Vähintään ${F.customsAlcoholAgeMin}-vuotiaat matkustajat saavat tuoda tullitta enintään ${F.customsWineBeerLitres} litraa viiniä tai olutta, ${F.customsSpiritsBottles} pulloa väkeviä alkoholijuomia tai likööriä (kukin enintään 1,125 litraa) sekä ${F.customsCigarettes} savuketta tai 50 g tupakkatuotteita. Tämän ylittävät määrät on ilmoitettava.`,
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
        q: "Minkä ikäisenä Uudessa-Seelannissa saa ostaa alkoholia?",
        a: "Lakisääteinen ostoikäraja on 18 vuotta. Alle 18-vuotiaille alkoholia saavat luovuttaa vain vanhemmat tai huoltajat taikka muut heidän suostumuksellaan.",
      },
      {
        q: "Voinko käyttää suomalaista ajokorttiani henkilöllisyystodistuksena baarissa?",
        a: "Et. Ikätodistukseksi hyväksytään vain passi, uusiseelantilainen ajokortti tai Kiwi Access Card.",
      },
      {
        q: "Saanko tupakoida ravintolan terassilla?",
        a: "Laki kieltää tupakoinnin ja sähkösavukkeiden käytön sisätiloissa. Ulkona se on lain mukaan sallittua, mutta yritys voi kieltää sen myös siellä, ja joillakin councileilla on savuttomia ulkoalueita.",
      },
    ],
  },

  /* ── 2026-11-15 追加（英語 major-airports / public-transport・確認日 15 November 2026）。
        ⚠️ 英語版と同じく、オークランド空港の施設・SkyBus、AirportLink の運賃、
           クライストチャーチ・クイーンズタウンの運賃額は書かない（未確認）。 ── */
  {
    slug: "lentoasemat-uusi-seelanti",
    enSlug: "major-airports",
    added: "2026-11-15",
    checked: CHECKED_NOV,
    nav: "Kansainväliset lentoasemat",
    title: "Uuden-Seelannin kansainväliset lentoasemat: Auckland, Wellington, Christchurch ja Queenstown",
    description:
      "Neljä lentoasemaa, joilla on tullin eGate-portit, mitä saapuessa tapahtuu ja miten kultakin lentoasemalta pääsee julkisilla kulkuneuvoilla kaupunkiin.",
    related: ["julkinen-liikenne", "egate-uusi-seelanti", "saapumisilmoitus", "bioturvallisuus"],
    blocks: [
      {
        p: `New Zealand Customs ylläpitää eGate-portteja neljällä lentoasemalla – Aucklandissa, Wellingtonissa, Christchurchissa ja Queenstownissa – sekä saapuville että lähteville matkustajille. Näistä neljästä vain Auckland käsittelee kauttakulkumatkustajia.`,
      },
      { h2: "Saapuessa" },
      {
        ul: [
          `Täytä New Zealand Traveller Declaration (NZTD) ennen kuin saavut passintarkastukseen. Tullin mukaan se tarkistetaan automaattisesti, kun skannaat passisi eGate-portilla tai rajavirkailija tarkastaa passisi; mitään ei tarvitse tulostaa.`,
          `Tulli huomauttaa, että tullitarkastus, matkatavaroiden nouto ja bioturvallisuustarkastus voivat kestää tavallista kauemmin ja jonot ovat yleisiä.`,
          `Kaikki kansainväliset saapujat käyvät läpi bioturvallisuuden riskiarvioinnin.`,
        ],
      },
      { h2: "eGate-portit uusitaan syyskuuhun 2027 mennessä" },
      {
        p: `Tulli uusii eGate-portit koko maassa syyskuuhun 2027 mennessä ja huomauttaa, että tämä voi pidentää odotusaikoja tavallisesta. Tullin mukaan tänä aikana Uudesta-Seelannista lähtevien kannattaa ehdottomasti varata lisäaikaa lähtöön ja tullimuodollisuuksiin.`,
      },
      { h2: "Auckland" },
      {
        p: `Auckland International Airport on ainoa lentoasema, jonka kautta voit kulkea Uuden-Seelannin kautta, ja kauttakulkumatkustajien on pysyttävä kauttakulkualueella. Lentoaseman ja kaupungin välistä julkista liikennettä hoitaa Auckland Transport: oranssi AirportLink-bussi lähtee kansainväliseltä terminaalilta pysäkiltä A ja kotimaan terminaalilta pysäkiltä B. Reitit ja maksaminen selitetään julkista liikennettä käsittelevällä sivullamme.`,
      },
      { h2: "Wellington" },
      {
        ul: [
          `Airport Express liikennöi joka päivä Wellingtonin lentoaseman ja päärautatieaseman (Wellington Railway Station) välillä.`,
          `Matka kestää liikenteestä riippuen noin 25–35 minuuttia.`,
          `Poistu terminaalista pohjakerroksessa ovesta E ja seuraa Airport Express -opasteita.`,
          `Wellington Airportin mukaan voit ostaa Snapper-kortin hintaan NZ$10 tai ladata sitä Snapper-kioskilla pohjakerroksessa oven E vieressä (International Arrivals -alueen lähellä).`,
        ],
      },
      { h2: "Christchurch" },
      {
        ul: [
          `Bussit lähtevät International Arrivals -alueen pohjoispäästä Novotelin vierestä (uloskäynti ovesta 9).`,
          `Linja 3 kulkee lentoasemalta Avonheadin ja keskustan kautta Sumneriin. Christchurch Airport kuvaa sitä säännölliseksi yhteydeksi, joka kulkee arkisin 10 minuutin ja viikonloppuisin 15 minuutin välein.`,
          `Linja 29 kulkee lentoasemalta Fendaltonin kautta kaupunkiin 30 minuutin välein joka päivä.`,
        ],
      },
      { h2: "Queenstown" },
      {
        ul: [
          `Kansainvälisellä lennolla saapuessasi kuljet ensin passintarkastuksen läpi ja noudat sitten matkatavarasi.`,
          `Julkisten bussien pysäkit ovat terminaalin edessä ja hyvin opastettuja; bussit pysähtyvät noin 15 minuutin välein lähellä saapuvien ja lähtevien aluetta.`,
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
    slug: "julkinen-liikenne",
    enSlug: "public-transport",
    added: "2026-11-15",
    checked: CHECKED_NOV,
    nav: "Julkinen liikenne",
    title: "Julkinen liikenne Uudessa-Seelannissa: Auckland, Wellington, Christchurch ja Queenstown",
    description:
      "Miten matkailija maksaa bussi- ja junamatkat kussakin kaupungissa, lentokenttäyhteydet, hintakatot ja Interislander-lautta – liikennöitsijöiden tietojen mukaan.",
    related: ["lentoasemat-uusi-seelanti", "autolla-ajo-uudessa-seelannissa", "raha-ja-juomarahat", "puhelin-ja-sim-kortti"],
    blocks: [
      {
        p: `Kukin alue hoitaa omaa julkista liikennettään omalla matkakortillaan. Useissa kaupungeissa voit maksaa lähimaksulla pankkikortilla, mutta säännöt vaihtelevat paikkakunnittain. Alla kerrotaan, mitä kukin liikennöitsijä ilmoittaa.`,
      },
      { h2: "Auckland: lentoasemalta kaupunkiin" },
      {
        ul: [
          `Oranssi AirportLink-bussi yhdistää Aucklandin lentoaseman Puhinui Stationiin ja Manukau Bus Stationiin.`,
          `Puhinui Stationilta se lähtee 10 minuutin välein kello 4.30–0.40 joka päivä.`,
          `Puhinui Stationilta kansainväliselle terminaalille matka kestää 18–20 minuuttia ja kotimaan terminaalille 13–17 minuuttia.`,
          `Puhinuista East West Line- ja South City Line -linjojen junat kulkevat Karanga-a-Hapeen, Te Waihorotiuhun ja Waitematāan.`,
          `Vaihtoehtoisesti linja 38 kulkee lentoaseman ja Onehungan välillä Māngere Town Centren kautta; Onehungasta lentoasemalle matka kestää 30–35 minuuttia.`,
          `Kun junat eivät kulje rakennustöiden vuoksi, käytä korvaavaa bussia Puhinuihin.`,
        ],
      },
      { h2: "Auckland: maksaminen" },
      {
        p: `Auckland Transport hyväksyy AT HOP -kortin, lähimaksua tukevat debit- tai luottokortit (Visa, Mastercard, American Express, UnionPay) sekä älypuhelimen tai älykellon.`,
      },
      {
        ul: [
          `AT HOP -kortti maksaa henkilökohtaisesti ostettuna NZ$5 (ostettaessa vähintään NZ$1:n lataus) tai automaatista NZ$25, johon sisältyy NZ$20:n saldo. Sitä myydään Aucklandin lentoaseman kotimaan ja kansainvälisellä terminaalilla.`,
          `Lähimaksut veloitetaan aikuisten HOP-hinnalla.`,
          `Jokaisen matkustajan on leimattava sisään ja ulos omalla lähimaksukortillaan tai laitteellaan; lähimaksulla ei voi maksaa muiden puolesta.`,
          `AT HOP -kortilla maksat 7 päivän aikana enintään NZ$50. Lähimaksussa tätä 7 päivän kattoa ei ole, vaan sen sijaan on NZ$20:n päiväkatto.`,
          `Vaihtaessasi sinun on leimattava sisään 30 minuutin kuluessa uloskirjautumisesta ja päätettävä matka 4 tunnin kuluessa.`,
          `Fullers360-lautat Waihekeen ja matkailulautat eivät kuulu lähimaksun piiriin.`,
          `Paperilippuja on vain juniin ja lauttoihin, ei busseihin.`,
          `Jos lähimaksulla tehtyjen matkojesi summa ylittää yhden päivän aikana NZ$35, ne voivat näkyä tiliotteella kahtena veloituksena.`,
        ],
      },
      { h2: "Wellington: Airport Express" },
      {
        ul: [
          `Metlinkin Airport Express (AX) liikennöi joka päivä 10–20 minuutin välein, aamun ja illan ensimmäisiä vuoroja lukuun ottamatta.`,
          `Wellingtonin rautatieasemalta lentoasemalle matka kestää noin 25–35 minuuttia.`,
          `Maksu suoritetaan kyydissä Snapperilla, käteisellä tai lähimaksulla.`,
          `Aikuiset: NZ$12,00 käteisellä tai lähimaksulla, NZ$9,23 Snapper-kortilla. Lapset: NZ$6,00 käteisellä tai lähimaksulla, NZ$4,62 Snapper-kortilla.`,
          `Airport Expressillä on oma lähimaksujärjestelmänsä: näytä korttiasi kerran bussin etuosan lukijalle noustessasi; ulos ei tarvitse leimata.`,
          `Ruuhka-ajan ulkopuoliset alennukset ja maksuttomat vaihdot eivät koske Airport Expressiä.`,
          `Yhdellä Snapper-kortilla voi leimata sisään enintään 5 henkilöä.`,
        ],
      },
      {
        p: `Metlink huomauttaa, että SuperGold-kortin ulkomaiset vastineet eivät oikeuta maksuttomiin matkoihin ruuhka-aikojen ulkopuolella.`,
      },
      { h2: "Christchurch: Motu Move" },
      {
        ul: [
          `Christchurchin, Selwynin ja Waimakaririn Metro-bussit ja -lautat käyttävät maksamiseen ja lippuihin Motu Move -järjestelmää.`,
          `Voit maksaa lähimaksulla luotto- tai debit-kortilla, myös Apple Paylla ja Google Paylla – mutta vain yhden henkilön osalta korttia tai laitetta kohden.`,
          `Jos et ole Christchurchissa, voit tilata Motu Move -kortteja verkosta hintaan NZ$10 kortti, vähimmäislatauksen ollessa NZ$5.`,
          `Kaikki Motu Moven maksutavat tukevat hintakattoja ja enintään kahta maksutonta vaihtoa 2 tunnin sisällä.`,
        ],
      },
      {
        note: `Christchurch Airportin mukaan Metrocard-kortit ja käteinen kelpaavat vielä Metro-busseissa, mutta niiden käyttö lopetetaan 23. marraskuuta 2026. Siitä päivästä alkaen Metro-matkoja ei voi enää maksaa Metrocardilla eikä käteisellä.`,
      },
      { h2: "Queenstown: Orbus ja Bee Card" },
      {
        ul: [
          `Orbus-verkkoa ylläpitää Otago Regional Council.`,
          `Rekisteröidyllä Bee Card -kortilla saat edullisimmat hinnat; kyydissä hyväksytään myös käteinen.`,
          `Rekisteröimättömillä korteilla sovelletaan aikuisten hintaa.`,
          `Bee Card -kortin saat verkosta, lentoaseman terminaalin PaperPlus-myymälästä tai aukioloaikoina Otago Regional Councilin toimistosta Franktonista.`,
          `Kun vaihdat 45 minuutin sisällä samalla Bee Card -kortilla, yksi vaihto on maksuton.`,
        ],
      },
      { h2: "Saarten välillä ja junalla" },
      {
        p: `KiwiRailin Great Journeys New Zealand liikennöi Interislander-lauttaa Cookinsalmen yli Wellingtonin ja Pictonin välillä – 93 kilometrin ylitys kestää kolme ja puoli tuntia – sekä kolmea junareittiä: Northern Explorer (Auckland–Wellington), TranzAlpine (Christchurch–Greymouth) ja Coastal Pacific (Christchurch–Picton).`,
      },
      {
        note: `Kukin liikennöitsijä julkaisee hinnat, aikataulut ja muutokset itse. Tarkista matkapäiväsi tiedot kyseisen liikennöitsijän sivuilta.`,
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

export const FI_PRACTICAL: LangPage[] = RAW.map((p) => ({ ...p, checked: p.checked ?? CHECKED }));
