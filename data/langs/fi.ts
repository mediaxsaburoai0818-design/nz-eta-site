import { FACTS as F, type LangContent } from "./_schema";
import { FI_PRACTICAL } from "./fi-practical";

/* F.decisionTypical ("72 hours") suomeksi. Jos F muuttuu, muuta myös tämä. */
const DECISION = "72 tunnissa"; // = F.decisionTypical

/*
 * Suomi (/fi/). Lukijat = Suomen passin haltijat.
 *
 * Suomi on ilman ehtoja virallisella viisumivapaiden maiden luettelolla
 * (nzeta-eligibility.md) → NZeTA riittää, viisumia ei tarvita.
 * Oleskelu: 3 kuukautta maahantuloa kohden (6 kuukautta koskee vain Ison-Britannian passeja),
 * enintään 6 kuukautta 12 kuukauden aikana.
 * Summat aina F:stä (data/facts.ts), ei koskaan numeroina tekstissä.
 */
export const fi: LangContent = {
  code: "fi",
  htmlLang: "fi",
  label: "Suomi",
  audience: "Suomen passilla matkustavat",
  siteName: "NZeTA-opas",
  tagline: "Uuden-Seelannin matkustuslupa selitettynä vaihe vaiheelta",
  homeTitle: `NZeTA suomalaisille: yhteensä ${F.totalApp} ja voimassa ${F.validYears} vuotta`,
  homeDescription: `Suomenkielinen opas NZeTA-matkustuslupaan: hakemusmaksu ${F.feeApp} ja IVL-maksu ${F.ivl}, yhteensä ${F.totalApp}. Voimassa ${F.validYears} vuotta, oleskelu enintään ${F.stayMonths} kuukautta maahantuloa kohden.`,
  homeLead: `Suomen passilla et tarvitse viisumia Uuteen-Seelantiin, mutta tarvitset NZeTA-matkustusluvan. Suomi on ilman ehtoja virallisella viisumivapaiden maiden luettelolla. NZeTA maksaa ${F.feeApp} virallisessa sovelluksessa, ja lisäksi peritään ${F.ivl}:n IVL-maksu – yhteensä ${F.totalApp}. Päätös tulee yleensä ${DECISION}.`,
  officialLinkLabel: "Hae Uuden-Seelannin virallisella sivustolla",
  sticky: {
    title: `Hae NZeTA – ${F.totalApp} sisältäen IVL-maksun`,
    sub: "Immigration New Zealandin virallinen sovellus ja verkkosivusto · riippumaton opas",
    button: "Hae nyt",
  },
  disclaimer:
    "Tämä on riippumaton opas. Emme ole osa Uuden-Seelannin hallintoa, emme ota vastaan hakemuksia emmekä peri maksuja.",
  ui: {
    updated: "Päivitetty",
    pages: "Kaikki aiheet",
    backToTop: "Takaisin ylös",
    languages: "Kieli",
    years: "vuotta voimassa",
    monthsPerEntry: "kuukautta maahantuloa kohden",
    decision: "Päätös yleensä",
    faq: "Usein kysyttyä",
  },
  pages: [
    {
      slug: "mika-on-nzeta",
      enSlug: "what-is-nzeta",
      nav: "Mikä on NZeTA",
      title: "Mikä on NZeTA? Matkustuslupa, ei viisumi",
      description:
        "NZeTA on ennakkolupa viisumivapaiden maiden passeille. Mitä se kattaa, kuka sen tarvitsee ja mitä se ei ole.",
      blocks: [
        {
          p: `New Zealand Electronic Travel Authority (NZeTA) on lupa, jonka on oltava voimassa ennen lähtöä. Se koskee viisumivapaiden maiden passeilla matkustavia – Suomi on luettelossa ilman ehtoja – sekä risteilymatkustajia ja Aucklandin kautta jatkolennolle vaihtavia.`,
        },
        { h2: "Se ei ole viisumi" },
        {
          p: `Tämä on tärkein asia. NZeTA antaa sinulle oikeuden nousta koneeseen ja saapua rajatarkastukseen. Maahantulosta päättää Uuden-Seelannin rajaviranomainen, ei NZeTA.`,
        },
        {
          ul: [
            `Lupa liitetään sähköisesti passiisi – mitään ei tarvitse tulostaa.`,
            `Se on voimassa ${F.validYears} vuotta ja useisiin maahantuloihin.`,
            `Se sallii enintään ${F.stayMonths} kuukauden oleskelun maahantuloa kohden.`,
          ],
        },
        {
          note: `Kuuden kuukauden oleskelu koskee vain Ison-Britannian passeja. Suomen passilla raja on ${F.stayMonths} kuukautta – vaikka verkossa olisi muuta väittäviä tiivistelmiä.`,
        },
        {
          source: {
            label: "Immigration New Zealand — Visa waiver countries and territories",
            url: "https://www.immigration.govt.nz/visit/what-you-need-to-visit-new-zealand/visa-waiver-countries-and-territories/",
          },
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
      slug: "hinta",
      enSlug: "cost",
      nav: "Hinta",
      title: `Paljonko NZeTA maksaa? ${F.totalApp} – kahdessa osassa`,
      description: `Hakemusmaksu on ${F.feeApp} virallisessa sovelluksessa (${F.feeWeb} selaimessa). Lisäksi peritään IVL-maksu, ${F.ivl}.`,
      blocks: [
        {
          p: `Hinta kerrotaan usein väärin, koska se koostuu kahdesta osasta ja vaihtelee hakutavan mukaan.`,
        },
        { h2: "Hinnan kaksi osaa" },
        {
          ul: [
            `Hakemusmaksu: ${F.feeApp} virallisessa sovelluksessa, ${F.feeWeb} verkkosivustolla.`,
            `International Visitor Conservation and Tourism Levy (IVL): ${F.ivl}.`,
            `Yhteensä: ${F.totalApp} sovelluksessa, ${F.totalWeb} verkkosivustolla.`,
          ],
        },
        { h2: "Miksi muut sivustot veloittavat enemmän" },
        {
          p: `Kaupalliset välittäjät täyttävät saman lomakkeen ja lisäävät hintaan palvelumaksun. Ne eivät päätä hakemuksesta eivätkä voi nopeuttaa sitä. Päätöksen tekee molemmissa tapauksissa sama viranomainen.`,
        },
        {
          note: `Sovellus on halvempi kuin selaimella tehty hakemus. Kyse ei ole välittäjän alennuksesta vaan virallisesta hintaerosta.`,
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
      slug: "oleskelun-pituus",
      enSlug: "length-of-stay",
      nav: "Oleskelun pituus",
      title: `Kuinka kauan NZeTA-luvalla voi oleskella? ${F.stayMonths} kuukautta`,
      description: `Suomen passilla voit oleskella enintään ${F.stayMonths} kuukautta maahantuloa kohden – ja enintään ${F.stayMaxInTwelveMonths} kuukautta 12 kuukauden aikana.`,
      blocks: [
        {
          p: `Voit oleskella enintään ${F.stayMonths} kuukautta kutakin maahantuloa kohden. Sen taustalla on kuitenkin toinen raja, joka jää monelta huomaamatta.`,
        },
        { h2: `Enintään ${F.stayMaxInTwelveMonths} kuukautta 12 kuukauden aikana` },
        {
          p: `Uusi-Seelanti laskee ajan taaksepäin suunnitellusta lähtöpäivästä. Tämän 12 kuukauden jakson aikana olet saanut olla maassa yhteensä enintään ${F.stayMaxInTwelveMonths} kuukautta. Maasta poistuminen ja uudelleen saapuminen ei kumoa tätä rajaa.`,
        },
        { h2: "Mitä rajaviranomainen haluaa lisäksi nähdä" },
        {
          ul: [
            `Passin, joka on voimassa vähintään ${F.passportValidityMonths} kuukautta maasta lähtöpäivän jälkeen.`,
            `Todisteen jatko- tai paluumatkasta.`,
            `Riittävät varat oleskeluun: noin ${F.fundsPerMonth} kuukaudessa tai ${F.fundsPerMonthPrepaid}, jos majoitus on jo maksettu.`,
          ],
        },
        {
          note: `Passin voimassaolo lasketaan suunnitellusta lähtöpäivästä, ei saapumispäivästä.`,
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
      slug: "tyo-ja-opiskelu",
      enSlug: "work-and-study",
      nav: "Työ ja opiskelu",
      title: `Saako NZeTA-luvalla tehdä töitä? Ei – opiskella enintään ${F.studyMonthsInTwelveMonths} kuukautta`,
      description: `Vierailijana voit osallistua enintään ${F.studyMonthsInTwelveMonths} kuukauden kursseille. Työnteko ei ole sallittua, ja työn käsite on laajempi kuin moni luulee.`,
      blocks: [
        {
          p: `NZeTA tuo sinut maahan vierailijana. Vierailijan oleskeluehdot ratkaisevat, mitä maassa saa tehdä – ja ne ovat tiukat.`,
        },
        { h2: "Työnteko ei ole sallittua" },
        {
          p: `Tämä pätee silloinkin, kun työ on lyhytaikaista, vaikuttaa palkattomalta tai siitä maksaa Uuden-Seelannin ulkopuolinen työnantaja. Jos ansaitseminen on osa matkan tarkoitusta, tarvitset työviisumin.`,
        },
        { h2: `Opiskelu enintään ${F.studyMonthsInTwelveMonths} kuukautta` },
        {
          p: `Lyhyet kurssit ovat mahdollisia. Raja on ${F.studyMonthsInTwelveMonths} kuukautta opiskelua 12 kuukauden aikana. Pidempiin ohjelmiin tarvitaan opiskelijaviisumi, eikä jo tehty ilmoittautuminen muuta tätä.`,
        },
        {
          ul: [
            `Konferenssiin osallistuminen on yleensä ongelmatonta – palkallinen esiintyminen siellä ei ole.`,
            `Vapaaehtoistyö voidaan katsoa työksi, jos se korvaa palkallisen tehtävän.`,
            `Etätyö ulkomaiselle työnantajalle ei ole automaattisesti sallittua.`,
          ],
        },
        {
          note: `Jos olet epävarma, kysy Immigration New Zealandilta ennen matkaa. Käännytys rajalla tulee paljon kalliimmaksi kuin kysymys.`,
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
      slug: "nzeta-hakemus",
      enSlug: "how-to-apply",
      nav: "NZeTA-hakemus",
      title: "Näin haet NZeTA-luvan – ja mistä",
      description: `Haku tehdään virallisessa sovelluksessa tai Uuden-Seelannin virallisella verkkosivustolla. Päätös tulee useimmiten ${DECISION}.`,
      blocks: [
        {
          p: `Virallisia hakutapoja on täsmälleen kaksi: Immigration New Zealandin sovellus ja viranomaisen verkkosivusto. Kaikki muut ovat välittäjiä. Suomen passilla voit hakea suoraan – Suomi on ilman ehtoja viisumivapaiden maiden luettelolla.`,
        },
        { h2: "Mitä tarvitset hakemukseen" },
        {
          ul: [
            `Passin, jolla todella matkustat.`,
            `Maksuvälineen, jolla voit maksaa ${F.totalApp} (sovellus) tai ${F.totalWeb} (verkkosivusto).`,
            `Sähköpostiosoitteen, jota pystyt lukemaan myös matkan aikana.`,
          ],
        },
        { h2: "Milloin hakea" },
        {
          p: `Päätös tulee yleensä ${DECISION}, mutta käsittely voi kestää pidempään. Älä hae lupaa lähtöpäivänä. Lentoyhtiöt tarkistavat luvan tilan lähtöselvityksessä.`,
        },
        {
          note: `Kirjoita nimi, passin numero ja syntymäaika täsmälleen niin kuin ne ovat passissa. Poikkeamat ovat yleisin syy ongelmiin koneeseen noustessa.`,
        },
        {
          source: {
            label: "Immigration New Zealand — Visa waiver countries and territories",
            url: "https://www.immigration.govt.nz/visit/what-you-need-to-visit-new-zealand/visa-waiver-countries-and-territories/",
          },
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
      slug: "saapumisilmoitus",
      enSlug: "traveller-declaration",
      nav: "Saapumisilmoitus",
      title: "New Zealand Traveller Declaration: pakollinen, maksuton, sähköinen",
      description: `NZeTA-luvan lisäksi jokaisen matkustajan on tehtävä saapumisilmoitus. Se on maksuton, ja sen voi tehdä ${F.nztdHoursBefore} tuntia ennen lähtöä.`,
      blocks: [
        {
          p: `NZeTA ei ole ainoa tarvittava asiakirja. Ennen saapumista jokaisen matkustajan on täytettävä New Zealand Traveller Declaration (NZTD) – myös lasten.`,
        },
        { h2: "Maksuton ja erillinen NZeTA-luvasta" },
        {
          p: `Ilmoitus on maksuton. Sen voi tehdä ${F.nztdHoursBefore} tuntia ennen lähtöä, ja se korvaa aiemman paperisen kortin.`,
        },
        { h2: "Miksi ilmoitus on tärkeä" },
        {
          p: `Ilmoituksessa kerrot muun muassa, mitä elintarvikkeita, kasvi- tai eläintuotteita sinulla on mukana. Väärät tai puuttuvat tiedot johtavat seuraamuksiin bioturvallisuussääntöjen nojalla – rikkomuksesta määrätään heti ${F.biosecurityInstantFine}.`,
        },
        {
          note: `Täytä ilmoitus ennen lentoa, älä koneessa. Ilman verkkoyhteyttä siitä tulee turhan kiireistä.`,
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
      slug: "bioturvallisuus",
      enSlug: "biosecurity",
      nav: "Bioturvallisuus",
      title: `Bioturvallisuus Uudessa-Seelannissa: ${F.biosecurityInstantFine} heti väärästä ilmoituksesta`,
      description: `Uusi-Seelanti valvoo elintarvikkeita ja luonnontuotteita tarkasti. Ilmoittamatta jätetty tuliainen maksaa ${F.biosecurityInstantFine} – vaikka se olisi tahatonta.`,
      blocks: [
        {
          p: `Uusi-Seelanti on saarivaltio, jonka maatalous on riippuvainen siitä, että tietyt tuholaiset pysyvät poissa. Siksi maahantulon tarkastukset ovat tiukkoja, ja niitä myös valvotaan.`,
        },
        { h2: "Seuraamus tulee heti" },
        {
          ul: [
            `Ilmoittamatta jätetyt riskituotteet: ${F.biosecurityInstantFine} välittömänä sakkona.`,
            `Vakavammat tapaukset: enintään ${F.biosecurityMaxFine} tai enintään ${F.biosecurityMaxPrisonYears} vuotta vankeutta.`,
            `Vahinko ei suojaa – ratkaisevaa on, ilmoititko tavarasta.`,
          ],
        },
        { h2: "Mikä aiheuttaa ongelmia toistuvasti" },
        {
          p: `Lentokoneesta otetut hedelmät, pähkinät ja kuivatut hedelmät käsimatkatavaroissa, hunaja, makkarat ja leikkeleet, vaelluskengät, joissa on multaa, puiset matkamuistot. Jos olet epävarma, ilmoita. Ilmoittaminen ei maksa mitään, ja pahimmassa tapauksessa tavara otetaan pois.`,
        },
        {
          note: `Ennen tarkastusta on bioturvallisuusroska-astioita. Tavaran hävittäminen niihin on maksutonta – sen pitäminen ilmoittamatta ei ole.`,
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
      slug: "kasittelyaika",
      enSlug: "processing-time",
      nav: "Käsittelyaika",
      title: `Kauanko NZeTA-luvan käsittely kestää? Varaudu siihen, että päätös tulee ${DECISION}`,
      description: `Useimmat hakemukset ratkaistaan minuuteissa. Immigration New Zealandin ohjeellinen tieto on silti, että päätös tulee ${DECISION} – ja sen mukaan kannattaa suunnitella.`,
      blocks: [
        {
          p: `Virallinen tieto on, että päätös tulee ${DECISION}. Käytännössä suuri osa hakemuksista hyväksytään automaattisesti muutamassa minuutissa. Siihen ei kuitenkaan kannata luottaa.`,
        },
        { h2: "Mikä viivästyttää päätöstä" },
        {
          ul: [
            `Ilmoitettu rikostausta tai aiempi maasta poistaminen.`,
            `Tiedot, jotka eivät vastaa passia täsmälleen.`,
            `Valokuva, jota ei voida käsitellä.`,
            `Hakemus juuri ennen lomakautta, kun moni hakee samaan aikaan.`,
          ],
        },
        { h2: "Milloin kannattaa hakea" },
        {
          p: `Heti kun matka on varma – ja ennen kuin varaat mitään, mitä ei voi perua. Lentoyhtiöt tarkistavat luvan sähköisesti lähtöselvityksessä. Ennen päätöstä et voi lentää.`,
        },
        {
          note: `Mikään virallinen kanava ei tarjoa maksullista pikakäsittelyä. Välittäjät, jotka lupaavat nopeampaa käsittelyä lisämaksusta, eivät voi vaikuttaa jonoon.`,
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
      slug: "voimassaolo",
      enSlug: "validity",
      nav: "Voimassaolo",
      title: `Kuinka kauan NZeTA on voimassa? ${F.validYears} vuotta, useita maahantuloja`,
      description: `Hyväksytty NZeTA on voimassa ${F.validYears} vuotta myöntämisestä – tai siihen asti, kun passisi vanhenee, sen mukaan kumpi tulee ensin.`,
      blocks: [
        {
          p: `Hyväksytty NZeTA on voimassa ${F.validYears} vuotta myöntämispäivästä tai siihen asti, kun siihen liitetty passi vanhenee. Voimassaolo päättyy aiempana näistä päivistä.`,
        },
        { h2: "Useita maahantuloja" },
        {
          p: `Tänä aikana voit saapua maahan niin monta kertaa kuin haluat. Jokaiseen oleskeluun sovelletaan sallittua oleskeluaikaa, ja rajaviranomainen päättää jokaisesta maahantulosta erikseen.`,
        },
        { h2: "Uusi passi tarkoittaa uutta NZeTA-lupaa" },
        {
          p: `Lupa on sidottu passiin, jolla hait sen. Jos uusit passisi, vaihdat nimesi tai matkustat toisen kansalaisuutesi passilla, sinun on haettava uudelleen. Luvan siirtäminen ei ole mahdollista.`,
        },
        { h2: "Risteilymatkustajat" },
        {
          p: `Risteilymatkustajat tarvitsevat NZeTA-luvan kansalaisuudesta riippumatta, ja voimassaoloaika on sama. Jos matkasi ajoittuu lähelle luvan päättymistä, tarkista se ennen laivan lähtöä.`,
        },
        {
          note: `Voimassaolo lasketaan myöntämisestä, ei matkastasi. Kaksi vuotta sitten toista lomaa varten haettu NZeTA on ehkä juuri vanhentunut.`,
        },
      ],
    },
    {
      slug: "kauttakulku-auckland",
      enSlug: "transit",
      nav: "Kauttakulku Aucklandissa",
      title: "Tarvitsetko NZeTA-luvan pelkkään koneenvaihtoon Aucklandissa?",
      description:
        "Useimmiten kyllä. Kauttakulussa lupa unohtuu useimmin – vaikka lentoaseman rakennuksesta ei poistuttaisi lainkaan.",
      blocks: [
        {
          p: `Useimmissa tapauksissa kyllä. Kauttakulku on juuri se vaatimus, joka jää huomaamatta, koska monessa maassa koneenvaihto ei edellytä mitään. Uusi-Seelanti ei kuulu niihin: useimmat Auckland International Airportin kautta jatkavat matkustajat tarvitsevat NZeTA-luvan.`,
        },
        { h2: "Miksi tämä menee niin usein pieleen" },
        {
          ul: [
            `Et saavu maahan – se ei tunnu asialta, johon tarvitaan lupa.`,
            `Tarkistus tehdään lähtöasemalla, ei saapuessa.`,
            `Ilman lupaa lentoyhtiö kieltäytyy kuljettamasta sinua. Matka päättyy ennen kuin se alkaa.`,
          ],
        },
        { h2: "Mitä tehdä" },
        {
          p: `Hae NZeTA ennen lähtöä samoin kuin kuka tahansa muu matkustaja: ${F.feeApp} virallisessa sovelluksessa tai ${F.feeWeb} verkkosivustolla. Varaa aikaa, sillä päätös tulee yleensä ${DECISION}.`,
        },
        {
          note: `Jos reittisi muuttuu ja koneenvaihdosta tulee pidempi oleskelu lentoaseman ulkopuolella, et ole enää kauttakulkumatkustaja vaan vierailija – silloin sovelletaan vierailijan oleskeluehtoja.`,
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
      slug: "usein-kysyttya",
      enSlug: "faq",
      nav: "Usein kysyttyä",
      title: "NZeTA: usein kysyttyä",
      description:
        "Lyhyet vastaukset yleisimpiin kysymyksiin Uuden-Seelannin matkustusluvasta.",
      blocks: [
        { h2: "Tarvitsenko viisumin Suomen passilla?" },
        {
          p: `Et. Suomi on ilman ehtoja virallisella viisumivapaiden maiden luettelolla. Tarvitset NZeTA-luvan, et viisumia.`,
        },
        {
          source: {
            label: "Immigration New Zealand — Visa waiver countries and territories",
            url: "https://www.immigration.govt.nz/visit/what-you-need-to-visit-new-zealand/visa-waiver-countries-and-territories/",
          },
        },
        { h2: `Maksaako NZeTA todella ${F.totalApp}?` },
        {
          p: `Hakemusmaksu on ${F.feeApp} sovelluksessa tai ${F.feeWeb} selaimessa, ja ${F.ivl}:n IVL-maksu peritään samalla kertaa. Useimmat matkustajat maksavat yhteensä ${F.totalApp}–${F.totalWeb}.`,
        },
        { h2: "Onko sovellus todella halvempi kuin verkkosivusto?" },
        { p: `Kyllä, NZ$6 halvempi – täsmälleen samasta luvasta.` },
        { h2: "Tarvitsevatko lapset oman NZeTA-luvan?" },
        {
          p: `Kyllä. Jokainen matkustaja tarvitsee oman luvan, myös vauvat, ja se haetaan aina lapsen omalle passille.`,
        },
        { h2: "Tarvitsenko NZeTA-luvan pelkkään koneenvaihtoon?" },
        {
          p: `Useimmat Aucklandissa konetta vaihtavat matkustajat tarvitsevat sen – vaikka he eivät poistuisi lentoasemalta.`,
        },
        { h2: "Sain uuden passin. Onko NZeTA-lupani yhä voimassa?" },
        { p: `Ei. Lupa on sidottu vanhaan passiin. Hae uudelleen uudella passilla.` },
        { h2: "Takaako NZeTA pääsyn maahan?" },
        {
          p: `Ei. Se oikeuttaa matkustamaan maahan. Maahantulosta päättää rajaviranomainen saapuessasi.`,
        },
        { h2: "Saanko tehdä töitä Uudessa-Seelannissa NZeTA-luvalla?" },
        {
          p: `Et. Liikematkat, kuten kokoukset ja konferenssit, ovat sallittuja, mutta työsuhde uusiseelantilaisen työnantajan palveluksessa ei ole.`,
        },
        { h2: `Kuinka kauan saan oleskella?` },
        {
          p: `Suomen passilla enintään ${F.stayMonths} kuukautta maahantuloa kohden ja enintään ${F.stayMaxInTwelveMonths} kuukautta 12 kuukauden aikana. Usein mainittu kuuden kuukauden oleskelu maahantuloa kohden koskee vain Ison-Britannian passeja.`,
        },
      ],
    },
    {
      slug: "mika-matkustuslupa",
      enSlug: "travel-authorisations-compared",
      nav: "Mikä lupa?",
      title: "NZeTA, eVisitor, K-ETA, ESTA: mikä matkustuslupa tarvitaan mihinkin?",
      description:
        "Samankaltaiset nimet, hyvin erilaiset säännöt. Mikä järjestelmä koskee mitäkin kohdetta – ja mitkä sekaannukset todella maksavat rahaa.",
      blocks: [
        {
          p: `Sähköiset matkustusluvat näyttävät ulkoapäin keskenään vaihdettavilta. Ne eivät ole sitä. Jokaisella maalla on oma järjestelmänsä, oma maaluettelonsa, oma hintansa ja oma käsityksensä siitä, mikä asiakirja ylipäätään on – osa on viisumeja, osa nimenomaan ei.`,
        },
        { h2: "Uusi-Seelanti – NZeTA" },
        {
          p: `Suomen passilla: NZeTA, ei viisumia. Yhteensä ${F.totalApp} (${F.feeApp} hakemusmaksu ja ${F.ivl} IVL-maksu), voimassa ${F.validYears} vuotta.`,
        },
        { h2: "Australia – eVisitor tai ETA" },
        {
          p: `Australia käyttää kahta järjestelmää passista riippuen. eVisitor (subclass 651) on viisumi ja maksuton. ETA (subclass 601) on maksullinen vaihtoehto, jota haetaan virallisessa sovelluksessa.`,
        },
        { h2: "Etelä-Korea – K-ETA" },
        {
          p: `⚠️ Monet kansalaisuudet on tällä hetkellä väliaikaisesti vapautettu K-ETA-luvasta. Ensimmäinen kysymys ei siis ole, miten lupaa haetaan, vaan tarvitsetko sitä lainkaan. Tarkista asia virallisilta K-ETA-sivuilta ennen kuin maksat.`,
        },
        { h2: "Iso-Britannia – ETA" },
        {
          p: `Enintään 6 kuukauden vierailuihin Isoon-Britanniaan, Jerseylle, Guernseylle ja Mansaarelle. GOV.UK ilmoittaa hinnaksi £20.`,
        },
        {
          source: {
            label: "GOV.UK — Apply for an electronic travel authorisation (ETA)",
            url: "https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta",
          },
        },
        { h2: "Yhdysvallat – ESTA ja Kanada – eTA" },
        {
          p: `Molemmilla mailla on vastaavat järjestelmät viisumivapaille matkustajille. Emme ilmoita niiden maksuja tässä, koska emme pystyneet tarkistamaan ajantasaisia summia virallisista lähteistä sivua kirjoittaessamme. Siirry suoraan virallisille sivustoille, ja vain niille: esta.cbp.dhs.gov (Yhdysvallat) ja canada.ca (Kanada).`,
        },
        { h2: "Sekaannukset, jotka maksavat rahaa" },
        {
          ul: [
            `Oletus, että yksi lupa kattaa usean maan matkan. Jokainen kohde on erillinen – myös välilasku, jonka aikana poistut lentoasemalta.`,
            `Oletus, että kyse on viisumista. Osa on, osa ei, ja se ratkaisee, mitä kohteessa saa tehdä.`,
            `Oletus, että ilmoitettu hinta on lopullinen. Useat järjestelmät perivät erillisen maksun.`,
            `Hakeminen maksullisen välittäjän kautta siinä uskossa, että se on nopeampaa. Lomake ja päätös ovat samat.`,
          ],
        },
      ],
    },
    /* Saapumisen jälkeiset käytännön sivut (fi-practical.ts) */
    ...FI_PRACTICAL,
  ],
};
