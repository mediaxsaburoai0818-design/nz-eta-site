import { FACTS as F } from "./_schema";
import type { LangPage } from "./_schema";

/*
 * Suomenkielinen versio oppaista (2026-12-19), mallina de-guides.ts.
 * Lukijat: Suomen passin haltijat — ilman ehtoja viisumivapaiden maiden listalla
 * (NZeTA, ei viisumia) ja eGate-listalla (lähde: nzeta-eligibility.md).
 * ⚠️ Luvut otetaan F:stä (data/facts.ts). Älä kirjoita niitä suoraan tekstiin.
 * ⚠️ Oleskelu: 3 kuukautta maahantuloa kohden (6 kuukautta koskee vain Britannian passeja).
 */

/* Tarkistuspäivä pages-guides.ts:n sivuille (= "15 November 2026") */
const CHECKED = "15. marraskuuta 2026";
/* = F.decisionTypical ("72 hours"). ⚠️ Muuta tätä, jos F muuttuu */
const DECISION = "72 tuntia";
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

export const fiGuides: LangPage[] = [
  /* ── required-documents ── */
  {
    slug: "tarvittavat-asiakirjat",
    enSlug: "required-documents",
    added: ADDED,
    nav: "Tarvittavat asiakirjat",
    title: "Mitä tarvitset NZeTA-hakemukseen",
    description:
      "Voimassa oleva passi, kasvokuva, sähköpostiosoite ja maksukortti. Millainen kuvan on oltava ja mitä muuta hakemuksessa kysytään.",
    related: ["nzeta-hakemus", "passin-voimassaolo", "lapset-ja-vauvat", "kasittelyaika"],
    blocks: [
      { p: `NZeTA-hakemus on lyhyt. Useimmille matkustajille riittää, että nämä neljä asiaa ovat valmiina.` },
      {
        p: `Suomen passi on ilman ehtoja virallisella viisumivapaiden maiden ja alueiden listalla. Suomen passilla haet siis NZeTA-matkustuslupaa etkä viisumia.`,
      },
      { source: INZ_WAIVER_LIST },
      { h2: "Neljä tärkeintä asiaa" },
      {
        ul: [
          `Passi, joka on voimassa matkasi ajan — lupa liitetään siihen.`,
          `Kasvokuva, joka otetaan hakemuksen aikana.`,
          `Sähköpostiosoite, jota pystyt lukemaan myös matkalla.`,
          `Luotto- tai debit-kortti maksua varten.`,
        ],
      },
      { h2: "Kuvasta" },
      {
        p: `Sovellus ottaa kuvan suoraan. Katso suoraan kameraan, huolehdi tasaisesta valaistuksesta, ota hattu ja aurinkolasit pois ja valitse rauhallinen tausta. Vältä erityisesti varjoja kasvoilla.`,
      },
      { h2: "Kysymykset, joihin sinun on vastattava" },
      {
        ul: [
          `Rikostausta, vaikka tuomiosta olisi kulunut pitkä aika.`,
          `Onko sinut karkotettu jostakin maasta tai onko sinulta evätty maahantulo.`,
          `Matkasi tarkoitus ja — risteilymatkustajilla — alus.`,
        ],
      },
      {
        note: `Vastaa totuudenmukaisesti. Tieto, joka on tarkistettava, viivästyttää päätöstä. Väärä tieto taas voi johtaa hylkäämiseen ja vaikuttaa myöhempiin hakemuksiin.`,
      },
    ],
  },

  /* ── status-check ── */
  {
    slug: "tilan-tarkistus",
    enSlug: "status-check",
    added: ADDED,
    nav: "Tilan tarkistus",
    title: "Näin tarkistat NZeTA-lupasi tilan",
    description:
      "Mihin vahvistus lähetetään, miten tarkistat olemassa olevan NZeTA-luvan ja mitä teet, jos sähköposti ei tule perille.",
    related: ["kasittelyaika", "virallinen-sivusto", "voimassaolo", "nzeta-hylatty"],
    blocks: [
      {
        p: `Päätös lähetetään sähköpostitse osoitteeseen, jonka annoit hakemuksessa. Mitään ei tarvitse tulostaa — lupa on liitetty sähköisesti passiisi.`,
      },
      { h2: "Jos sähköposti ei ole tullut perille" },
      {
        ul: [
          `Katso ensin roskaposti- tai mainoskansio.`,
          `Tarkista, onko hakemukseen kirjoittamassasi osoitteessa kirjoitusvirhe.`,
          `Immigration New Zealandilla on oma sivu tilan tarkistamiseen: nzeta.immigration.govt.nz/check-status.`,
          `Odota koko käsittelyajan verran, ennen kuin oletat, että jokin on mennyt pieleen.`,
        ],
      },
      { h2: "Vanhemman NZeTA-luvan tarkistaminen" },
      {
        p: `Jos hait lupaa yli ${F.validYears} vuotta sitten, NZeTA on vanhentunut. Jos et ole varma, onko lupasi yhä voimassa, tarkista se varmimmin Immigration New Zealandin virallisen kanavan kautta — ei kolmannen osapuolen sivustolla, joka kysyy passisi numeroa.`,
      },
      {
        note: `Kiinnitä huomiota siihen, mihin syötät passitietosi. Aitoja kanavia ovat vain immigration.govt.nz ja virallinen sovellus.`,
      },
    ],
  },

  /* ── six-months-in-12-months ── */
  {
    slug: "kuusi-kuukautta-kahdessatoista",
    enSlug: "six-months-in-12-months",
    added: ADDED,
    nav: `${F.stayMaxInTwelveMonths} kuukautta 12 kuukaudessa`,
    title: `Sääntö, joka todella rajaa oleskeluasi: ${F.stayMaxInTwelveMonths} kuukautta 12 kuukaudessa`,
    description: `${F.stayMonths} kuukautta maahantuloa kohden ei ole koko totuus: Uudessa-Seelannissa saa olla yhteensä enintään ${F.stayMaxInTwelveMonths} kuukautta 12 kuukauden aikana, riippumatta matkojen määrästä.`,
    related: ["oleskelun-pituus", "lahto-ja-paluu", "oleskelun-jatkaminen", "nzeta-vai-viisumi"],
    blocks: [
      {
        p: `Moni opas pysähtyy kohtaan ”${F.stayMonths} kuukautta maahantuloa kohden”. Se pitää paikkansa, mutta matkustajat kompastuvat yleensä toiseen rajaan. Immigration New Zealand rajaa myös kokonaisajan: Uudessa-Seelannissa saa vierailla ${2 * F.stayMaxInTwelveMonths} kuukauden aikana enintään ${F.stayMaxInTwelveMonths} kuukautta.`,
      },
      { h2: "Miksi lukuja on kaksi" },
      {
        p: `Maahantulokohtainen raja määrää, kuinka pitkä yksittäinen oleskelu saa olla: Suomen passilla ${F.stayMonths} kuukautta (${F.stayUkMonths} kuukautta koskee vain Britannian passeja). Sääntö ”${F.stayMaxInTwelveMonths} kuukautta ${2 * F.stayMaxInTwelveMonths} kuukaudessa” määrää, kuinka suuren osan vuodesta saat olla maassa yhteensä. Molempia rajoja on noudatettava.`,
      },
      { h2: "Mitä tämä tarkoittaa käytännössä" },
      {
        ul: [
          `Kaksi erillistä ${F.stayMonths} kuukauden oleskelua saman vuoden aikana vie sinut ${F.stayMaxInTwelveMonths} kuukauden ylärajaan.`,
          `Jakso on liukuva eikä kalenterivuosi — se lasketaan taaksepäin siitä päivästä, jona aiot saapua maahan.`,
        ],
      },
      { h2: `Jos olet jo käyttänyt ${F.stayMaxInTwelveMonths} kuukauttasi` },
      {
        p: `Immigration New Zealand on tässä yksiselitteinen: jos olet jo oleskellut Uudessa-Seelannissa ${F.stayMaxInTwelveMonths} kuukautta 12 kuukauden aikana, sinun on haettava matkailijaviisumia (Visitor Visa) ennen matkaa. Saapuminen NZeTA-luvalla ei silloin ole vaihtoehto, ja asia ratkeaa jo ennen koneeseen nousua.`,
      },
      { source: INZ_WAIVER },
      {
        note: `Myönnetty NZeTA ei kumoa tätä sääntöä. Se antaa luvan matkustaa, mutta ei vahvista, ettet olisi jo käyttänyt ${F.stayMaxInTwelveMonths} kuukauden kiintiötäsi.`,
      },
    ],
  },

  /* ── leaving-and-returning ── */
  {
    slug: "lahto-ja-paluu",
    enSlug: "leaving-and-returning",
    added: ADDED,
    nav: "Maasta poistuminen ja paluu",
    title: `Alkavatko ${F.stayMonths} kuukauttasi alusta, jos poistut maasta hetkeksi?`,
    description: `Käynti Australiassa ja takaisin ei anna uusia ${F.stayMonths} kuukautta. Mikä alkaa alusta, mikä ei, ja miksi toistuvat maahantulot herättävät kysymyksiä.`,
    related: ["kuusi-kuukautta-kahdessatoista", "oleskelun-pituus", "oleskelun-jatkaminen", "passin-voimassaolo"],
    blocks: [
      {
        p: `Viisumivapaassa maahantulossa Uuteen-Seelantiin tämä kohta ymmärretään usein väärin. Lyhyt vastaus on: ei. Käynti Australiassa tai Tyynenmeren saarella ja sen jälkeinen paluu eivät anna sinulle uusia ${F.stayMonths} kuukautta.`,
      },
      { h2: "Mikä alkaa alusta ja mikä ei" },
      {
        ul: [
          `Maahantulokohtainen aika alkaa todella alusta — jokainen uusi maahantulo on uusi, enintään ${F.stayMonths} kuukauden oleskelu.`,
          `Kokonaisraja ei — se on edelleen enintään ${F.stayMaxInTwelveMonths} kuukautta ${2 * F.stayMaxInTwelveMonths} kuukauden aikana.`,
          `NZeTA-lupaasi tämä ei vaikuta lainkaan: se on voimassa ${F.validYears} vuotta ja useita maahantuloja varten.`,
        ],
      },
      {
        p: `Maasta poistuminen ei siis luo uutta aikaa. Se vain jakaa jo käytettävissäsi olevan ajan useammalle oleskelulle. Jos olet käyttänyt ${F.stayMaxInTwelveMonths} kuukaudestasi 4, sinulle jää poistumisen ja paluun jälkeen jäljelle 2.`,
      },
      { h2: "Kokonaiskuva painaa yhtä paljon kuin laskutoimitus" },
      {
        p: `Rajavirkailijat tarkastelevat matkustushistoriaasi kokonaisuutena eivätkä jokaista maahantuloa erikseen. Joka poistuu maasta kolmen kuukauden välein kolmeksi päiväksi ja viettää muun vuoden Uudessa-Seelannissa, asuu siellä — leimoista riippumatta. Varaudu kysymyksiin siteistäsi Suomeen, työstäsi ja siitä, miten rahoitat pitkän oleskelun.`,
      },
      { h2: "Mitä kannattaa olla mukana palatessa" },
      {
        ul: [
          `Jatko- tai paluulippusi.`,
          `Todisteet riittävistä varoista — ${F.fundsPerMonth} kuukaudessa tai ${F.fundsPerMonthPrepaid} kuukaudessa, jos majoitus on jo maksettu.`,
          `Jotakin, mikä osoittaa, että palaat kotiin: työpaikka, vuokrasopimus, opiskelupaikka tai perhevelvoitteet.`,
        ],
      },
      { source: INZ_WAIVER },
      {
        note: `Jos suunnitelmasi todella vaatii yli ${F.stayMaxInTwelveMonths} kuukautta vuodessa, hae matkailijaviisumia ennen matkaa sen sijaan, että luottaisit toistuviin maahantuloihin.`,
      },
    ],
  },

  /* ── extending-your-stay ── */
  {
    slug: "oleskelun-jatkaminen",
    enSlug: "extending-your-stay",
    added: ADDED,
    nav: "Oleskelun jatkaminen",
    title: "Voiko viisumivapaata oleskelua Uudessa-Seelannissa jatkaa?",
    description:
      "NZeTA-lupaa itseään ei voi jatkaa. Matkailijaviisumia voi hakea Uudesta-Seelannista käsin — ja silloin ajoitus ratkaisee.",
    related: ["kuusi-kuukautta-kahdessatoista", "oleskelun-pituus", "nzeta-vai-viisumi", "sairaanhoito"],
    blocks: [
      {
        p: `NZeTA ei ole viisumi, eikä sille ole jatkamismenettelyä. ${F.validYears} vuotta voimassa oleva lupasi koskee oikeutta nousta koneeseen — ei oikeutta jäädä pidemmäksi aikaa. Joka haluaa jäädä viisumivapaata oleskelua pidemmäksi aikaa, tarvitsee toisenlaisen oleskeluaseman: matkailijaviisumin (Visitor Visa).`,
      },
      { h2: "Hae ennen kuin oleskelusi päättyy" },
      {
        p: `Hakemusta, jonka teet oleskellessasi vielä laillisesti Uudessa-Seelannissa, käsitellään aivan eri tavalla kuin sallitun oleskelun päättymisen jälkeen jätettyä. Heti kun ylität määräajan, oleskelet maassa laittomasti. Se vaikuttaa tuleviin hakemuksiin Uudessa-Seelannissa ja voi tuoda seurauksia myös muissa maissa. Älä anna päivämäärän kulua umpeen, kun vielä harkitset.`,
      },
      { h2: `${F.stayMaxInTwelveMonths} kuukauden yläraja on edelleen voimassa` },
      {
        p: `Myös matkailijaviisumia koskee vierailijoiden kokonaisraja. Immigration New Zealandin ohjeiden mukaan vierailija saa olla Uudessa-Seelannissa enintään ${F.stayMaxInTwelveMonths} kuukautta ${2 * F.stayMaxInTwelveMonths} kuukauden aikana; pidempi oleskelu on perusteltava erikseen.`,
      },
      { h2: "Mitä matkailijaviisumi vaatii mutta NZeTA ei" },
      {
        ul: [
          `Todisteet riittävistä varoista koko jatketulle ajalle.`,
          `Pidemmälle oleskelulle syy, joka sopii vierailuun.`,
          `Näyttöä siitä, että poistut maasta — siteet kotimaahasi.`,
          `Joissakin tapauksissa terveystodistuksia tai selvityksen nuhteettomuudesta.`,
        ],
      },
      { h2: "Mitä jatko ei sinulle anna" },
      {
        ul: [
          `Oikeutta tehdä työtä uusiseelantilaiselle työnantajalle.`,
          `Rajoittamatonta opiskelua — vierailijana opiskelu on rajattu ${F.studyMonthsInTwelveMonths} kuukauteen ${2 * F.stayMaxInTwelveMonths} kuukauden aikana.`,
          `Oleskeluoikeutta (Residence) tai reittiä sellaiseen.`,
        ],
      },
      { source: INZ_WAIVER },
      {
        note: `Hakemukset tehdään yksinomaan Immigration New Zealandille. Mikään kolmas osapuoli ei voi jatkaa oleskeluasi puolestasi, eikä mikään maksullinen palvelu nopeuta päätöstä.`,
      },
    ],
  },

  /* ── passport-validity ── */
  {
    slug: "passin-voimassaolo",
    enSlug: "passport-validity",
    added: ADDED,
    nav: "Passin voimassaolo",
    title: "Kuinka kauan passisi on oltava voimassa Uuden-Seelannin matkalla?",
    description: `Passin on oltava voimassa vähintään ${F.passportValidityMonths} kuukautta suunnitellun Uudesta-Seelannista lähdön jälkeen — ei maahantulosta laskien. Uusi passi tekee NZeTA-luvasta käyttökelvottoman.`,
    related: ["voimassaolo", "kaksoiskansalaisuus", "lapset-ja-vauvat", "oleskelun-pituus"],
    blocks: [
      {
        p: `Immigration New Zealand edellyttää, että passisi on voimassa vähintään ${F.passportValidityMonths} kuukautta sen päivän jälkeen, jona aiot lähteä Uudesta-Seelannista. Lue tämä tarkasti: aika lasketaan lähdöstä, ei maahantulosta. Passi, joka vanhenee neljä kuukautta laskeutumisen jälkeen, ei välttämättä riitä, jos aiot viipyä kolme kuukautta.`,
      },
      { h2: "Laske matkan päättymisestä" },
      {
        ul: [
          `Ota lähtökohdaksi suunniteltu lähtöpäiväsi Uudesta-Seelannista.`,
          `Lisää siihen ${F.passportValidityMonths} kuukautta.`,
          `Passisi on oltava voimassa vielä tuona päivänä.`,
        ],
      },
      { h2: "Uusi passi tarkoittaa uutta NZeTA-lupaa" },
      {
        p: `NZeTA on liitetty sähköisesti siihen passiin, jolla teit hakemuksen. Kun uusit passisi, lupa ei siirry uuteen passiin — vaikka sen ${F.validYears} vuotta eivät olisi vielä kuluneet umpeen. Sinun on haettava uusi lupa ennen matkaa.`,
      },
      { h2: "Matkusta sillä passilla, jolla hait luvan" },
      {
        p: `Jos sinulla on useampi kansalaisuus, lähtöselvityksessä esittämäsi passin on oltava se, johon NZeTA-lupasi on liitetty. Jos esität toisen passin, järjestelmä ei löydä lupaa, etkä pääse koneeseen.`,
      },
      { source: INZ_WAIVER },
      {
        note: `Vahingoittunut passi on oma riskinsä. Vesivahingon kärsinyt tai repeytynyt henkilötietosivu voidaan hylätä, vaikka voimassaoloaika riittäisi, eikä NZeTA-sovellus välttämättä pysty lukemaan sirua.`,
      },
    ],
  },

  /* ── customs-allowances ── */
  {
    slug: "tullittomat-maarat",
    enSlug: "customs-allowances",
    added: ADDED,
    nav: "Tullittomat määrät",
    title: "Tullittomat määrät Uudessa-Seelannissa: tavarat, alkoholi, tupakka ja käteinen",
    description: `Yli ${F.customsGoodsAllowance} arvoiset tavarat, yli ${F.customsCigarettes} savuketta ja vähintään ${F.customsCashThreshold} käteistä on ilmoitettava saapuessa.`,
    related: ["bioturvallisuus", "saapumisilmoitus", "laakkeet", "raha-ja-juomarahat"],
    blocks: [
      {
        p: `Tulli ja bioturvallisuus ovat kaksi erillistä tarkastusta omine sääntöineen. Bioturvallisuudessa on kyse kaikesta, mikä voisi vahingoittaa Uuden-Seelannin luontoa; tullissa veroista, GST:stä ja kielletyistä tavaroista. Voit läpäistä toisen tarkastuksen ja jäädä kiinni toisessa.`,
      },
      { h2: "Ulkomailta ostetut tavarat" },
      {
        p: `Ulkomailta tai verovapaasti ostetut tavarat, joiden yhteisarvo ylittää ${F.customsGoodsAllowance}, on ilmoitettava — lahjat mukaan lukien. Matkaseuralaiset eivät voi yhdistää tullittomia määriään suuremmaksi summaksi.`,
      },
      { h2: "Alkoholi ja tupakka" },
      {
        ul: [
          `Alkoholin ja tupakan tullittomat määrät koskevat vasta ${F.customsAlcoholAgeMin} vuotta täyttäneitä.`,
          `Alkoholi: yli ${F.customsSpiritsBottles} pulloa väkeviä (kukin enintään 1,125 litraa) ja yli ${F.customsWineBeerLitres} litraa viiniä tai olutta on ilmoitettava.`,
          `Tupakka: yli ${F.customsCigarettes} savuketta tai ${F.customsCigarettes} grammaa tupakkatuotteita on ilmoitettava.`,
        ],
      },
      { h2: "Käteinen" },
      {
        p: `Jos sinulla on mukanasi ${F.customsCashThreshold} tai enemmän — tai vastaava summa muussa valuutassa —, se on ilmoitettava. Tähän lasketaan setelien lisäksi myös matkašekit, pankkišekit ja maksumääräykset. Ilmoittaminen ei ole ongelma; ilmoittamatta jättäminen on.`,
      },
      { h2: "Mitä virhe maksaa" },
      {
        p: `Väärästä tai virheellisestä ilmoituksesta seuraa välitön ${F.biosecurityInstantFine} sakko — sama summa kuin ilmoittamatta jätetyistä bioturvallisuusriskin aiheuttavista tavaroista.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — On your arrival",
          url: "https://www.customs.govt.nz/travel-to-and-from-new-zealand/travel-by-air/on-your-arrival",
        },
      },
      {
        note: `Matkalla Uuteen-Seelantiin tehdyt tax free -ostokset lasketaan myös tavaroiden tullittomaan määrään. Se, että ostit ne turvatarkastuksen jälkeiseltä alueelta, ei muuta asiaa.`,
      },
    ],
  },

  /* ── medicines ── */
  {
    slug: "laakkeet",
    enSlug: "medicines",
    added: ADDED,
    nav: "Lääkkeet matkalla",
    title: "Reseptilääkkeiden vieminen Uuteen-Seelantiin",
    description: `Reseptilääkkeitä saa tuoda enintään ${F.medsMonthsPrescription} kuukauden tarpeeseen, huumausainelääkkeitä vain ${F.medsMonthsControlled} kuukauden tarpeeseen. Molemmat vaativat selvityksen ja ilmoituksen.`,
    related: ["tullittomat-maarat", "saapumisilmoitus", "terveydenhuolto", "nesteet-kasimatkatavarat"],
    blocks: [
      {
        p: `Uusi-Seelanti käsittelee omaan käyttöön tuotuja lääkkeitä maahantuontina, ja säännöt riippuvat siitä, mistä lääkkeestä on kyse. Virhe tässä on yksi harvoista tavoista, joilla mutkattomasta saapumisesta tulee pitkä keskustelu rajalla.`,
      },
      { h2: "Kaksi rajaa" },
      {
        ul: [
          `Reseptilääkkeet: enintään ${F.medsMonthsPrescription} kuukauden tarve.`,
          `Ehkäisypillerit: enintään ${F.medsMonthsContraceptive} kuukauden tarve.`,
          `Lääkkeet, jotka ovat myös huumausaineiksi luokiteltuja (controlled drugs): vain ${F.medsMonthsControlled} kuukauden tarve.`,
        ],
      },
      {
        p: `Huumausaineiksi luokitellut lääkkeet ovat se hankala kohta. Niihin kuuluu vahvoja kipulääkkeitä, osa ADHD-lääkkeistä ja osa unilääkkeistä, vaikka niitä määrättäisiin kotimaassa aivan tavallisesti.`,
      },
      { h2: "Mitä sinulla on oltava mukana" },
      {
        ul: [
          `Kopio reseptistä tai lääkärin todistus siitä, että sinua hoidetaan kyseisellä lääkkeellä.`,
          `Lääke merkityssä alkuperäispakkauksessa — ei dosetissa.`,
          `Huumausaineiksi luokiteltujen lääkkeiden kohdalla todistuksessa olisi hyvä mainita lääkkeen nimi ja vahvuus.`,
        ],
      },
      { h2: "Ilmoittaminen" },
      {
        p: `Lääkkeet ilmoitetaan New Zealand Traveller Declaration -ilmoituksessa. Huumausaineiksi luokitellut lääkkeet on ilmoitettava. Ilmoittaminen ei ole ongelma; saapuminen ilmoittamattoman huumausainelääkkeen kanssa on.`,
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
        note: `Jos matkasi kestää pidempään kuin sallittu määrä riittää, järjestä hoito Uudessa-Seelannissa sen sijaan, että toisit enemmän mukanasi. Sallitun määrän ylittävä osa katsotaan maahantuonniksi eikä enää omaksi käytöksi.`,
      },
    ],
  },

  /* ── cruise-passengers ── */
  {
    slug: "risteily",
    enSlug: "cruise-passengers",
    added: ADDED,
    nav: "Risteily",
    title: "Risteilymatkustajat tarvitsevat NZeTA-luvan — kansalaisuudesta riippumatta",
    description:
      "Kun saavut risteilyaluksella, viisumivapaiden maiden listalla ei ole merkitystä: jokainen matkustaja tarvitsee NZeTA-luvan, myös vauvat.",
    related: ["voimassaolo", "lapset-ja-vauvat", "nzeta-hakemus", "saapumisilmoitus"],
    blocks: [
      {
        p: `Tämä sääntö toimii toisin kuin moni odottaa. Lentomatkoilla NZeTA on tarkoitettu vain viisumivapaiden maiden passeille. Risteilyillä se koskee kaikkia — passista riippumatta. Sinulle Suomen passin haltijana lopputulos on sama: tarvitset NZeTA-luvan kummassakin tapauksessa.`,
      },
      { h2: "Miksi risteilyillä on toisin" },
      {
        p: `Risteilyalus käy muutamassa päivässä useassa satamassa. Sen sijaan, että jokainen matkustaja tarkastettaisiin erikseen jokaisessa satamassa, Uusi-Seelanti vaatii luvan etukäteen kaikilta matkustajilta ja käsittelee aluksen saapumisen kokonaisuutena.`,
      },
      { h2: "Mitä tämä tarkoittaa käytännössä" },
      {
        ul: [
          `Jokainen matkustaja tarvitsee oman NZeTA-luvan, myös vauvat.`,
          `Kansalaisuus ei vapauta — viisumivapaiden maiden lista ei ole tässä ratkaiseva.`,
          `Hae NZeTA ennen kuin nouset alukseen, älä vasta ensimmäisessä uusiseelantilaisessa satamassa.`,
        ],
      },
      { h2: "Älä luota varustamoon" },
      {
        p: `Jotkin varustamot muistuttavat matkustajiaan asiasta, toiset eivät — vastuu on joka tapauksessa sinulla. Jos sinua ei päästetä alukseen risteilyn alussa, se on pahempi kuin käännytys lentoasemalla, sillä alus lähtee ilman sinua.`,
      },
      { source: INZ_NZETA },
      {
        note: `Lupa on voimassa ${F.validYears} vuotta. Yksi hakemus kattaa siis myös muut risteilyt tänä aikana — kunhan passisi on edelleen sama.`,
      },
    ],
  },

  /* ── if-declined ── */
  {
    slug: "nzeta-hylatty",
    enSlug: "if-declined",
    added: ADDED,
    nav: "NZeTA hylätty",
    title: "Mitä tapahtuu, jos NZeTA-hakemuksesi hylätään",
    description:
      "Hylätty NZeTA ei tarkoita matkan loppua. Uusi hakemus samoilla tiedoilla ei kuitenkaan muuta lopputulosta. Mitä seuraavaksi.",
    related: ["kasittelyaika", "nzeta-vai-viisumi", "tilan-tarkistus", "yleiset-virheet"],
    blocks: [
      {
        p: `Useimmat NZeTA-hakemukset hyväksytään automaattisesti. Jos hakemusta ei hyväksytä, se joko ohjataan virkailijan käsittelyyn — mikä vain kestää pidempään — tai hylätään. Nämä ovat kaksi eri asiaa, ja ne vaativat erilaisen reaktion.`,
      },
      { h2: "Selvitä ensin, kummasta on kyse" },
      {
        ul: [
          `Käsittely kesken: päätös tehdään tavallisesti ${DECISION} kuluessa, joskus kauemmin. Odota sen sijaan, että hakisit uudelleen.`,
          `Hylätty: hakemuksesi on käsitelty ja hylätty. Uusi NZeTA-hakemus samoilla tiedoilla johtaa samaan lopputulokseen.`,
        ],
      },
      { h2: "Miksi NZeTA-hakemuksia hylätään" },
      {
        ul: [
          `Passisi ei kuulu viisumivapauden piiriin.`,
          `Syötetyt tiedot eivät vastaa passia.`,
          `Rikostaustaa tai maahanmuuttohistoriaa koskevat vastaukset, jotka edellyttävät täyttä tarkastusta.`,
          `Olet jo käyttänyt vierailuaikasi kiintiön.`,
        ],
      },
      { h2: "Mitä voit tehdä sen sijaan" },
      {
        p: `Jos syynä on syöttövirhe, sen korjaaminen ja uudelleen hakeminen on asianmukaista. Jos NZeTA ei sovellu sinulle, reitti kulkee matkailijaviisumin kautta — se on laajempi hakemus, jonka käsittelee virkailija. Älä tee NZeTA-hakemusta toisensa perään toivoen erilaista tulosta: tällainen toiminta kirjautuu itsessään osaksi tietojasi.`,
      },
      { h2: "Älä anna kolmannen osapuolen ”korjata” asiaa" },
      {
        p: `Yhdelläkään välittäjällä ei ole vaikutusvaltaa päätökseen, eikä kukaan voi hakea muutosta puolestasi. Hakemukset tehdään yksinomaan Immigration New Zealandille: ${F.feeApp} sovelluksessa tai ${F.feeWeb} verkkosivuston kautta.`,
      },
      { source: INZ_NZETA },
      {
        note: `Myönnettykään NZeTA ei takaa maahanpääsyä. Siitä päättää rajaviranomainen saapuessasi, ja käännytys rajalla on eri asia kuin hylätty NZeTA.`,
      },
    ],
  },

  /* ── dual-nationals ── */
  {
    slug: "kaksoiskansalaisuus",
    enSlug: "dual-nationals",
    added: ADDED,
    nav: "Kaksoiskansalaisuus",
    title: "Kaksoiskansalaisuus: kummalla passilla haet NZeTA-lupaa?",
    description:
      "NZeTA on sidottu täsmälleen yhteen passiin, ja sillä sinun on myös matkustettava. Toinen kansalaisuus ei ole ongelma — väärä passi lähtöselvityksessä on.",
    related: ["passin-voimassaolo", "voimassaolo", "yleiset-virheet", "nzeta-hakemus"],
    blocks: [
      {
        p: `Sääntö on lyhyt: NZeTA on liitetty sähköisesti siihen passiin, jolla hait lupaa, ja juuri sillä passilla sinun on matkustettava. Kaikki muu seuraa tästä.`,
      },
      { h2: "Kumman passin valitset" },
      {
        ul: [
          `Passin on oltava viisumivapaasta maasta tai alueelta — muuten NZeTA ei ole mahdollinen kyseisellä asiakirjalla. Suomen passi täyttää tämän ehdon.`,
          `Jos vain toinen passeistasi kelpaa, käytä sitä.`,
          `Jos molemmat kelpaavat, valitse se, joka sinulla todella on mukana ja jonka esität lähtöselvityksessä.`,
        ],
      },
      { h2: "Missä asiat menevät pieleen" },
      {
        p: `Lentoyhtiö vertaa kädessäsi olevaa passia rekisteriin. Jos NZeTA on liitetty toiseen passiisi, järjestelmä ei löydä mitään — ja juuri sen mukaan lähtöselvityksen henkilökunta toimii.`,
      },
      { h2: "Jos uusit toisen passeistasi" },
      {
        p: `Uusi passi tarkoittaa uutta NZeTA-lupaa, vaikka lupa muuten olisi voimassa ${F.validYears} vuotta. Tämä koskee sitä passia, johon NZeTA on liitetty.`,
      },
      { h2: "Uuden-Seelannin kansalaisuus" },
      {
        p: `Jos toinen kansalaisuuksistasi on Uuden-Seelannin, matkusta Uuden-Seelannin passilla, jolloin et tarvitse NZeTA-lupaa lainkaan. Hakemus toisella passillasi ei muuta tätä.`,
      },
      { source: INZ_NZETA },
    ],
  },

  /* ── children-and-infants ── */
  {
    slug: "lapset-ja-vauvat",
    enSlug: "children-and-infants",
    added: ADDED,
    nav: "Lapset ja vauvat",
    title: "Tarvitsevatko lapset ja vauvat oman NZeTA-luvan?",
    description:
      "Kyllä. Jokainen matkustaja tarvitsee omalla nimellään olevan NZeTA-luvan — myös vauvat, jotka matkustavat vanhemman sylissä ilman omaa istuinpaikkaa.",
    related: ["hinta", "tarvittavat-asiakirjat", "passin-voimassaolo", "risteily"],
    blocks: [
      {
        p: `Kyllä — jokainen matkustaja tarvitsee oman luvan, myös vauvat. Perhehakemusta ei ole, eikä lasta voi lisätä vanhemman lupaan. Jokaisella on oma passi ja siten myös oma NZeTA.`,
      },
      { h2: "Tämä koskee myös" },
      {
        ul: [
          `Vauvoja, jotka matkustavat vanhemman sylissä ilman omaa istuinpaikkaa.`,
          `Lapsia, jotka ovat vanhempien varauksessa mutta joilla on oma passi.`,
          `Kaikenikäisiä risteilymatkustajia.`,
        ],
      },
      { h2: "Hakemus lapselle" },
      {
        ul: [
          `Käytä lapsen passitietoja, älä vanhemman.`,
          `Kuvaa koskevat vaatimukset pätevät myös lapsiin — kiinnitä niihin erityistä huomiota vauvojen kohdalla.`,
          `Jokainen hakemus maksaa ${F.feeApp} sovelluksessa tai ${F.feeWeb} verkkosivuston kautta, ja lisäksi ${F.ivl} maksu, kun se peritään.`,
        ],
      },
      { h2: "Laske kustannukset koko perheelle" },
      {
        p: `Nelihenkinen perhe tekee neljä erillistä hakemusta ja maksaa maksun neljä kertaa. Kun jokainen hakemus tehdään sovelluksella, säästö on henkeä kohden ${F.feeApp} ja ${F.feeWeb} välinen erotus — ja se kertyy.`,
      },
      { h2: "Lasten passit vanhenevat aiemmin" },
      {
        p: `Lasten passit myönnetään lyhyemmäksi ajaksi kuin aikuisten passit. NZeTA on voimassa ${F.validYears} vuotta, mutta lapsen passi voi vanhentua sitä ennen — ja silloin myöskään NZeTA-lupaa ei voi enää käyttää. Tarkista viimeinen voimassaolopäivä, ennen kuin oletat viime vuonna saadun luvan kattavan myös tämän vuoden matkan.`,
      },
      { source: INZ_WAIVER },
    ],
  },

  /* ── australian-citizens-and-residents ── */
  {
    slug: "australian-kansalaiset-ja-asukkaat",
    enSlug: "australian-citizens-and-residents",
    added: ADDED,
    nav: "Asuinpaikka Australiassa",
    title: "Australian kansalaiset eivät tarvitse NZeTA-lupaa, pysyvän oleskeluluvan haltijat tarvitsevat",
    description:
      "Australian kansalaiset eivät tarvitse Uuteen-Seelantiin viisumia eivätkä NZeTA-lupaa. Joilla on Australiassa vain pysyvä oleskelulupa, tarvitsevat luvan ennen lähtöä.",
    related: ["kaksoiskansalaisuus", "mika-on-nzeta", "nzeta-hakemus", "mika-matkustuslupa"],
    blocks: [
      {
        p: `Tämä sivu koskee sinua, jos asut Australiassa tai sinulla on Suomen kansalaisuuden lisäksi myös Australian kansalaisuus. Uusi-Seelanti kohtelee Australian kansalaisuutta ja Australian pysyvää oleskelulupaa (Permanent Residence) eri tavoin — tämä kannattaa tietää ennen varaamista.`,
      },
      { h2: "Jos olet Australian kansalainen" },
      {
        p: `Et tarvitse viisumia etkä NZeTA-lupaa. Immigration New Zealand lukee Australian kansalaiset niihin matkustajiin, jotka eivät tarvitse kumpaakaan. Matkustat silti Australian passillasi ja täytät saapumisilmoituksen kuten kaikki muutkin. Jos sinulla on myös Suomen passi, ratkaisevaa on se, kummalla passilla matkustat — katso kaksoiskansalaisuutta käsittelevä sivu.`,
      },
      { h2: "Jos sinulla on pysyvä oleskelulupa Australiassa" },
      {
        p: `Tarvitset NZeTA-luvan. Pysyvä oleskelulupa Australiassa ei tuo mukanaan samaa maahantulo-oikeutta kuin kansalaisuus, ja lentoyhtiöt tarkistavat ennen koneeseen nousua, että lupa on olemassa. Suomen passillasi haet sitä kuten kuka tahansa muu matkustaja — ennen matkaa, ei lentoasemalla.`,
      },
      {
        note: `Australian viisumi ei ole sama asia kuin Australian pysyvä oleskelulupa. Jos et ole varma, kumpi sinulla on, tarkista Department of Home Affairsin myöntöpäätös (grant letter), ennen kuin luotat siihen.`,
      },
      { h2: "Jatkomatka Australiaan" },
      {
        p: `Jos matkustat Uuden-Seelannin kautta Australiaan tai sieltä pois, tarvitset Australiaan saapumiseen Australian hallituksen myöntämän voimassa olevan viisumin. Uusi-Seelanti ei myönnä sitä, eikä NZeTA korvaa sitä.`,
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
    slug: "sairaanhoito",
    enSlug: "medical-treatment",
    added: ADDED,
    nav: "Sairaanhoito",
    title: "Hoitoon Uuteen-Seelantiin? NZeTA ei riitä",
    description:
      "Jos matkan tarkoitus on sairaanhoito, Immigration New Zealand edellyttää Medical Treatment Visitor Visa -viisumia. NZeTA ei kata sitä.",
    related: ["terveydenhuolto", "nzeta-vai-viisumi", "oleskelun-jatkaminen", "laakkeet"],
    blocks: [
      {
        p: `NZeTA kattaa tavanomaiset vierailut — loman, sukulaisvierailut ja liiketapaamiset. Joka matkustaa nimenomaan saadakseen hoitoa, kuuluu toisten sääntöjen piiriin.`,
      },
      { h2: "Mitä tarvitaan sen sijaan" },
      {
        p: `Immigration New Zealand ohjaa hoitoon saapuvat matkustajat Medical Treatment Visitor Visa -viisumiin. Se on viisumihakemus omine vaatimuksineen, eikä siihen voi käyttää NZeTA-lupaa.`,
      },
      { h2: "Jos sairastut matkan aikana" },
      {
        p: `Kyse on eri tilanteesta. Hoito vierailun aikana sattuneen asian vuoksi ei ole sama kuin matka hoidon saamiseksi. Jos joudut sen vuoksi jäämään pidemmäksi aikaa kuin oleskelusi sallii, kyse on oleskelun jatkamisesta — ja se kannattaa ottaa esiin ennen kuin nykyinen oleskelusi päättyy.`,
      },
      {
        note: `Uuden-Seelannin julkinen terveydenhuolto ei kata useimpia vierailijoita. Ota ennen lähtöä matkavakuutus, joka kattaa sairauskulut, olipa matkasi syy mikä tahansa.`,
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
    slug: "nzeta-vai-viisumi",
    enSlug: "nzeta-or-visitor-visa",
    added: ADDED,
    nav: "NZeTA vai viisumi?",
    title: "NZeTA vai matkailijaviisumi: mitä todella tarvitset?",
    description: `NZeTA kattaa lyhyet vierailut viisumivapaan maan passilla. Pidemmät oleskelut, työnteko, yli ${F.studyMonthsInTwelveMonths} kuukauden opiskelu ja sairaanhoito vaativat viisumin.`,
    related: ["mika-on-nzeta", "oleskelun-pituus", "tyo-ja-opiskelu", "sairaanhoito"],
    blocks: [
      {
        p: `Useimpien matkustajien on vastattava vain kahteen kysymykseen: kuuluuko passini viisumivapauden piiriin, ja mahtuuko matkani vierailun puitteisiin? Jos vastaus on kumpaankin kyllä, NZeTA on oikea reitti. Suomen passi on ilman ehtoja virallisella viisumivapaiden maiden listalla — sinun kohdallasi ratkaisee siis toinen kysymys.`,
      },
      { source: INZ_WAIVER_LIST },
      { h2: "NZeTA riittää, jos" },
      {
        ul: [
          `sinulla on viisumivapaan maan tai alueen passi.`,
          `oleskelet kerrallaan enintään ${F.stayMonths} kuukautta (${F.stayUkMonths} kuukautta koskee vain Britannian passin haltijoita).`,
          `et tee työtä etkä opiskele yli ${F.studyMonthsInTwelveMonths} kuukautta.`,
        ],
      },
      { h2: "Tarvitset sen sijaan matkailijaviisumin, jos" },
      {
        ul: [
          `passisi ei ole viisumivapaiden maiden listalla.`,
          `haluat oleskella pidempään kuin viisumivapaus sallii.`,
          `olet ollut maassa jo ${F.stayMaxInTwelveMonths} kuukautta viimeisten 12 kuukauden aikana.`,
          `matkustat sairaanhoitoon.`,
          `vaihdat konetta muulla lentoasemalla kuin Aucklandissa.`,
        ],
      },
      { h2: "Hintaero on suuri" },
      {
        p: `NZeTA maksaa virallisessa sovelluksessa ${F.feeApp}, ja lisäksi tulee ${F.ivl} maksu, yhteensä siis ${F.totalApp}. Matkailijaviisumi on selvästi kalliimpi, ja sen käsittely kestää pidempään. Senkin vuoksi kannattaa tarkistaa ennen maksamista, mikä koskee sinua.`,
      },
      {
        note: `Immigration New Zealandilla on tarkistustyökalu, joka vastaa tähän kysymykseen täsmällisesti sinun passisi ja matkasi osalta. Käytä sitä sen sijaan, että tekisit johtopäätöksiä tiivistelmän perusteella — tämänkään.`,
      },
      {
        source: {
          label: "Immigration New Zealand — Check if you need a visa or an NZeTA",
          url: "https://www.immigration.govt.nz/new-zealand-visas/visas/visa/nzeta",
        },
      },
    ],
  },

  /* ── common-mistakes (pages-guides.ts, tarkistettu 15 November 2026) ── */
  {
    slug: "yleiset-virheet",
    enSlug: "common-mistakes",
    added: ADDED,
    checked: CHECKED,
    nav: "Yleiset virheet",
    title: "Tyypilliset NZeTA-virheet — ja miten vältät ne",
    description:
      "Väärä passi, poikkeavat tiedot, liian myöhäinen hakemus, unohtunut NZTD: virheet, jotka voivat estää koneeseen pääsyn, kukin virallisten ohjeiden pohjalta.",
    related: ["nzeta-hakemus", "kaksoiskansalaisuus", "saapumisilmoitus", "nzeta-sovellus"],
    blocks: [
      {
        p: `Jokainen seuraavista kohdista perustuu siihen, mitä Immigration New Zealand ja Uuden-Seelannin tulli (New Zealand Customs) ovat julkaisseet. Useimmat on helppo välttää, kun tunnet ne ennen hakemista.`,
      },
      { h2: "1. NZeTA-luvan hakeminen eri passilla" },
      {
        p: `Immigration New Zealandin mukaan NZeTA-lupaa on haettava passilla, ja nimenomaan samalla passilla, jolla matkustat. Jos sinulla on useampi passi, hae lupaa sillä, jonka esität lähtöselvityksessä.`,
      },
      { h2: "2. Tiedot, jotka eivät vastaa passia" },
      {
        p: `NZeTA-lupasi tietojen on aina vastattava sen passin tietoja, jolla matkustat Uuteen-Seelantiin. Vertaa nimeä, passin numeroa ja päivämääriä itse passiin ennen hakemuksen lähettämistä.`,
      },
      { h2: "3. Hakeminen liian lähellä lähtöä" },
      {
        p: `Immigration New Zealand pyytää varaamaan ${DECISION}. Käsittely voi sen omien tietojen mukaan kestää jopa 3 päivää ja pidempäänkin, jos asiaa on selvitettävä tarkemmin. Hae NZeTA hyvissä ajoin ennen lähtöä.`,
      },
      { h2: "4. Oletus, että yksi hakemus kattaa koko perheen" },
      {
        p: `Verkkosivustolla jokaiselle matkustajalle tarvitaan oma hakemus. Virallisessa sovelluksessa voit hakea NZeTA-lupaa enintään 10 henkilölle kerralla.`,
      },
      { h2: "5. Saapuminen lähtöselvitykseen ilman vahvistusta" },
      {
        p: `Immigration New Zealandin mukaan NZeTA-luvan vahvistussähköpostin on oltava mukanasi lähtöselvityksessä. Säilytä se niin, että saat sen auki lentoasemalla.`,
      },
      { h2: "6. Epävirallisen kanavan käyttäminen" },
      {
        p: `Immigration New Zealand suosittelee hakemaan NZeTA-lupaa virallisen verkkosivuston tai virallisen sovelluksen kautta. Molempien kanavien osoitteet löydät virallista sivustoa ja sovellusta käsittelevältä sivultamme.`,
      },
      { h2: "7. New Zealand Traveller Declaration -ilmoituksen unohtaminen" },
      {
        p: `NZeTA ja New Zealand Traveller Declaration (NZTD) ovat kaksi eri asiaa. New Zealand Customsin mukaan jokaisen Uuteen-Seelantiin saapuvan on täytettävä NZTD.`,
      },
      { h2: "8. Kauttakulun sekoittaminen välilaskuun" },
      {
        ul: [
          `Kauttakulku Uuden-Seelannin kautta on mahdollinen vain Auckland International Airportin kautta.`,
          `Sinun on pysyttävä lentoaseman kauttakulkualueella.`,
          `Kauttakulkualueella saa olla enintään 24 tuntia. Joka joutuu viipymään yli 24 tuntia, ei ole kauttakulkumatkustaja.`,
        ],
      },
      { h2: "9. 12 kuukauden rajan unohtaminen" },
      {
        p: `Immigration New Zealandin mukaan Uudessa-Seelannissa saa olla 12 kuukauden aikana enintään ${F.stayMaxInTwelveMonths} kuukautta. Laske siis aiemmat oleskelusi yhteen ennen seuraavan matkan suunnittelua. Lisäksi sinulla on oltava käytettävissäsi vähintään ${F.fundsPerMonth} kuukaudessa tai ${F.fundsPerMonthPrepaid} kuukaudessa, jos majoituksesi on jo maksettu.`,
      },
      {
        note: `Jos et ole varma, koskeeko jokin näistä kohdista matkaasi, tarkista asia ennen lähtöä Immigration New Zealandin NZeTA-sivulta.`,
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
    slug: "nzeta-sovellus",
    enSlug: "nzeta-app",
    added: ADDED,
    checked: CHECKED,
    nav: "NZeTA-sovellus",
    title: "Virallinen NZeTA-sovellus: mitä se tekee ja kuka sen julkaisee",
    description:
      "Maksuton NZeTA-sovellus on Uuden-Seelannin MBIE-ministeriön julkaisema. iOS ja Android, enintään 10 henkilöä yhdellä maksulla, edullisempi kuin verkkosivusto.",
    related: ["nzeta-hakemus", "virallinen-sivusto", "lapset-ja-vauvat", "yleiset-virheet"],
    blocks: [
      {
        p: `Immigration New Zealand tarjoaa kaksi tapaa hakea NZeTA-lupaa: verkkosivuston ja mobiilisovelluksen. Sovelluksen julkaisija on Uuden-Seelannin Ministry of Business, Innovation and Employment (MBIE), joka kuvaa sitä Uuden-Seelannin hallituksen maksuttomaksi, viralliseksi sovellukseksi.`,
      },
      { h2: "Mistä saat sen" },
      {
        ul: [
          `Apple App Store (iOS): nimellä NZeTA, kehittäjä Ministry of Business, Innovation and Employment.`,
          `Google Play (Android): kehittäjä Ministry Of Business, Innovation & Employment, paketin nimi nz.govt.mbie.eta.`,
          `Linkit kumpaankin sovelluskauppaan löytyvät Immigration New Zealandin NZeTA-sivulta.`,
        ],
      },
      {
        p: `Lataus on maksuton. Hakemuksen ja maksut, International Visitor Conservation and Tourism Levy (IVL) mukaan lukien, hoidat sovelluksessa.`,
      },
      { h2: "Mitä sovellus tekee" },
      {
        ul: [
          `Se skannaa passisi ja siirtää tietosi hakemukseen.`,
          `Se skannaa luotto- tai debit-korttisi maksua varten.`,
          `Voit hakea ja maksaa enintään 10 NZeTA-lupaa perheelle tai ryhmälle yhdellä maksulla.`,
          `MBIE kuvaa sovellusta nopeimmaksi tavaksi saada NZeTA; hakemuksen tekemisen pitäisi kestää alle 5 minuuttia.`,
        ],
      },
      { h2: "Miksi sovellus eikä verkkosivusto" },
      {
        p: `Immigration New Zealandin mukaan sovellus on edullisempi kuin verkkosivusto, ja sillä voit hakea enintään 10 henkilölle kerralla. Verkkosivustolla jokainen tarvitsee oman hakemuksen. Immigration New Zealand ilmoittaa hinnaksi ”alkaen ${F.feeApp}”.`,
      },
      { h2: "Uudistukset MBIE:n mukaan" },
      {
        ul: [
          `Versio 1.6.0 (26. lokakuuta 2025): 3. marraskuuta 2025 alkaen Kiinan ja Pacific Islands Forumin maiden matkustajat, joilla on kelpaava Australian viisumi, voivat hakea NZeTA-lupaa matkaan Australiasta Uuteen-Seelantiin.`,
          `Versio 1.7.8: Passitietojen syöttönäkymää on parannettu, ja tietoa on lisätty siitä, miten Immigration New Zealand kerää ja säilyttää tietoja, erityisesti biometrisiä tietoja.`,
        ],
      },
      {
        note: `Hakemuksen tilan voit tarkistaa Immigration New Zealandin sivulla osoitteessa nzeta.immigration.govt.nz/check-status.`,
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
    slug: "virallinen-sivusto",
    enSlug: "official-website",
    added: ADDED,
    checked: CHECKED,
    nav: "Virallinen sivusto",
    title: "Virallinen NZeTA-sivusto ja -sovellus: näin tunnistat ne",
    description:
      "Kaksi virallista tapaa hakea NZeTA-lupaa: Immigration New Zealandin verkkosivusto ja sen sovellus. Mihin osoitteisiin kannattaa kiinnittää huomiota ja mitkä sivut ovat virallisia.",
    related: ["nzeta-hakemus", "nzeta-sovellus", "tilan-tarkistus", "saapumisilmoitus"],
    blocks: [
      {
        p: `Immigration New Zealand suosittelee hakemaan NZeTA-lupaa virallisen verkkosivuston tai virallisen sovelluksen kautta. Tällä sivulla ovat näiden kanavien osoitteet, jotta voit tarkistaa, missä olet, ennen kuin syötät passi- tai korttitietojasi.`,
      },
      { h2: "Viralliset kanavat" },
      {
        ul: [
          `Tietoa: immigration.govt.nz — NZeTA-sivulta on linkit hakulomakkeeseen ja sovellukseen.`,
          `Hakulomake: nzeta.immigration.govt.nz`,
          `Tilan tarkistus: nzeta.immigration.govt.nz/check-status`,
          `Sovellus: NZeTA, kehittäjä Ministry of Business, Innovation and Employment App Storessa, paketti nz.govt.mbie.eta Google Playssa.`,
        ],
      },
      { h2: "Virallinen hinta" },
      {
        p: `Immigration New Zealand ilmoittaa hinnaksi ”alkaen ${F.feeApp}” ja huomauttaa, että sovellus on edullisempi kuin verkkosivusto. Miten hakemusmaksu ja erillinen maksu muodostuvat, kerrotaan hintaa käsittelevällä sivullamme.`,
      },
      { h2: "Muita virallisia sivuja matkaasi varten" },
      {
        ul: [
          `New Zealand Traveller Declaration (NZTD): travellerdeclaration.govt.nz`,
          `New Zealand Customs Service: customs.govt.nz`,
        ],
      },
      {
        p: `New Zealand Customsin mukaan jokaisen Uuteen-Seelantiin saapuvan on tehtävä ilmoitus, ja ilmoituksen tekeminen on maksutonta.`,
      },
      {
        note: `Tämä sivusto on riippumaton opas. Se ei ota vastaan hakemuksia eikä maksuja. NZeTA-hakemukset tehdään yksinomaan edellä mainitun virallisen verkkosivuston ja sovelluksen kautta.`,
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
    slug: "uutiset",
    enSlug: "news",
    added: ADDED,
    checked: CHECKED,
    nav: "Uutiset",
    title: "Uutisia NZeTA-luvasta ja rajasta: päivätyt muutokset virallisista lähteistä",
    description:
      "Muutokset NZeTA-lupaan, eGate-porteille ja lentoasemaliikenteeseen, jotka koskevat Uuden-Seelannin vierailijoita — kukin päivämäärineen ja virallisine lähteineen.",
    related: ["egate-uusi-seelanti", "mika-on-nzeta", "julkinen-liikenne", "nzeta-sovellus"],
    blocks: [
      {
        p: `Tässä ovat muutokset, jotka olemme varmistaneet Uuden-Seelannin hallituksen ja liikennöitsijöiden virallisilta sivuilta, uusimmat ensin. Lista ei ole kattava: mukaan otetaan vain se, minkä olemme voineet varmistaa virallisesta lähteestä.`,
      },
      { h2: "23. marraskuuta 2026 — Christchurchin Metro ei enää hyväksy Metrocard-kortteja eikä käteistä" },
      {
        p: `Christchurchin Metro-busseissa hyväksytään vielä Metrocard-kortit ja käteinen. Christchurch Airportin mukaan ne kuitenkin poistuvat käytöstä 23. marraskuuta 2026. Siitä päivästä alkaen Metron matkoja ei voi enää maksaa Metrocard-kortilla eikä käteisellä. Metro käyttää maksamiseen ja lippuihin nykyään Motu Move -järjestelmää.`,
      },
      {
        source: {
          label: "Christchurch Airport — Public transport",
          url: "https://www.christchurchairport.co.nz/travellers/parking-and-transport/public-transport/",
        },
      },
      { h2: "Syyskuuhun 2027 mennessä — eGate-portit vaihdetaan" },
      {
        p: `New Zealand Customs vaihtaa eGate-portit koko maassa syyskuuhun 2027 mennessä ja huomauttaa, että odotusajat voivat siksi olla tavallista pidempiä. Tänä aikana maasta lähtevien kannattaa tullin mukaan ehdottomasti varata lisäaikaa lähtöön ja tullimuodollisuuksiin.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — eGate",
          url: "https://www.customs.govt.nz/travel-to-and-from-new-zealand/travel-by-air/egate",
        },
      },
      { h2: "3. marraskuuta 2025 — NZeTA Kiinan ja Pacific Islands Forumin maiden kansalaisille Australiasta saavuttaessa" },
      {
        p: `Kiinan tai jonkin Pacific Islands Forumin maan kansalaiset, jotka matkustavat Australiasta Uuteen-Seelantiin kelpaavalla Australian viisumilla, voivat hakea NZeTA-lupaa. MBIE:n NZeTA-sovelluksen version 1.6.0 julkaisutietojen mukaan tämä koskee 3. marraskuuta 2025 alkaen tehtäviä matkoja. Kelpaavat Australian viisumit määrittelee Immigration New Zealand; tarkista asia sen NZeTA-sivulta ennen hakemista. Suomen passin haltijoille tämä ei tuo muutoksia.`,
      },
      { source: INZ_NZETA },
      { source: { label: "Apple App Store — NZeTA (version history)", url: "https://apps.apple.com/nz/app/nzeta/id1470900142" } },
      { h2: "13. lokakuuta 2025 — eGate-portit 11 uudelle maalle ja alueelle" },
      {
        p: `Tulli on avannut eGate-porttinsa Argentiinan, Brasilian, Chilen, Meksikon, Hongkongin, Malesian, Taiwanin, Thaimaan, Filippiinien, Seychellien ja San Marinon passin haltijoille.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — Eleven more countries and territories now eligible to use eGates",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/eleven-more-countries-and-territories-now-eligible-to-use-egates",
        },
      },
      { h2: "Toukokuu 2025 — eGate-portit 11 uudelle maalle ja alueelle" },
      {
        p: `Tulli on lisännyt eGate-listalle Andorran, Islannin, Liechtensteinin, Monacon, Norjan, Vatikaanivaltion, Macaon, Omanin, Kuwaitin, Bahrainin ja Arabiemiirikunnat.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — Customs opens eGates to 11 more countries and territories",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/customs-opens-egates-to-11-more-countries-and-territories",
        },
      },
      { h2: "23. syyskuuta 2024 — eGate-portit kaikille 27 EU-jäsenvaltiolle" },
      {
        p: `23. syyskuuta 2024 alkaen kaikkien 27 Euroopan unionin jäsenvaltion sähköisen passin haltijat — siis myös Suomen — ovat voineet käyttää Uuden-Seelannin eGate-portteja maahan saapuessaan ja maasta lähtiessään.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — Customs opens eGates for all European Union member states",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/customs-opens-egates-for-all-european-union-member-states",
        },
      },
      { h2: `27. toukokuuta 2024 — eGate-porttien ikäraja laskettu 12 vuodesta ${F.egateMinAge} vuoteen` },
      {
        p: `Tulli on laskenut eGate-porttien alaikärajan 12 vuodesta ${F.egateMinAge} vuoteen ja avannut portit kuudelle uudelle maalle.`,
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
