import { FACTS as F } from "./_schema";
import type { LangPage } from "./_schema";

/*
 * Hrvatska verzija praktičnih stranica nakon dolaska (odgovara data/pages-practical.ts, struktura prema de-practical.ts).
 * Činjenice = ~/projects/nz-entry-facts-2026-10-12.md
 *
 * - Ne dodavati činjenice koje nisu u engleskoj verziji ili u tablici činjenica.
 * - Boravak: hrvatska putovnica = 3 mjeseca (6 mjeseci samo britanske putovnice).
 * - Hrvatska je na popisu za eGate (nzeta-eligibility.md).
 * - Smatra li se hrvatska vozačka dozvola „na engleskom“, nije potvrđeno — ne tvrditi.
 * - Brojevi samo preko F.
 */
/* Stranice provjerene na službenim izvorima 12. 10. 2026. (prikazani datum provjere) */
const CHECKED = "12. listopada 2026.";
/* Stranice provjerene 15. 11. 2026. (zracne-luke-novi-zeland / javni-prijevoz = engleski major-airports / public-transport) */
const CHECKED_NOV = "15. studenoga 2026.";

const RAW: LangPage[] = [
  /* ── Hub ── */
  {
    slug: "dolazak-na-novi-zeland",
    enSlug: "arriving-in-new-zealand",
    nav: "Dolazak na Novi Zeland",
    title: "Dolazak na Novi Zeland: praktični vodič nakon NZeTA-e",
    description:
      "NZeTA Vas dovodi do ukrcaja u zrakoplov. Nakon toga važni su eGate, biosigurnost, novac, vožnja, mobitel, zdravstvo i praznici.",
    related: ["izjava-pri-dolasku", "biosigurnost", "egate-novi-zeland"],
    blocks: [
      {
        p: `NZeTA određuje samo smijete li se ukrcati u zrakoplov. Čim sletite, vrijede druga pravila — od granične kontrole i biosigurnosti do vožnje, novca i zdravstvene skrbi. Svaka od sljedećih stranica usklađena je s podacima nadležnog novozelandskog tijela.`,
      },
      { h2: "Na granici" },
      {
        links: [
          { href: "/hr/izjava-pri-dolasku/", label: "Izjava pri dolasku (NZTD)" },
          { href: "/hr/egate-novi-zeland/", label: "eGate pri ulasku" },
          { href: "/hr/biosigurnost/", label: "Biosigurnost" },
          { href: "/hr/carinske-kvote/", label: "Carinske kvote" },
          { href: "/hr/lijekovi/", label: "Unos lijekova" },
        ],
      },
      { h2: "Tijekom boravka" },
      {
        links: [
          { href: "/hr/tekucine-rucna-prtljaga/", label: "Tekućine u ručnoj prtljazi" },
          { href: "/hr/novac-i-napojnica/", label: "Novac, kartice i napojnica" },
          { href: "/hr/bez-povrata-gst/", label: "Nema povrata GST-a" },
          { href: "/hr/mobitel-i-sim-kartica/", label: "Mobitel i SIM kartica" },
          { href: "/hr/uticnice-i-struja/", label: "Utičnice i struja" },
          { href: "/hr/praznici/", label: "Praznici 2026. – 2027." },
          { href: "/hr/hitni-brojevi-i-sigurnost/", label: "Hitni brojevi i sigurnost" },
          { href: "/hr/zdravstvena-skrb/", label: "Zdravstvo i ACC" },
          { href: "/hr/voznja-na-novom-zelandu/", label: "Vožnja na Novom Zelandu" },
          { href: "/hr/pusenje-i-alkohol/", label: "Pušenje, e-cigarete i alkohol" },
          { href: "/hr/zracne-luke-novi-zeland/", label: "Međunarodne zračne luke" },
          { href: "/hr/javni-prijevoz/", label: "Javni prijevoz" },
        ],
      },
    ],
  },

  /* ── eGate ── */
  {
    slug: "egate-novi-zeland",
    enSlug: "egate-new-zealand",
    nav: "eGate pri ulasku",
    title: `eGate na Novom Zelandu: od ${F.egateMinAge} godina, i s hrvatskom putovnicom`,
    description: `eGate u Aucklandu, Wellingtonu, Christchurchu i Queenstownu: e-putovnice iz ${F.egateCountries} zemalja, od ${F.egateMinAge} godina. NZTD je i dalje obvezan.`,
    related: ["izjava-pri-dolasku", "biosigurnost", "tekucine-rucna-prtljaga"],
    blocks: [
      {
        p: `Novozelandska carinska služba (New Zealand Customs) upravlja automatskim eGate prolazima u četiri zračne luke — Auckland, Wellington, Christchurch i Queenstown — i to pri ulasku i pri izlasku iz zemlje. Prolaz očitava Vašu elektroničku putovnicu i biometrijski uspoređuje Vaše lice s fotografijom u putovnici.`,
      },
      { h2: "Tko može koristiti eGate" },
      {
        ul: [
          `Morate imati najmanje ${F.egateMinAge} godina.`,
          `Potrebna Vam je e-putovnica (sa simbolom čipa na koricama) iz jedne od ${F.egateCountries} odobrenih zemalja i područja.`,
          `Hrvatska je na popisu — kao i sve ostale države članice EU-a, Ujedinjeno Kraljevstvo, Irska, SAD, Kanada, Australija, Japan i Južna Koreja.`,
          `Obitelji s djecom mlađom od 10 godina upućuju se na šalter sa službenicima granične kontrole.`,
        ],
      },
      {
        note: `NZeTA i eGate dvije su različite stvari. NZeTA Vam omogućuje ukrcaj u zrakoplov; eGate je samo način na koji se Vaša putovnica provjerava po dolasku. Jedno ne proizlazi iz drugoga.`,
      },
      { h2: "Izjava pri dolasku svejedno je obvezna" },
      {
        p: `Svi putnici koji dolaze moraju prije granične kontrole ispuniti New Zealand Traveller Declaration (NZTD) — i oni koji koriste eGate. Izjava je besplatna. Povezana je s Vašom putovnicom i automatski se provjerava kada putovnicu skenirate na prolazu, pa ništa ne morate ispisivati.`,
      },
      { h2: "Na prolazu" },
      {
        ul: [
          `Pripremite putovnicu za skeniranje.`,
          `Skinite šešir, šal ili veo ako prekrivaju dio lica.`,
          `Naočale smijete zadržati ako ih nosite i na fotografiji u putovnici i ako je okvir tanak.`,
          `Pri izlasku iz zemlje pripremite putovnicu i kartu za ukrcaj.`,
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
          label: "New Zealand Customs Service — jedanaest novih zemalja i područja odobreno za eGate (listopad 2025.)",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/eleven-more-countries-and-territories-now-eligible-to-use-egates",
        },
      },
    ],
    faq: [
      {
        q: "Mogu li putnici s hrvatskom putovnicom koristiti eGate?",
        a: `Da. Hrvatska je na popisu za eGate novozelandske carinske službe — pod uvjetom da imate e-putovnicu i najmanje ${F.egateMinAge} godina.`,
      },
      {
        q: "Trebam li izjavu pri dolasku i ako koristim eGate?",
        a: "Da. Svi putnici moraju ispuniti NZTD prije granične kontrole. eGate je automatski provjerava kada skenirate putovnicu.",
      },
      {
        q: "Može li moje osmogodišnje dijete koristiti eGate?",
        a: `Ne. Najniža dob je ${F.egateMinAge} godina, a obitelji s djecom mlađom od 10 godina upućuju se na šalter sa službenicima granične kontrole.`,
      },
    ],
  },

  /* ── Tekućine ── */
  {
    slug: "tekucine-rucna-prtljaga",
    enSlug: "airport-security-liquids",
    nav: "Tekućine u ručnoj prtljazi",
    title: `Tekućine u ručnoj prtljazi na Novom Zelandu: ${F.liquidsContainerMl} ml, samo na međunarodnim letovima`,
    description: `Međunarodni letovi s Novog Zelanda: tekućine u ručnoj prtljazi u spremnicima do ${F.liquidsContainerMl} ml, jedna vrećica od ${F.liquidsBagLitres} litre. Domaći letovi: bez ograničenja.`,
    related: ["tranzit-auckland", "egate-novi-zeland", "biosigurnost"],
    blocks: [
      {
        p: `Zaštitni pregled u novozelandskim zračnim lukama provodi Aviation Security Service (AvSec). Njegova pravila za praškove, tekućine, aerosole i gelove vrijede za ručnu prtljagu na međunarodnim letovima — ne za domaće letove i ne za predanu prtljagu.`,
      },
      { h2: "Međunarodni letovi: ograničenja" },
      {
        ul: [
          `Svaki spremnik smije imati najviše ${F.liquidsContainerMl} ml — računa se veličina spremnika, a ne koliko je u njemu još ostalo.`,
          `Svi spremnici zajedno moraju stati u prozirnu plastičnu vrećicu koja se može ponovno zatvoriti, veličine ${F.liquidsBagCm} × ${F.liquidsBagCm} cm (oko ${F.liquidsBagLitres} litre).`,
          `Ako su na spremniku navedeni i mililitri i grami, računaju se mililitri.`,
          `Sprejevi moraju imati poklopac ili zaštitu od slučajnog pritiska.`,
          `Sve što je veće ide u predanu prtljagu.`,
        ],
      },
      { h2: "Posebno ograničenje za praškove" },
      {
        p: `Novi Zeland ograničava i anorganske praškove (primjerice neke kozmetičke proizvode ili soli za kupanje) na ${F.powdersMl} ml odnosno ${F.powdersMl} g po osobi — otprilike koliko stane u limenku pića. Praškovi ne moraju biti u plastičnoj vrećici.`,
      },
      { h2: "Iznimke" },
      {
        ul: [
          `Lijekovi na recept koji su Vam potrebni tijekom leta: u originalnom pakiranju, izdani na Vaše ime (kao u putnoj ispravi), uz liječničku potvrdu ako potreba nije očita.`,
          `Hrana, pića, dojenačka hrana, mlijeko i kašice za malo dijete, u količini primjerenoj trajanju leta.`,
          `Posebni dijetetski proizvodi, uz potvrdu liječnika.`,
          `Bescarinska roba kupljena na Novom Zelandu nakon zaštitnog pregleda.`,
        ],
      },
      {
        note: `Smrznuta hrana i dalje se smatra tekućinom ako je na sobnoj temperaturi tekuća ili maziva. Ako Vaše putovanje vodi kroz druge zemlje, AvSec savjetuje da provjerite pravila u svakoj zračnoj luci na ruti — i za bescarinsku robu kupljenu na Novom Zelandu.`,
      },
      { h2: "Domaći letovi" },
      {
        p: `Na letovima unutar Novog Zelanda nema ograničenja za tekućine, a lijekove smijete nositi bez ograničenja. Neki regionalni letovi zrakoplovima s manje od 90 sjedala uopće nemaju zaštitni pregled.`,
      },
      {
        p: `AvSec preporučuje da u zračnu luku stignete 90 minuta prije domaćeg leta i tri sata prije međunarodnog leta.`,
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
        q: "Postoji li ograničenje za tekućine na domaćim letovima na Novom Zelandu?",
        a: "Ne. Ograničenja AvSec-a vrijede samo za ručnu prtljagu na međunarodnim letovima.",
      },
      {
        q: "Smijem li kroz pregled ponijeti mlijeko za bebu?",
        a: "Da. Dojenačka hrana, mlijeko, kašice i pića za malo dijete dopušteni su i iznad ograničenja, u količini primjerenoj trajanju leta.",
      },
      {
        q: "Računa li se poluprazna boca od 200 ml?",
        a: `Neće proći. Odlučuje veličina spremnika — svaki spremnik veći od ${F.liquidsContainerMl} ml bit će odbijen, čak i ako je u njemu manje.`,
      },
    ],
  },

  /* ── Novac ── */
  {
    slug: "novac-i-napojnica",
    enSlug: "money-and-tipping",
    nav: "Novac, kartice i napojnica",
    title: "Novac na Novom Zelandu: gotovina, kartice, GST i napojnica",
    description: `Plaća se novozelandskim dolarima. Cijene uključuju ${F.gstRate} GST ili to jasno navode, napojnica nije uobičajena, gotovinu od ${F.customsCashThreshold} treba prijaviti.`,
    related: ["bez-povrata-gst", "cijena", "izjava-pri-dolasku"],
    blocks: [
      {
        p: `Valuta je novozelandski dolar (NZD). Najčešće se prihvaćaju Visa i Mastercard, a mnoge trgovine u većim gradovima primaju i Apple Pay. Putnički čekovi više se ne prihvaćaju.`,
      },
      { h2: "Novčanice, kovanice i zaokruživanje" },
      {
        ul: [
          `Novčanice: 5, 10, 20, 50 i 100 dolara.`,
          `Kovanice: 10, 20 i 50 centi te 1 i 2 dolara — kovanica od 1, 2 ili 5 centi nema.`,
          `Pri plaćanju gotovinom iznos se zaokružuje: većina trgovina iznose koji završavaju na 1–4 centa zaokružuje naniže, a one koji završavaju na 6–9 centi naviše. Kako će postupiti s 5 centi, odlučuje trgovina.`,
        ],
      },
      { h2: `GST iznosi ${F.gstRate}` },
      {
        p: `Na robu i usluge obračunava se ${F.gstRate} Goods and Services Tax (GST). Prema Commerce Commission cijene moraju uključivati GST ili jasno navesti da ga ne uključuju. Cijenu istaknutu na polici razumno možete očekivati i na blagajni. Napomena sitnim slovima da se GST dodaje u pravilu nije dovoljna.`,
      },
      {
        note: `Posjetitelji pri odlasku ne mogu tražiti povrat GST-a. Tko ga pri većoj kupnji želi izbjeći, mora to riješiti pri samoj kupnji — vidi stranicu o povratu GST-a.`,
      },
      { h2: "Naknade za plaćanje karticom" },
      {
        p: `Neke trgovine naplaćuju naknadu za plaćanje karticom. U tom slučaju ona mora biti jasno istaknuta — natpisom na terminalu ili u internetskoj košarici. Od trgovaca se očekuje da ponude barem jedan način plaćanja bez naknade; na licu mjesta to obično znači umetnuti ili provući debitnu karticu umjesto beskontaktnog plaćanja.`,
      },
      { h2: "Napojnica" },
      {
        p: `Napojnica na Novom Zelandu nije obvezna, ni u restoranima i barovima. Hoteli i restorani ne dodaju naknadu za uslugu na račun. Napojnica za dobru uslugu isključivo je Vaša odluka.`,
      },
      { h2: `Gotovina od ${F.customsCashThreshold}` },
      {
        p: `Gotovinu od ${F.customsCashThreshold} ili više (ili protuvrijednost u stranoj valuti) morate prijaviti carini — pri ulasku i pri izlasku iz zemlje. Pri izlasku to se čini obrascem Border Cash Report, u papirnatom obliku ili online unutar 72 sata prije putovanja.`,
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
        q: "Daje li se na Novom Zelandu napojnica?",
        a: "Ne očekuje se. Prema Tourism New Zealand napojnica nije obvezna ni u restoranima i barovima, a na računu nema naknade za uslugu.",
      },
      {
        q: "Jesu li cijene iskazane s porezom?",
        a: `U pravilu da. Cijene moraju uključivati ${F.gstRate} GST ili jasno navesti da ga ne uključuju.`,
      },
      {
        q: "Koliko gotovine smijem unijeti na Novi Zeland?",
        a: `Gornje granice nema, ali iznos od ${F.customsCashThreshold} ili više (ili protuvrijednost u stranoj valuti) morate prijaviti carini pri ulasku i pri izlasku.`,
      },
    ],
  },

  /* ── Povrat GST-a ── */
  {
    slug: "bez-povrata-gst",
    enSlug: "gst-refund-for-visitors",
    nav: "Nema povrata GST-a",
    title: "Povrat GST-a za turiste na Novom Zelandu? Ne postoji — evo što je moguće umjesto toga",
    description: `Novi Zeland posjetiteljima ne vraća GST. Tih ${F.gstRate} može se izbjeći samo pri kupnji: bescarinska kupnja, slanje u inozemstvo ili preuzimanje u sigurnosnoj zoni zračne luke.`,
    related: ["novac-i-napojnica", "tekucine-rucna-prtljaga", "izjava-pri-dolasku"],
    blocks: [
      {
        p: `Mnoge zemlje posjetiteljima pri odlasku vraćaju porez na promet. Novi Zeland ne. Novozelandska carina to navodi nedvosmisleno: za robu kupljenu na Novom Zelandu nema povrata GST-a. U zračnoj luci nema šaltera za povrat, a ne postoji ni obrazac za naknadni zahtjev.`,
      },
      { h2: "Kako kupiti bez GST-a" },
      {
        p: `GST se može izbjeći samo ako to riješite već pri kupnji. Carina navodi tri mogućnosti:`,
      },
      {
        ul: [
          `Kupnja u bescarinskoj trgovini.`,
          `Trgovac robu šalje u inozemstvo.`,
          `Trgovac robu dostavlja u sigurnosnu zonu — primjerice na mjesto preuzimanja u međunarodnom terminalu nakon carinske i zaštitne kontrole — gdje je preuzimate pri odlasku.`,
        ],
      },
      {
        p: `Porezna uprava Inland Revenue takvu prodaju tretira kao oslobođenu GST-a (zero-rated): trgovac robu šalje u inozemstvo ili u zračnu luku, gdje je preuzimate pri odlasku. Prije plaćanja pitajte nudi li trgovina tu mogućnost — ne nudi je svaki trgovac.`,
      },
      {
        note: `Roba kupljena na taj način napušta Novi Zeland s Vama ili se šalje u inozemstvo. U zemlji u koju se vraćate tada mogu nastati carinske ili porezne obveze, prema tamošnjim propisima o oslobođenjima.`,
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
        q: "Mogu li dobiti povrat GST-a u zračnoj luci Auckland?",
        a: "Ne. Novi Zeland nema postupak povrata GST-a za posjetitelje. GST se može izbjeći samo pri kupnji — u bescarinskim trgovinama, slanjem robe preko trgovca ili dostavom u sigurnosnu zonu.",
      },
      {
        q: "Je li cijena u bescarinskoj trgovini već bez GST-a?",
        a: "Prodaja bescarinskih trgovina međunarodnim putnicima koji odlaze oslobođena je GST-a (zero-rated) — zato se ondje prodaje bez GST-a.",
      },
    ],
  },

  /* ── Mobitel ── */
  {
    slug: "mobitel-i-sim-kartica",
    enSlug: "phones-and-sim-cards",
    nav: "Mobitel i SIM kartica",
    title: "Mobitel na Novom Zelandu: SIM kartica, pokrivenost signalom i Wi-Fi",
    description: `Za lokalnu mrežu potrebna Vam je novozelandska SIM kartica. U gradovima dobra pokrivenost, na selu praznine. ${F.emergencyNumber} je besplatan i bez kredita.`,
    related: ["hitni-brojevi-i-sigurnost", "voznja-na-novom-zelandu", "uticnice-i-struja"],
    blocks: [
      {
        p: `Savjet Tourism New Zealand jednostavan je: tko sa stranim mobitelom želi koristiti pozive i mobilne podatke u novozelandskoj mreži, neka kupi SIM karticu kod jednog od lokalnih operatera — preporučuje se bon (prepaid) tarifa.`,
      },
      { h2: "Prije kupnje" },
      {
        ul: [
          `Ako umjesto toga želite koristiti roaming s hrvatskom SIM karticom, prije putovanja provjerite cijenu kod svojeg operatera — cijene roaminga određuje on, a ne Novi Zeland.`,
          `Prepaid paketi razlikuju se ponajprije količinom podataka; ponude usporedite izravno na stranicama operatera.`,
        ],
      },
      { h2: "Pokrivenost signalom" },
      {
        p: `Veći gradovi i mjesta imaju dobru pokrivenost mobilnim signalom, a dostupan je i 5G. Izvan njih pokrivenost znatno varira. U nekim ruralnim i udaljenim područjima signala uopće nema. U divljini se nemojte oslanjati na to da ćete mobitelom moći pozvati pomoć.`,
      },
      { h2: "Besplatan Wi-Fi" },
      {
        p: `Velike zračne luke i neke regionalne zračne luke nude besplatan Wi-Fi u terminalima, kao i javne knjižnice diljem zemlje.`,
      },
      { h2: "Hitni pozivi" },
      {
        p: `Pozivi na ${F.emergencyNumber} besplatni su i s mobitela rade i bez kredita. Tko na Novom Zelandu s mobitela nazove 112, također će biti spojen na ${F.emergencyNumber}.`,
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
        q: "Radi li broj 112 na Novom Zelandu?",
        a: `Da. Prema novozelandskoj policiji poziv na 112 s mobitela na Novom Zelandu preusmjerava se na ${F.emergencyNumber}.`,
      },
      {
        q: "Imam li signal na planinarskim stazama?",
        a: "Često nemate. U nekim ruralnim i udaljenim područjima nema pokrivenosti mrežom. U divljinu ponesite osobni lokacijski odašiljač (Personal Locator Beacon) umjesto da se oslanjate na mobitel.",
      },
    ],
  },

  /* ── Utičnice ── */
  {
    slug: "uticnice-i-struja",
    enSlug: "power-plugs",
    nav: "Utičnice i struja",
    title: `Utičnice na Novom Zelandu: tip I, ${F.voltage} ${F.frequency} — potreban je adapter`,
    description: `Novi Zeland koristi utikače tipa I s dva kosa plosnata kontakta, mreža ${F.voltage}, ${F.frequency}. Utikači iz Hrvatske trebaju adapter.`,
    related: ["mobitel-i-sim-kartica", "novac-i-napojnica", "sto-je-nzeta"],
    blocks: [
      {
        p: `Na Novom Zelandu koristi se utikač tipa I — isti kao u Australiji i na mnogim pacifičkim otocima. Ima tri plosnata kontakta: dva postavljena koso poput obrnutog slova V i jedan okomit ispod njih. Mrežni napon iznosi ${F.voltage} pri ${F.frequency}.`,
      },
      { h2: "Adapter ili pretvarač napona?" },
      {
        ul: [
          `Adapter prilagođava samo oblik utikača. Potreban Vam je ako Vaš uređaj već nema utikač tipa I — europski utikači (tip C/F), uključujući one koji se koriste u Hrvatskoj, ne odgovaraju novozelandskim utičnicama.`,
          `Pretvarač napona (transformator) mijenja napon. Potreban Vam je samo ako Vaš uređaj nije predviđen za novozelandski napon.`,
          `Pogledajte natpisnu pločicu uređaja ili punjača: Tourism New Zealand savjetuje da provjerite piše li ondje jasno da uređaj može sigurno raditi do 240 volti.`,
          `Ako ne piše — primjerice kod nekih uređaja namijenjenih zemljama s nižim naponom, poput SAD-a, Kanade ili Japana — potreban Vam je i pretvarač napona.`,
        ],
      },
      {
        note: `U mnogim kupaonicama hotela i motela postoji utičnica od 110 V. Namijenjena je samo električnim brijačima (predviđena za 20 W) — na nju ne priključujte ništa drugo.`,
      },
      {
        p: `Električni uređaji koji se prodaju na Novom Zelandu moraju biti predviđeni za uobičajenu mrežu od ${F.voltage} ${F.frequency} i odgovarajuće označeni.`,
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
        q: "Odgovaraju li hrvatski utikači na Novom Zelandu?",
        a: "Ne. Europski utikači (tip C/F), uključujući hrvatske, trebaju adapter za novozelandske utičnice tipa I.",
      },
      {
        q: "Radi li australski utikač na Novom Zelandu?",
        a: "Da. Obje zemlje koriste utikač tipa I.",
      },
    ],
  },

  /* ── Praznici ── */
  {
    slug: "praznici",
    enSlug: "public-holidays",
    nav: "Praznici 2026. – 2027.",
    title: "Praznici na Novom Zelandu 2026. i 2027. (i kada se trgovine zatvaraju)",
    description:
      "Službeni praznici na Novom Zelandu 2026. i 2027., regionalni Anniversary Days i tri i pol dana u kojima su gotovo sve trgovine zatvorene.",
    related: ["trajanje-boravka", "novac-i-napojnica", "voznja-na-novom-zelandu"],
    blocks: [
      {
        p: `Navedeni datumi su praznici koje objavljuje Employment New Zealand. Ako praznik pada na vikend, često se premješta na sljedeći ponedjeljak („Mondayisation“).`,
      },
      { h2: "2026." },
      {
        ul: [
          `Nova godina (New Year's Day) — četvrtak, 1. siječnja; dan nakon Nove godine — petak, 2. siječnja`,
          `Waitangi Day — petak, 6. veljače`,
          `Veliki petak — 3. travnja; Uskrsni ponedjeljak — 6. travnja`,
          `Anzac Day — subota, 25. travnja (za većinu zaposlenih ponedjeljak, 27. travnja)`,
          `King's Birthday (kraljev rođendan) — ponedjeljak, 1. lipnja`,
          `Matariki — petak, 10. srpnja`,
          `Labour Day — ponedjeljak, 26. listopada`,
          `Božić (Christmas Day) — petak, 25. prosinca; Boxing Day — subota, 26. prosinca (za većinu zaposlenih ponedjeljak, 28. prosinca)`,
        ],
      },
      { h2: "2027." },
      {
        ul: [
          `Nova godina — petak, 1. siječnja; dan nakon Nove godine — subota, 2. siječnja (ponedjeljak, 4. siječnja)`,
          `Waitangi Day — subota, 6. veljače (ponedjeljak, 8. veljače)`,
          `Veliki petak — 26. ožujka; Uskrsni ponedjeljak — 29. ožujka`,
          `Anzac Day — nedjelja, 25. travnja (ponedjeljak, 26. travnja)`,
          `King's Birthday — ponedjeljak, 7. lipnja`,
          `Matariki — petak, 25. lipnja`,
          `Labour Day — ponedjeljak, 25. listopada`,
          `Božić — subota, 25. prosinca (ponedjeljak, 27. prosinca); Boxing Day — nedjelja, 26. prosinca (utorak, 28. prosinca)`,
        ],
      },
      {
        note: `U tablici Employment New Zealand za 2027. Anzac Day naveden je kao „Saturday 25 April“. No 25. travnja 2027. pada u nedjelju; to ne mijenja neradni ponedjeljak, 26. travnja.`,
      },
      { h2: "Regionalni Anniversary Days" },
      {
        p: `Svaka regija ima i svoj vlastiti dan obljetnice (Anniversary Day), obično u ponedjeljak najbliži povijesnom datumu. Primjeri:`,
      },
      {
        ul: [
          `Wellington — ponedjeljak, 19. siječnja 2026. / ponedjeljak, 25. siječnja 2027.`,
          `Auckland — ponedjeljak, 26. siječnja 2026. / ponedjeljak, 1. veljače 2027.`,
          `Otago — ponedjeljak, 23. ožujka 2026. / ponedjeljak, 22. ožujka 2027.`,
          `Canterbury — petak, 13. studenoga 2026. / petak, 12. studenoga 2027. (Christchurch Show Day)`,
        ],
      },
      {
        p: `Employment New Zealand upozorava da regionalni popis može sadržavati pogreške i da je lokalna uprava (council) najpouzdaniji izvor.`,
      },
      { h2: "Kada su gotovo sve trgovine zatvorene" },
      {
        ul: [
          `Božić`,
          `Veliki petak`,
          `Uskrs (nije praznik, ali trgovine su zatvorene — neki councili dopuštaju lokalno otvaranje)`,
          `Anzac Day do 13 sati`,
        ],
      },
      {
        p: `I tih dana neke trgovine smiju raditi, primjerice one koje prodaju hranu i piće ili gotova jela. Određena turistička mjesta, poput Queenstowna i Taupōa, imaju iznimke.`,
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
        q: "Kada je Matariki?",
        a: "U petak, 10. srpnja 2026., i u petak, 25. lipnja 2027.",
      },
      {
        q: "Rade li trgovine na Novom Zelandu za Božić?",
        a: "Gotovo sve trgovine moraju biti zatvorene na Božić, Veliki petak, Uskrs i do podneva na Anzac Day. Iznimke postoje primjerice za hranu i piće te u nekim turističkim mjestima.",
      },
    ],
  },

  /* ── Hitni brojevi ── */
  {
    slug: "hitni-brojevi-i-sigurnost",
    enSlug: "emergency-and-safety",
    nav: "Hitni brojevi i sigurnost",
    title: `Hitni brojevi na Novom Zelandu: ${F.emergencyNumber}, ${F.policeNonEmergency} i sigurnost u prirodi`,
    description: `${F.emergencyNumber} za policiju, vatrogasce i hitnu pomoć, ${F.policeNonEmergency} za policiju kada nije hitno. Što učiniti pri potresu, tsunamiju i prije planinarenja.`,
    related: ["zdravstvena-skrb", "mobitel-i-sim-kartica", "voznja-na-novom-zelandu"],
    blocks: [
      { h2: "Važni brojevi" },
      {
        ul: [
          `${F.emergencyNumber} — policija, vatrogasci ili hitna pomoć. Besplatno, radi i s mobitela bez kredita. Poziv na 112 s mobitela također se preusmjerava na ${F.emergencyNumber}.`,
          `${F.policeNonEmergency} — policija kada nije riječ o hitnom slučaju, 0–24 sata (ili prijava online).`,
          `${F.roadIncidentMobile} — hitni, ali ne i po život opasni događaji u prometu, besplatno s mobitela (ne s fiksne linije).`,
          `Healthline ${F.healthline} — besplatno zdravstveno savjetovanje 0–24 sata, uz prevoditelje.`,
        ],
      },
      {
        p: `Ako niste sigurni je li riječ o pravom hitnom slučaju, a zabrinuti ste, novozelandska policija savjetuje: nazovite ${F.emergencyNumber} i pitajte dežurnu službu.`,
      },
      { h2: "Potres: Drop, Cover, Hold" },
      {
        p: `Cijeli Novi Zeland izložen je potresima. Kada se tlo trese: spustite se na ruke i koljena, zaštitite glavu i vrat (ispod čvrstog stola ako je samo nekoliko koraka od Vas) i držite se dok potres ne prestane. Ne trčite van i ne stajte u okvir vrata.`,
      },
      { h2: "Tsunami: Long or Strong, Get Gone" },
      {
        p: `Pogođen može biti svaki dio obale. Ako ste blizu obale, a potres traje dulje od minute ili Vam otežava stajanje na nogama, odmah se uputite na više tlo ili što dalje u unutrašnjost — po mogućnosti pješice ili biciklom. Ne čekajte službeno upozorenje i nikada ne idite gledati tsunami.`,
      },
      { h2: "Emergency Mobile Alerts" },
      {
        p: `Nadležna tijela mogu slati upozorenja na mobitele u pogođenom području. Poruka stiže uz glasan zvučni signal; prekinite ono što radite i slijedite upute. Prijava nije potrebna. Većina mobitela kupljenih nakon 2017. može primati upozorenja.`,
      },
      { h2: "Prije planinarenja" },
      {
        ul: [
          `Odaberite turu primjerenu svojoj kondiciji i iskustvu i provjerite vremensku prognozu — u planinama se vrijeme brzo mijenja.`,
          `Ponesite toplu odjeću i dodatnu hranu.`,
          `Ostavite svoje planove osobi od povjerenja, s vremenom nakon kojega treba podići uzbunu ako se ne vratite.`,
          `Ponesite sredstvo za pozivanje pomoći. Mobilni signal je nepouzdan; osobni lokacijski odašiljač (Personal Locator Beacon, PLB) radi i ondje gdje mobiteli ne rade. PLB se može iznajmiti, među ostalim u nekoliko centara za posjetitelje Department of Conservation.`,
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
        q: "Koji je broj za hitne slučajeve na Novom Zelandu?",
        a: `${F.emergencyNumber}. Vrijedi za policiju, vatrogasce i hitnu pomoć, besplatan je i s mobitela radi i bez kredita. Poziv na 112 s mobitela preusmjerava se na ${F.emergencyNumber}.`,
      },
      {
        q: "Što učiniti ako na plaži osjetim jak potres?",
        a: "Drop, Cover, Hold dok potres ne prestane — zatim odmah na više tlo ili u unutrašnjost. Dug ili jak potres sam je po sebi upozorenje na tsunami.",
      },
    ],
  },

  /* ── Zdravstvo ── */
  {
    slug: "zdravstvena-skrb",
    enSlug: "healthcare-for-visitors",
    nav: "Zdravstvo i ACC",
    title: "Zdravstvena skrb na Novom Zelandu za posjetitelje: ACC, troškovi, osiguranje",
    description:
      "ACC može pokriti ozljede posjetitelja zadobivene u nezgodi, ali ne i bolest. Sporazumi postoje samo s UK-om i Australijom, ne s Hrvatskom.",
    related: ["hitni-brojevi-i-sigurnost", "mobitel-i-sim-kartica", "trajanje-boravka"],
    blocks: [
      {
        p: `Javni zdravstveni sustav na Novom Zelandu za većinu posjetitelja nije besplatan. Koliko ćete platiti, ovisi o dva odvojena pitanja: jeste li ozlijeđeni u nezgodi i imate li pravo na zdravstvenu skrb financiranu iz javnih sredstava.`,
      },
      { h2: "Nezgode: ACC" },
      {
        p: `Novi Zeland ima sustav osiguranja od nezgoda neovisan o krivnji, kojim upravlja Accident Compensation Corporation (ACC). On može preuzeti troškove liječenja ozljeda zadobivenih u nezgodi neovisno o statusu boravka — dakle i za posjetitelje. O podnošenju zahtjeva odlučuje Vaš liječnik ili bolnica; obrazac zahtjeva ispunjavate tijekom liječenja, a ACC mora prihvatiti zahtjev prije nego što išta plati.`,
      },
      {
        note: `ACC se odnosi na ozljede zadobivene u nezgodama. To nije zdravstveno osiguranje: bolest nije nezgoda, a ni kod ozljeda ACC ne pokriva sve. Prema podacima vlade dio troškova možda ćete morati snositi sami.`,
      },
      { h2: "Bolest: u pravilu plaćate sami" },
      {
        p: `Posjetitelji bez prava na skrb financiranu iz javnih sredstava mogu se ipak koristiti javnim uslugama, ali ih obično moraju platiti. Ordinacije liječnika opće prakse (GP) privatna su poduzeća, same određuju cijene i od neupisanih pacijenata obično naplaćuju višu tarifu („casual rate“). Upisati se mogu samo osobe s pravom na skrb financiranu iz javnih sredstava. Prije termina pitajte za cijenu.`,
      },
      { h2: "Sporazumi samo s Ujedinjenim Kraljevstvom i Australijom" },
      {
        ul: [
          `Ujedinjeno Kraljevstvo: britanski državljani s uobičajenim boravištem u UK-u dobivaju pravodobno liječenje tegoba koje su nastale ili se pogoršale nakon dolaska, pod istim uvjetima kao Novozelanđani. Osobe sa stalnim boravkom u UK-u koje nisu britanski državljani nisu obuhvaćene.`,
          `Australija: Australci u privremenom posjetu dobivaju neodgodivo potrebno liječenje, uključujući bolničko liječenje i subvencionirane lijekove — ali ne i subvencionirane posjete liječniku opće prakse ni besplatan prijevoz hitnom pomoći.`,
          `Ni s jednom drugom zemljom sporazum ne postoji — ni s Hrvatskom.`,
        ],
      },
      {
        p: `Health New Zealand napominje da nijedan od ta dva sporazuma ne pokriva sve i da se od 1. prosinca 2026. mijenja tko ima pravo na zdravstvene usluge financirane iz javnih sredstava.`,
      },
      { h2: "Putno osiguranje" },
      {
        p: `Novozelandska vlada posjetiteljima izričito preporučuje sveobuhvatno putno osiguranje s punim pokrićem troškova liječenja — osobito ako nemate pravo na skrb financiranu iz javnih sredstava. Budući da s Hrvatskom nema sporazuma, to se izravno odnosi na putnike s hrvatskom putovnicom.`,
      },
      { h2: "Kako dobiti pomoć" },
      {
        ul: [
          `Hitni slučaj: ${F.emergencyNumber}`,
          `Healthline: ${F.healthline} — besplatno savjetovanje 0–24 sata, dostupni su prevoditelji. Uputit će Vas i na dežurnu liječničku službu ili ljekarnu.`,
          `Intervencije hitne pomoći besplatne su u regiji Wellington; drugdje St John za neke intervencije naplaćuje naknadu.`,
          `U većim mjestima postoje dežurne ljekarne.`,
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
        q: "Plaća li ACC i za turiste?",
        a: "ACC može preuzeti troškove liječenja ozljeda zadobivenih u nezgodi neovisno o statusu boravka, nakon što prihvati zahtjev. Bolesti ACC ne pokriva, a dio troškova možda ćete morati platiti sami.",
      },
      {
        q: "Je li liječenje besplatno za posjetitelje iz Hrvatske?",
        a: "Ne. Novi Zeland ima zdravstvene sporazume samo s Ujedinjenim Kraljevstvom i Australijom. Ostali posjetitelji u pravilu plaćaju sami — zato vlada preporučuje putno osiguranje s punim pokrićem troškova liječenja.",
      },
    ],
  },

  /* ── Vožnja ── */
  {
    slug: "voznja-na-novom-zelandu",
    enSlug: "driving-in-new-zealand",
    nav: "Vožnja na Novom Zelandu",
    title: "Vožnja na Novom Zelandu sa stranom vozačkom dozvolom: što posjetitelji trebaju",
    description:
      "Vožnja lijevom stranom, vozačka dozvola uvijek uz Vas, ako nije na engleskom i prijevod ili IDP. Granice alkohola i promjena u studenome 2026.",
    related: ["hitni-brojevi-i-sigurnost", "trajanje-boravka", "pusenje-i-alkohol", "mobitel-i-sim-kartica"],
    blocks: [
      {
        p: `Posjetitelji na Novom Zelandu smiju voziti sa svojom stranom vozačkom dozvolom sve dok je važeća i dok im na Novom Zelandu pravo na upravljanje vozilom nije oduzeto ili suspendirano. NZeTA s time nema veze — ne zamjenjuje vozačku dozvolu niti je ograničava.`,
      },
      { h2: "Koliko dugo vrijedi strana vozačka dozvola" },
      {
        ul: [
          `Do 31. listopada 2026.: sa stranom dozvolom za osobni automobil do 18 mjeseci od posljednjeg ulaska, s dozvolom za motocikl ili teretno vozilo 12 mjeseci.`,
          `Od 1. studenoga 2026.: za dozvole za osobni automobil rok se skraćuje na 12 mjeseci od dana posljednjeg ulaska.`,
          `Ako ste ušli između 1. studenoga 2024. i 31. listopada 2026., za Vas i dalje vrijedi rok od 18 mjeseci.`,
        ],
      },
      {
        p: `S hrvatskom putovnicom kao posjetitelj smijete ostati do ${F.stayMonths} mjeseca po ulasku (${F.stayUkMonths} mjeseci vrijedi samo za britanske putovnice). Ti su rokovi stoga važni samo ako s drugom vizom ostajete znatno dulje.`,
      },
      { h2: "Ako Vaša vozačka dozvola nije na engleskom" },
      {
        p: `Tada Vam je dodatno potreban točan prijevod na engleski ili međunarodna vozačka dozvola (IDP) — i uvijek originalna vozačka dozvola. Prijevod mora izraditi prevoditeljska služba koju je odobrila NZ Transport Agency (NZTA), veleposlanstvo, konzulat ili High Commission, ili tijelo koje je izdalo Vašu vozačku dozvolu. IDP izdan prema konvenciji UN-a o cestovnom prometu priznaje se kao prijevod; za dozvole za osobni automobil smije biti važeći ili istekao najviše prije šest mjeseci.`,
      },
      {
        note: `Smatra li se hrvatska vozačka dozvola „dozvolom na engleskom“, novozelandska tijela izričito ne navode. Pravilo glasi samo: ako nije na engleskom, uz nju idu priznati prijevod ili IDP i original. Ako želite unajmiti automobil, NZTA preporučuje da prije sklapanja ugovora s agencijom za najam provjerite odgovara li Vaša vozačka dozvola za željeno vozilo. Najnižu dob i ostale uvjete svaka tvrtka određuje sama.`,
      },
      { h2: "Pravila koja posjetitelje često iznenade" },
      {
        ul: [
          `Vozi se lijevom stranom — i na svakom raskrižju te pri uključivanju u cestu držite se lijeve strane.`,
          `Na znaku STOP potpuno se zaustavite, a zatim propustite sav promet. U kružnom toku vozi se u smjeru kazaljke na satu, a prednost ima promet zdesna.`,
          `Na jednotračnim mostovima mala crvena strelica na znaku pokazuje koji smjer mora čekati.`,
          `Puna žuta crta s Vaše strane središnje crte znači zabranu pretjecanja.`,
          `Svi u vozilu moraju biti vezani; djeca mlađa od 7 godina trebaju odobrenu dječju sjedalicu.`,
          `Korištenje mobitela u ruci tijekom vožnje zabranjeno je — kazna NZ$150 i 20 kaznenih bodova.`,
          `Brzine su izražene u km/h i istaknute na znakovima. Vozila teža od 3.500 kg ili s prikolicom (uključujući kamp-prikolicu) smiju voziti najviše 90 km/h, čak i gdje je dopušteno 100.`,
        ],
      },
      { h2: "Alkohol, droge i prebrza vožnja" },
      {
        ul: [
          `Vozači od 20 godina i stariji: granica je 250 mikrograma alkohola po litri izdahnutog zraka (50 mg na 100 ml krvi).`,
          `Vozači mlađi od 20 godina: granica je nula.`,
          `Policija u svakom trenutku smije provesti alkotest i test sline na droge.`,
          `Kazne za prebrzu vožnju kreću se od NZ$30 (manje od 10 km/h iznad ograničenja) do NZ$630 (do 50 km/h iznad ograničenja); za više od 40 km/h iznad ograničenja prijeti i zabrana vožnje od 28 dana.`,
        ],
      },
      {
        p: `Kada Vas policija želi zaustaviti, vozi iza Vas s crvenim i plavim svjetlima i sirenom. Što prije se sigurno zaustavite uz rub ceste i pričekajte u vozilu. Hitne, ali ne i po život opasne događaje u prometu prijavite s mobitela na ${F.roadIncidentMobile}.`,
      },
      {
        note: `NZTA objavljuje brošuru „Driving in New Zealand“ za posjetitelje na mnogim jezicima, kao i cjeloviti New Zealand Road Code online.`,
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
        q: "Smijem li na Novom Zelandu voziti s hrvatskom vozačkom dozvolom?",
        a: "Da, ako je važeća. Ako nije na engleskom, uz original nosite priznati prijevod na engleski ili međunarodnu vozačku dozvolu.",
      },
      {
        q: "Koja je dopuštena razina alkohola na Novom Zelandu?",
        a: "250 mikrograma po litri izdahnutog zraka (50 mg na 100 ml krvi) za vozače od 20 godina i starije, nula za vozače mlađe od 20 godina.",
      },
      {
        q: "Kojom se stranom ceste vozi?",
        a: "Lijevom. Na svakom raskrižju i pri uključivanju u cestu držite se lijeve strane.",
      },
    ],
  },

  /* ── Pušenje i alkohol ── */
  {
    slug: "pusenje-i-alkohol",
    enSlug: "smoking-and-alcohol",
    nav: "Pušenje, e-cigarete i alkohol",
    title: "Pušenje, e-cigarete i alkohol na Novom Zelandu: pravila",
    description:
      "Alkohol, duhan i e-cigarete od 18 godina, a posjetiteljima kao isprava služi putovnica. Zabrana pušenja u zatvorenim prostorima barova te lokalne zabrane alkohola.",
    related: ["voznja-na-novom-zelandu", "praznici", "izjava-pri-dolasku"],
    blocks: [
      { h2: "Kupnja alkohola: od 18 godina, uz putovnicu" },
      {
        p: `Zakonska najniža dob za kupnju je 18 godina. Tko izgleda kao da ima 25 godina ili manje, možda će morati pokazati dokaz o dobi. Priznaju se samo putovnica, novozelandska vozačka dozvola ili Kiwi Access Card. Strana vozačka dozvola nije na popisu — ponesite stoga putovnicu ako želite nešto popiti.`,
      },
      {
        ul: [
          `Barovi, pubovi i klubovi moraju se zatvoriti najkasnije u 4 sata; supermarketi i prodavaonice alkoholnih pića prodaju alkohol od 7 do 23 sata (councili mogu odrediti drukčije vrijeme).`,
          `Pijanim osobama ne smije se posluživati alkohol niti ih se smije puštati u licencirane lokale.`,
          `Tko koristi krivotvoreni dokaz o dobi, riskira kaznu od NZ$250.`,
          `Osobama mlađima od 18 godina alkohol smiju davati samo roditelji ili skrbnici ili druge osobe uz njihov izričit pristanak.`,
        ],
      },
      { h2: "Zone zabrane alkohola" },
      {
        p: `U većini gradova postoje zabrane konzumiranja alkohola na određenim javnim mjestima, primjerice u središtu grada ili oko stadiona. Tko ondje pije ili ima otvorenu ambalažu, riskira kaznu od NZ$250 ili uhićenje — a zona zabrane može obuhvaćati i parkirališta, ne samo ulice i parkove. Konzumiranje alkohola u javnom prijevozu, uključujući taksije, također može dovesti do kazne.`,
      },
      {
        p: `Svaki council sam određuje svoje zone i vremena. U Hamiltonu je, primjerice, konzumiranje alkohola na javnom mjestu u središtu grada zabranjeno 0–24 sata, a na svim ostalim javnim mjestima od 22 do 6 sati. Provjerite na mrežnim stranicama councila grada u kojem se nalazite.`,
      },
      { h2: "Pušenje i e-cigarete" },
      {
        ul: [
          `Pušenje i korištenje e-cigareta uvijek su zabranjeni u zatvorenim prostorima radnih mjesta, licenciranih lokala i nekih zatvorenih javnih prostora — barovi, restorani, kafići, kockarnice i klubovi u zatvorenom su bez duhanskog dima od 2004.`,
          `Na cijelom području škola i dječjih vrtića oboje je zabranjeno, u zatvorenom i na otvorenom.`,
          `Pušenje i korištenje e-cigareta u automobilu u kojem su djeca zabranjeno je.`,
          `Mnogi councili imaju parkove, igrališta ili događanja bez pušenja.`,
          `Duhan i proizvode za e-cigarete smijete kupiti tek od 18 godina.`,
        ],
      },
      {
        p: `Jednokratne e-cigarete ne smiju se prodavati od 17. lipnja 2025. Zakon o „generaciji bez pušenja“, koji bi zabranio prodaju duhana svima rođenima od određene godine nadalje, nikada nije stupio na snagu; ukinut je 2024., pa najniža dob ostaje 18 godina.`,
      },
      { h2: "Vlastiti suveniri" },
      {
        p: `Putnici od ${F.customsAlcoholAgeMin} godina naviše smiju bez carine unijeti do ${F.customsWineBeerLitres} litre vina ili piva, ${F.customsSpiritsBottles} boce žestokih pića ili likera (svaka do 1,125 litre) i ${F.customsCigarettes} cigareta ili 50 g duhanskih proizvoda. Sve iznad toga mora se prijaviti.`,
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
        q: "S koliko se godina na Novom Zelandu može kupiti alkohol?",
        a: "Zakonska najniža dob za kupnju je 18 godina. Osobama mlađima od 18 godina alkohol smiju davati samo roditelji ili skrbnici, ili druge osobe uz njihov pristanak.",
      },
      {
        q: "Mogu li u baru kao ispravu koristiti hrvatsku vozačku dozvolu?",
        a: "Ne. Kao dokaz o dobi priznaju se samo putovnica, novozelandska vozačka dozvola ili Kiwi Access Card.",
      },
      {
        q: "Smijem li pušiti na terasi restorana?",
        a: "Zakon zabranjuje pušenje i korištenje e-cigareta u zatvorenim prostorima. Na otvorenom je to zakonom dopušteno, ali lokal ga može zabraniti i ondje, a neki councili imaju vanjske prostore bez pušenja.",
      },
    ],
  },

  /* ── Dodano 15. 11. 2026. (engleski major-airports / public-transport, datum provjere 15 November 2026).
        Kao i u engleskoj verziji: ne navoditi sadržaje zračne luke Auckland ni SkyBus, cijene AirportLinka
        ni iznose karata u Christchurchu i Queenstownu (nepotvrđeno). ── */
  {
    slug: "zracne-luke-novi-zeland",
    enSlug: "major-airports",
    added: "2026-11-15",
    checked: CHECKED_NOV,
    nav: "Međunarodne zračne luke",
    title: "Međunarodne zračne luke Novog Zelanda: Auckland, Wellington, Christchurch i Queenstown",
    description:
      "Četiri zračne luke s carinskim eGate prolazima, što se događa po dolasku i kako iz svake zračne luke javnim prijevozom stići u grad.",
    related: ["javni-prijevoz", "egate-novi-zeland", "izjava-pri-dolasku", "biosigurnost"],
    blocks: [
      {
        p: `New Zealand Customs upravlja eGate prolazima u četiri zračne luke — Auckland, Wellington, Christchurch i Queenstown — i za putnike koji dolaze i za one koji odlaze. Od te četiri samo Auckland prihvaća tranzitne putnike.`,
      },
      { h2: "Po dolasku" },
      {
        ul: [
          `Ispunite New Zealand Traveller Declaration (NZTD) prije nego što stignete do granične kontrole. Prema carini ona se automatski provjerava kada skenirate putovnicu na eGateu ili kada granični službenik provjerava Vašu putovnicu; ništa ne morate ispisivati.`,
          `Carina upozorava da carinska kontrola, preuzimanje prtljage i biosigurnosna kontrola mogu trajati dulje nego obično te da su redovi česti.`,
          `Svi međunarodni dolasci prolaze biosigurnosnu procjenu rizika.`,
        ],
      },
      { h2: "eGate prolazi zamjenjuju se do rujna 2027." },
      {
        p: `Carina do rujna 2027. u cijeloj zemlji zamjenjuje eGate prolaze i upozorava da zbog toga čekanje može biti dulje nego obično. Tko u tom razdoblju napušta Novi Zeland, prema carini svakako treba predvidjeti dodatno vrijeme za odlazak i carinsko otpremanje.`,
      },
      { h2: "Auckland" },
      {
        p: `Auckland International Airport jedina je zračna luka preko koje možete putovati u tranzitu kroz Novi Zeland, a tranzitni putnici moraju ostati u tranzitnoj zoni. Javni prijevoz između zračne luke i grada organizira Auckland Transport: narančasti autobus AirportLink polazi s međunarodnog terminala sa stajališta A, a s domaćeg terminala sa stajališta B. Linije i načine plaćanja objašnjava naša stranica o javnom prijevozu.`,
      },
      { h2: "Wellington" },
      {
        ul: [
          `Airport Express vozi sedam dana u tjednu između zračne luke Wellington i glavnog kolodvora (Wellington Railway Station).`,
          `Vožnja traje otprilike 25–35 minuta, ovisno o prometu.`,
          `Izađite iz terminala u prizemlju kroz vrata E i slijedite oznake za Airport Express.`,
          `Prema Wellington Airport kartice Snapper možete kupiti za NZ$10 ili nadoplatiti na kiosku Snapper u prizemlju kod vrata E (blizu International Arrivals).`,
        ],
      },
      { h2: "Christchurch" },
      {
        ul: [
          `Autobusi polaze sa sjevernog kraja International Arrivals, pokraj hotela Novotel (izlaz kroz vrata 9).`,
          `Linija 3 vozi od zračne luke preko Avonheada i središta grada do Sumnera. Christchurch Airport opisuje je kao redovitu liniju svakih 10 minuta radnim danom i svakih 15 minuta vikendom.`,
          `Linija 29 vozi od zračne luke preko Fendaltona u grad, svakih 30 minuta, sedam dana u tjednu.`,
        ],
      },
      { h2: "Queenstown" },
      {
        ul: [
          `Pri međunarodnom dolasku najprije prolazite graničnu kontrolu, a zatim preuzimate prtljagu.`,
          `Stajališta javnih autobusa nalaze se ispred terminala i dobro su označena; autobusi staju otprilike svakih 15 minuta blizu dolaznog i odlaznog dijela.`,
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
    slug: "javni-prijevoz",
    enSlug: "public-transport",
    added: "2026-11-15",
    checked: CHECKED_NOV,
    nav: "Javni prijevoz",
    title: "Javni prijevoz na Novom Zelandu: Auckland, Wellington, Christchurch i Queenstown",
    description:
      "Kako posjetitelji u pojedinom gradu plaćaju autobus i vlak, veze sa zračnim lukama, gornje granice cijena i trajekt Interislander — prema podacima prijevoznika.",
    related: ["zracne-luke-novi-zeland", "voznja-na-novom-zelandu", "novac-i-napojnica", "mobitel-i-sim-kartica"],
    blocks: [
      {
        p: `Svaka regija ima vlastiti javni prijevoz s vlastitom karticom. U nekoliko gradova možete platiti beskontaktno bankovnom karticom, ali pravila se razlikuju od mjesta do mjesta. U nastavku je navedeno što navode pojedini prijevoznici.`,
      },
      { h2: "Auckland: od zračne luke do grada" },
      {
        ul: [
          `Narančasti autobus AirportLink povezuje zračnu luku Auckland s kolodvorom Puhinui Station i autobusnim kolodvorom Manukau Bus Station.`,
          `S kolodvora Puhinui Station vozi svakih 10 minuta od 4:30 do 0:40, sedam dana u tjednu.`,
          `Od kolodvora Puhinui Station do međunarodnog terminala vožnja traje 18 do 20 minuta, do domaćeg terminala 13 do 17 minuta.`,
          `U Puhinuiju vlakovi linija East West Line i South City Line voze prema Karanga-a-Hape, Te Waihorotiu i Waitematā.`,
          `Kao alternativa, linija 38 vozi između zračne luke i Onehunge preko Māngere Town Centrea; od Onehunge do zračne luke vožnja traje 30 do 35 minuta.`,
          `Kada zbog radova vlakovi ne voze, uzmite zamjenski autobus do Puhinuija.`,
        ],
      },
      { h2: "Auckland: plaćanje" },
      {
        p: `Auckland Transport prihvaća karticu AT HOP, beskontaktne debitne ili kreditne kartice (Visa, Mastercard, American Express, UnionPay) ili pametni telefon odnosno pametni sat.`,
      },
      {
        ul: [
          `Kartica AT HOP kupljena osobno stoji NZ$5 (uz nadoplatu od najmanje NZ$1 pri kupnji), a na automatu NZ$25 uključujući NZ$20 kredita. Prodaje se na domaćem i na međunarodnom terminalu zračne luke Auckland.`,
          `Beskontaktna plaćanja obračunavaju se po HOP tarifi za odrasle.`,
          `Svaka osoba mora se prijaviti i odjaviti vlastitom beskontaktnom karticom ili vlastitim uređajem; beskontaktno se ne može platiti za drugoga.`,
          `S karticom AT HOP unutar 7 dana platit ćete najviše NZ$50. Pri beskontaktnom plaćanju te gornje granice za 7 dana nema, nego postoji dnevna gornja granica od NZ$20.`,
          `Pri presjedanju se morate ponovno prijaviti unutar 30 minuta od odjave i završiti putovanje unutar 4 sata.`,
          `Fullers360 prema Waihekeu i turistički trajekti isključeni su iz beskontaktnog plaćanja.`,
          `Papirnate karte postoje samo za vlakove i trajekte, ne za autobuse.`,
          `Ako Vaše beskontaktne vožnje u jednom danu prijeđu NZ$35, na izvodu se mogu pojaviti kao 2 transakcije.`,
        ],
      },
      { h2: "Wellington: Airport Express" },
      {
        ul: [
          `Metlinkov Airport Express (AX) vozi sedam dana u tjednu svakih 10–20 minuta, osim prvih polazaka ujutro i navečer.`,
          `Od kolodvora Wellington do zračne luke vožnja traje otprilike 25–35 minuta.`,
          `Plaća se u vozilu karticom Snapper, gotovinom ili beskontaktno.`,
          `Odrasli: NZ$12,00 gotovinom ili beskontaktno, NZ$9,23 karticom Snapper. Djeca: NZ$6,00 gotovinom ili beskontaktno, NZ$4,62 karticom Snapper.`,
          `Airport Express ima vlastiti sustav beskontaktnog plaćanja: pri ulasku jednom prislonite karticu na terminal u prednjem dijelu autobusa; odjava nije potrebna.`,
          `Popusti izvan vršnih sati i besplatno presjedanje ne vrijede za Airport Express.`,
          `Jednom karticom Snapper može se prijaviti do 5 osoba.`,
        ],
      },
      {
        p: `Metlink napominje da strani ekvivalenti kartice SuperGold ne daju pravo na besplatne vožnje izvan vršnih sati.`,
      },
      { h2: "Christchurch: Motu Move" },
      {
        ul: [
          `Autobusi i trajekti Metro u Christchurchu, Selwynu i Waimakaririju koriste Motu Move za plaćanje i karte.`,
          `Možete platiti beskontaktno kreditnom ili debitnom karticom, uključujući Apple Pay i Google Pay — ali samo za jednu osobu po kartici ili uređaju.`,
          `Ako niste u Christchurchu, kartice Motu Move možete naručiti online za NZ$10 po kartici, uz najmanju nadoplatu od NZ$5.`,
          `Svi načini plaćanja Motu Move podržavaju gornje granice cijena i do dva besplatna presjedanja unutar 2 sata.`,
        ],
      },
      {
        note: `Prema Christchurch Airport kartice Metrocard i gotovina u autobusima Metro još se primaju, ali se ukidaju 23. studenoga 2026. Od tog datuma vožnje Metroom više nećete moći platiti karticom Metrocard ni gotovinom.`,
      },
      { h2: "Queenstown: Orbus i kartica Bee Card" },
      {
        ul: [
          `Mrežom Orbus upravlja Otago Regional Council.`,
          `Registrirana kartica Bee Card nudi najpovoljnije cijene; u vozilu se prima i gotovina.`,
          `Za neregistrirane kartice vrijedi cijena za odrasle.`,
          `Karticu Bee Card možete nabaviti online, u trgovini PaperPlus u terminalu zračne luke ili tijekom radnog vremena u uredu Otago Regional Councila u Franktonu.`,
          `Tko unutar 45 minuta presjedne s istom karticom Bee Card, ima jedno besplatno presjedanje.`,
        ],
      },
      { h2: "Između otoka i vlakom" },
      {
        p: `Great Journeys New Zealand, u sklopu KiwiRaila, upravlja trajektom Interislander preko Cookova tjesnaca između Wellingtona i Pictona — plovidba od 93 kilometra koja traje tri i pol sata — te trima željezničkim linijama: Northern Explorer (Auckland – Wellington), TranzAlpine (Christchurch – Greymouth) i Coastal Pacific (Christchurch – Picton).`,
      },
      {
        note: `Cijene, vozne redove i izmjene objavljuje svaki prijevoznik sam. Za dan svojeg putovanja provjerite stranicu odgovarajućeg prijevoznika.`,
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

export const HR_PRACTICAL: LangPage[] = RAW.map((p) => ({ ...p, checked: p.checked ?? CHECKED }));
