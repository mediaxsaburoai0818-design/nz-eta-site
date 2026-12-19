import { FACTS as F } from "./_schema";
import type { LangPage } from "./_schema";

/*
 * Versi Bahasa Melayu — halaman praktikal selepas ketibaan (padanan 14 halaman data/pages-practical.ts).
 * Pembaca: pemegang pasport Brunei (utama) dan Malaysia.
 * Fakta = ~/projects/nz-entry-facts-2026-10-12.md dan nzeta-eligibility.md.
 *
 * - Jangan tambah fakta yang tiada dalam versi Inggeris / helaian fakta.
 * - Tempoh tinggal: 3 bulan setiap kemasukan (6 bulan hanya untuk pasport UK).
 * - eGate: Brunei TIADA dalam senarai (kaunter pemeriksaan pasport berpegawai); Malaysia ADA dalam senarai (ditambah Oktober 2025).
 * - Jenis palam dan status bahasa lesen memandu Brunei/Malaysia tidak dinyatakan (gunakan perkataan umum).
 * - Nombor melalui F.
 */
/* Halaman yang disemak pada sumber rasmi pada 2026-10-12 (tarikh semakan yang dipaparkan) */
const CHECKED = "12 Oktober 2026";
/* Halaman yang disemak pada 2026-11-15 (lapangan-terbang-new-zealand / pengangkutan-awam = major-airports / public-transport) */
const CHECKED_NOV = "15 November 2026";

const RAW: LangPage[] = [
  /* ── Hub ── */
  {
    slug: "ketibaan-di-new-zealand",
    enSlug: "arriving-in-new-zealand",
    nav: "Ketibaan di New Zealand",
    title: "Ketibaan di New Zealand: panduan praktikal selepas NZeTA",
    description:
      "NZeTA membolehkan anda menaiki kapal terbang. Selepas itu yang penting: eGate, biosekuriti, wang, memandu, telefon, kesihatan dan cuti umum.",
    related: ["pengisytiharan-ketibaan", "biosekuriti", "egate-new-zealand"],
    blocks: [
      {
        p: `NZeTA hanya menentukan sama ada anda dibenarkan menaiki kapal terbang. Sebaik sahaja anda mendarat, peraturan lain pula terpakai — daripada pemeriksaan sempadan dan biosekuriti hinggalah memandu, wang dan penjagaan kesihatan. Setiap halaman di bawah telah disemak dengan agensi kerajaan New Zealand yang berkaitan.`,
      },
      { h2: "Di sempadan" },
      {
        links: [
          { href: "/ms/pengisytiharan-ketibaan/", label: "Pengisytiharan ketibaan (NZTD)" },
          { href: "/ms/egate-new-zealand/", label: "eGate dan pemeriksaan pasport" },
          { href: "/ms/biosekuriti/", label: "Biosekuriti" },
          { href: "/ms/elaun-kastam/", label: "Elaun bebas cukai kastam" },
          { href: "/ms/ubat-ubatan/", label: "Membawa ubat-ubatan" },
        ],
      },
      { h2: "Semasa anda berada di New Zealand" },
      {
        links: [
          { href: "/ms/cecair-bagasi-tangan/", label: "Cecair dalam bagasi tangan" },
          { href: "/ms/wang-dan-tip/", label: "Wang, kad dan tip" },
          { href: "/ms/tiada-bayaran-balik-gst/", label: "Tiada bayaran balik GST" },
          { href: "/ms/telefon-dan-kad-sim/", label: "Telefon dan kad SIM" },
          { href: "/ms/palam-dan-elektrik/", label: "Palam dan bekalan elektrik" },
          { href: "/ms/cuti-umum/", label: "Cuti umum 2026–2027" },
          { href: "/ms/kecemasan-dan-keselamatan/", label: "Kecemasan dan keselamatan" },
          { href: "/ms/penjagaan-kesihatan/", label: "Kesihatan dan ACC" },
          { href: "/ms/memandu-di-new-zealand/", label: "Memandu di New Zealand" },
          { href: "/ms/merokok-dan-alkohol/", label: "Merokok, vape dan alkohol" },
          { href: "/ms/lapangan-terbang-new-zealand/", label: "Lapangan terbang antarabangsa" },
          { href: "/ms/pengangkutan-awam/", label: "Pengangkutan awam" },
        ],
      },
    ],
  },

  /* ── eGate ── */
  {
    slug: "egate-new-zealand",
    enSlug: "egate-new-zealand",
    nav: "eGate dan pemeriksaan pasport",
    title: `eGate di New Zealand: pasport Malaysia layak, pasport Brunei melalui kaunter`,
    description: `eGate di Auckland, Wellington, Christchurch dan Queenstown: e-pasport dari ${F.egateCountries} negara, umur ${F.egateMinAge} tahun ke atas. Malaysia ada dalam senarai, Brunei tidak. NZTD tetap wajib.`,
    related: ["pengisytiharan-ketibaan", "biosekuriti", "cecair-bagasi-tangan"],
    blocks: [
      {
        p: `Perkhidmatan Kastam New Zealand (New Zealand Customs) mengendalikan eGate automatik di empat lapangan terbang — Auckland, Wellington, Christchurch dan Queenstown — untuk ketibaan dan juga perlepasan. Gate tersebut membaca pasport elektronik anda dan memadankan wajah anda secara biometrik dengan gambar dalam pasport.`,
      },
      { h2: "Siapa yang boleh menggunakan eGate" },
      {
        ul: [
          `Anda mestilah berumur sekurang-kurangnya ${F.egateMinAge} tahun.`,
          `Anda memerlukan e-pasport (dengan simbol cip pada kulit hadapan) dari salah satu daripada ${F.egateCountries} negara dan wilayah yang diluluskan.`,
          `Brunei tiada dalam senarai. Pemegang pasport Brunei melalui kaunter pemeriksaan pasport yang dikendalikan oleh pegawai sempadan, bukan eGate.`,
          `Malaysia ada dalam senarai — ia termasuk dalam negara dan wilayah yang ditambah oleh Kastam New Zealand pada Oktober 2025. Pemegang e-pasport Malaysia yang berumur ${F.egateMinAge} tahun ke atas boleh menggunakan eGate.`,
          `Keluarga yang membawa kanak-kanak di bawah umur 10 tahun akan diarahkan ke kaunter yang dikendalikan oleh pegawai sempadan.`,
        ],
      },
      {
        note: `NZeTA dan eGate adalah dua perkara yang berbeza. NZeTA membolehkan anda menaiki kapal terbang; eGate hanyalah salah satu cara pasport anda diperiksa semasa tiba. Kelayakan bagi satu tidak menentukan yang satu lagi — pemegang pasport Brunei memerlukan NZeTA, tetapi tidak menggunakan eGate.`,
      },
      { h2: "Pengisytiharan ketibaan tetap wajib" },
      {
        p: `Semua yang tiba mesti melengkapkan New Zealand Traveller Declaration (NZTD) sebelum pemeriksaan pasport — sama ada anda menggunakan eGate atau melalui kaunter berpegawai. Ia percuma. Pengisytiharan itu dipautkan kepada pasport anda dan disemak secara automatik apabila pasport diimbas di eGate atau diperiksa oleh pegawai sempadan, jadi anda tidak perlu mencetak apa-apa.`,
      },
      { h2: "Di eGate (bagi yang layak)" },
      {
        ul: [
          `Sediakan pasport anda untuk diimbas.`,
          `Tanggalkan topi, selendang atau tudung muka yang menutup sebahagian wajah.`,
          `Anda boleh terus memakai cermin mata jika anda memakainya dalam gambar pasport dan bingkainya nipis.`,
          `Semasa berlepas, sediakan pasport dan pas masuk (boarding pass) anda.`,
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
          label: "New Zealand Customs Service — eleven more countries and territories eligible for eGates (Okt. 2025)",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/eleven-more-countries-and-territories-now-eligible-to-use-egates",
        },
      },
    ],
    faq: [
      {
        q: "Bolehkah pemegang pasport Brunei menggunakan eGate?",
        a: `Tidak. Brunei tiada dalam senarai eGate Kastam New Zealand, jadi pengembara berpasport Brunei melalui kaunter pemeriksaan pasport yang dikendalikan oleh pegawai sempadan. Ini tidak menjejaskan NZeTA dan tidak mengecualikan anda daripada melengkapkan NZTD.`,
      },
      {
        q: "Bolehkah pemegang pasport Malaysia menggunakan eGate?",
        a: `Ya. Malaysia ada dalam senarai eGate Kastam New Zealand (ditambah pada Oktober 2025) — dengan syarat anda mempunyai e-pasport dan berumur sekurang-kurangnya ${F.egateMinAge} tahun.`,
      },
      {
        q: "Adakah saya masih memerlukan pengisytiharan ketibaan jika menggunakan eGate?",
        a: "Ya. Semua pengembara mesti melengkapkan NZTD sebelum pemeriksaan pasport. Ia disemak secara automatik apabila pasport anda diperiksa — di eGate atau di kaunter.",
      },
      {
        q: "Bolehkah anak saya yang berumur lapan tahun menggunakan eGate?",
        a: `Tidak. Umur minimum ialah ${F.egateMinAge} tahun, dan keluarga yang membawa kanak-kanak di bawah umur 10 tahun diarahkan ke kaunter yang dikendalikan oleh pegawai sempadan.`,
      },
    ],
  },

  /* ── Cecair ── */
  {
    slug: "cecair-bagasi-tangan",
    enSlug: "airport-security-liquids",
    nav: "Cecair dalam bagasi tangan",
    title: `Cecair dalam bagasi tangan di New Zealand: ${F.liquidsContainerMl} ml, untuk penerbangan antarabangsa sahaja`,
    description: `Penerbangan antarabangsa dari New Zealand: cecair dalam bagasi tangan dalam bekas sehingga ${F.liquidsContainerMl} ml, satu beg ${F.liquidsBagLitres} liter. Penerbangan domestik: tiada had.`,
    related: ["transit-auckland", "egate-new-zealand", "biosekuriti"],
    blocks: [
      {
        p: `Pemeriksaan keselamatan di lapangan terbang New Zealand dijalankan oleh Aviation Security Service (AvSec). Peraturannya bagi serbuk, cecair, aerosol dan gel terpakai kepada bagasi tangan dalam penerbangan antarabangsa — bukan penerbangan domestik dan bukan bagasi yang didaftarkan masuk.`,
      },
      { h2: "Penerbangan antarabangsa: had yang ditetapkan" },
      {
        ul: [
          `Setiap bekas tidak boleh melebihi ${F.liquidsContainerMl} ml — yang dikira ialah saiz bekas, bukan jumlah isi yang masih ada di dalamnya.`,
          `Semua bekas mesti muat ke dalam satu beg plastik boleh tutup semula berukuran ${F.liquidsBagCm} × ${F.liquidsBagCm} cm (kira-kira ${F.liquidsBagLitres} liter).`,
          `Jika bekas menunjukkan mililiter dan gram, mililiter yang diambil kira.`,
          `Tin semburan mesti mempunyai penutup atau kunci.`,
          `Apa-apa yang lebih besar mesti dimasukkan ke dalam bagasi yang didaftarkan masuk.`,
        ],
      },
      { h2: "Had berasingan untuk serbuk" },
      {
        p: `New Zealand juga mengehadkan serbuk bukan organik (seperti sesetengah kosmetik atau garam mandian) kepada ${F.powdersMl} ml atau ${F.powdersMl} g bagi setiap orang — lebih kurang sebanyak satu tin minuman. Serbuk tidak perlu dimasukkan ke dalam beg plastik.`,
      },
      { h2: "Pengecualian" },
      {
        ul: [
          `Ubat preskripsi yang anda perlukan semasa penerbangan: dalam bungkusan asal, atas nama anda (seperti dalam dokumen perjalanan), dengan bukti daripada doktor jika keperluannya tidak jelas.`,
          `Makanan, minuman, susu formula bayi, susu dan makanan bayi untuk kanak-kanak kecil, dalam kuantiti yang munasabah untuk penerbangan.`,
          `Produk diet khas, dengan bukti daripada doktor.`,
          `Barangan bebas cukai yang dibeli di New Zealand selepas pemeriksaan keselamatan.`,
        ],
      },
      {
        note: `Makanan beku tetap dianggap cecair jika ia cair atau boleh disapu pada suhu bilik. Jika perjalanan anda melalui negara lain, AvSec menasihatkan anda menyemak peraturan di setiap lapangan terbang dalam laluan anda — termasuk bagi barangan bebas cukai yang dibeli di New Zealand.`,
      },
      { h2: "Penerbangan domestik" },
      {
        p: `Dalam penerbangan di dalam New Zealand, tiada had bagi cecair, dan ubat-ubatan boleh dibawa tanpa sekatan. Sesetengah penerbangan serantau dengan pesawat kurang daripada 90 tempat duduk tidak mempunyai pemeriksaan keselamatan langsung.`,
      },
      {
        p: `AvSec mengesyorkan anda tiba di lapangan terbang 90 minit sebelum penerbangan domestik dan tiga jam sebelum penerbangan antarabangsa.`,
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
        q: "Adakah terdapat had cecair dalam penerbangan domestik di New Zealand?",
        a: "Tidak. Had AvSec hanya terpakai kepada bagasi tangan dalam penerbangan antarabangsa.",
      },
      {
        q: "Bolehkah saya membawa susu bayi melalui pemeriksaan keselamatan?",
        a: "Ya. Susu formula bayi, susu, makanan bayi dan minuman untuk kanak-kanak kecil dibenarkan melebihi had, dalam kuantiti yang munasabah untuk penerbangan.",
      },
      {
        q: "Adakah botol 200 ml yang separuh kosong dibenarkan?",
        a: `Tidak. Yang menentukan ialah saiz bekas — setiap bekas melebihi ${F.liquidsContainerMl} ml akan ditolak, walaupun isinya kurang.`,
      },
    ],
  },

  /* ── Wang ── */
  {
    slug: "wang-dan-tip",
    enSlug: "money-and-tipping",
    nav: "Wang, kad dan tip",
    title: "Wang di New Zealand: tunai, kad, GST dan tip",
    description: `Pembayaran dalam dolar New Zealand. Harga termasuk ${F.gstRate} GST atau menyatakannya, tip tidak lazim, tunai ${F.customsCashThreshold} ke atas mesti diisytiharkan.`,
    related: ["tiada-bayaran-balik-gst", "kos", "pengisytiharan-ketibaan"],
    blocks: [
      {
        p: `Mata wang New Zealand ialah dolar New Zealand (NZD). Visa dan Mastercard paling meluas diterima, dan banyak kedai di bandar besar menerima Apple Pay. Cek kembara tidak lagi diterima.`,
      },
      { h2: "Wang kertas, syiling dan pembundaran" },
      {
        ul: [
          `Wang kertas: 5, 10, 20, 50 dan 100 dolar.`,
          `Syiling: 10, 20 dan 50 sen, 1 dan 2 dolar — tiada syiling 1, 2 atau 5 sen.`,
          `Bagi bayaran tunai, jumlah dibundarkan: kebanyakan kedai membundarkan ke bawah jumlah yang berakhir dengan 1–4 sen dan ke atas jumlah yang berakhir dengan 6–9 sen. Cara mengendalikan 5 sen ditentukan oleh kedai.`,
        ],
      },
      { h2: `GST ialah ${F.gstRate}` },
      {
        p: `Barangan dan perkhidmatan dikenakan ${F.gstRate} Goods and Services Tax (GST). Menurut Commerce Commission, harga mesti termasuk GST atau menyatakan dengan jelas bahawa GST tidak termasuk. Anda boleh secara munasabah menjangkakan harga di rak sama dengan harga di kaunter bayaran. Catatan dalam cetakan kecil bahawa GST akan ditambah biasanya tidak mencukupi.`,
      },
      {
        note: `Pelawat tidak boleh menuntut semula GST semasa meninggalkan New Zealand. Jika anda ingin mengelakkannya bagi pembelian besar, ia perlu diatur semasa membeli — lihat halaman bayaran balik GST.`,
      },
      { h2: "Surcaj pembayaran kad" },
      {
        p: `Sesetengah kedai mengenakan surcaj bagi pembayaran kad. Jika demikian, ia mesti dipaparkan dengan jelas — pada papan tanda di terminal atau dalam troli beli-belah dalam talian. Perniagaan dijangka menawarkan sekurang-kurangnya satu cara pembayaran tanpa surcaj; di kedai, ini biasanya bermaksud memasukkan atau meleretkan kad debit dan bukannya membayar tanpa sentuh.`,
      },
      { h2: "Tip" },
      {
        p: `Tip tidak diwajibkan di New Zealand, termasuk di restoran dan bar. Hotel dan restoran tidak menambah caj perkhidmatan pada bil. Memberi tip untuk perkhidmatan yang baik adalah pilihan anda sepenuhnya.`,
      },
      { h2: `Wang tunai ${F.customsCashThreshold} ke atas` },
      {
        p: `Wang tunai sebanyak ${F.customsCashThreshold} atau lebih (atau nilai setara dalam mata wang asing) mesti diisytiharkan kepada kastam — semasa tiba dan semasa berlepas. Semasa berlepas, ini dilakukan melalui Border Cash Report, secara bertulis atau dalam talian dalam tempoh 72 jam sebelum perjalanan.`,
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
        q: "Adakah tip diberikan di New Zealand?",
        a: "Ia tidak dijangkakan. Menurut Tourism New Zealand, tip tidak diwajibkan walaupun di restoran dan bar, dan tiada caj perkhidmatan pada bil.",
      },
      {
        q: "Adakah harga dipaparkan termasuk cukai?",
        a: `Biasanya ya. Harga mesti termasuk ${F.gstRate} GST atau menyatakan dengan jelas bahawa GST tidak termasuk.`,
      },
      {
        q: "Berapa banyak wang tunai yang boleh saya bawa ke New Zealand?",
        a: `Tiada had maksimum, tetapi ${F.customsCashThreshold} atau lebih (atau nilai setara dalam mata wang asing) mesti diisytiharkan kepada kastam semasa tiba dan berlepas.`,
      },
    ],
  },

  /* ── GST ── */
  {
    slug: "tiada-bayaran-balik-gst",
    enSlug: "gst-refund-for-visitors",
    nav: "Tiada bayaran balik GST",
    title: "Bayaran balik GST untuk pelancong di New Zealand? Tiada — ini alternatifnya",
    description: `New Zealand tidak memulangkan GST kepada pelawat. ${F.gstRate} itu hanya boleh dielakkan semasa membeli: bebas cukai, penghantaran ke luar negara atau pengambilan di kawasan berlepas.`,
    related: ["wang-dan-tip", "cecair-bagasi-tangan", "pengisytiharan-ketibaan"],
    blocks: [
      {
        p: `Banyak negara memulangkan cukai jualan kepada pelawat yang berlepas. New Zealand tidak. Kastam New Zealand menyatakannya dengan jelas: tiada bayaran balik GST bagi barangan yang anda beli di New Zealand. Tiada kaunter bayaran balik di lapangan terbang dan tiada borang untuk dihantar kemudian.`,
      },
      { h2: "Cara membeli tanpa GST" },
      {
        p: `GST hanya boleh dielakkan jika anda mengaturnya semasa membeli. Kastam menyenaraikan tiga cara:`,
      },
      {
        ul: [
          `Membeli di kedai bebas cukai.`,
          `Meminta peniaga menghantar barangan ke luar negara.`,
          `Meminta peniaga menghantar barangan ke kawasan selepas pemeriksaan keselamatan — contohnya ke tempat pengambilan di terminal antarabangsa selepas kastam dan pemeriksaan keselamatan — untuk anda ambil semasa berlepas.`,
        ],
      },
      {
        p: `Jabatan cukai Inland Revenue menganggap jualan sebegini sebagai bebas GST (zero-rated): peniaga menghantar barangan ke luar negara atau ke lapangan terbang untuk anda ambil semasa berlepas. Tanya sebelum membayar sama ada kedai itu menawarkan cara ini — bukan semua peniaga berbuat demikian.`,
      },
      {
        note: `Barangan yang dibeli dengan cara ini meninggalkan New Zealand bersama anda atau dihantar ke luar negara. Di negara asal anda, duti atau cukai mungkin dikenakan mengikut elaun di sana.`,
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
        q: "Bolehkah saya menuntut semula GST di Lapangan Terbang Auckland?",
        a: "Tidak. New Zealand tidak mempunyai skim bayaran balik GST untuk pelawat. GST hanya boleh dielakkan semasa membeli — melalui kedai bebas cukai, penghantaran oleh peniaga atau penghantaran ke kawasan selepas pemeriksaan keselamatan.",
      },
      {
        q: "Adakah harga di kedai bebas cukai sudah tanpa GST?",
        a: "Jualan kedai bebas cukai kepada pengembara antarabangsa yang berlepas adalah bebas GST (zero-rated) — sebab itulah barangan dijual tanpa GST di sana.",
      },
    ],
  },

  /* ── Telefon ── */
  {
    slug: "telefon-dan-kad-sim",
    enSlug: "phones-and-sim-cards",
    nav: "Telefon dan kad SIM",
    title: "Telefon bimbit di New Zealand: kad SIM, liputan rangkaian dan Wi-Fi",
    description: `Untuk rangkaian tempatan, anda memerlukan SIM New Zealand. Liputan baik di bandar, ada kawasan tanpa liputan di luar bandar. ${F.emergencyNumber} percuma walaupun tanpa baki kredit.`,
    related: ["kecemasan-dan-keselamatan", "memandu-di-new-zealand", "palam-dan-elektrik"],
    blocks: [
      {
        p: `Nasihat Tourism New Zealand mudah sahaja: jika anda ingin menggunakan panggilan dan data mudah alih dalam rangkaian New Zealand dengan telefon dari luar negara, belilah kad SIM daripada salah satu penyedia tempatan — pelan prabayar disyorkan.`,
      },
      { h2: "Sebelum membeli" },
      {
        ul: [
          `Jika anda bercadang menggunakan perayauan (roaming) dengan kad SIM Brunei atau Malaysia anda, tanyakan harganya kepada penyedia anda sendiri sebelum bertolak — caj perayauan ditetapkan oleh mereka, bukan oleh New Zealand.`,
          `Pakej prabayar berbeza terutamanya dari segi jumlah data; bandingkan tawaran terus di laman web penyedia.`,
        ],
      },
      { h2: "Liputan rangkaian" },
      {
        p: `Bandar dan pekan besar mempunyai liputan mudah alih yang kuat, dan 5G tersedia. Di luar kawasan itu, liputan sangat berbeza-beza. Sesetengah kawasan luar bandar dan terpencil tiada liputan langsung. Jangan bergantung pada telefon untuk meminta bantuan di kawasan pedalaman.`,
      },
      { h2: "Wi-Fi percuma" },
      {
        p: `Lapangan terbang utama dan sesetengah lapangan terbang serantau menyediakan Wi-Fi percuma di terminal, begitu juga perpustakaan awam di seluruh negara.`,
      },
      { h2: "Panggilan kecemasan" },
      {
        p: `Panggilan ke ${F.emergencyNumber} adalah percuma dan boleh dibuat dari telefon bimbit walaupun tanpa baki kredit. Jika anda mendail 112 dari telefon bimbit di New Zealand, anda juga akan disambungkan ke ${F.emergencyNumber}.`,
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
        q: "Adakah nombor 112 berfungsi di New Zealand?",
        a: `Ya. Menurut Polis New Zealand, panggilan 112 dari telefon bimbit di New Zealand akan disambungkan ke ${F.emergencyNumber}.`,
      },
      {
        q: "Adakah terdapat liputan di laluan mendaki?",
        a: "Selalunya tidak. Sesetengah kawasan luar bandar dan terpencil tiada liputan rangkaian. Bawalah suar lokasi peribadi (Personal Locator Beacon) di kawasan pedalaman dan bukannya bergantung pada telefon.",
      },
    ],
  },

  /* ── Palam ── */
  {
    slug: "palam-dan-elektrik",
    enSlug: "power-plugs",
    nav: "Palam dan bekalan elektrik",
    title: `Palam elektrik di New Zealand: Jenis I, ${F.voltage} ${F.frequency}`,
    description: `New Zealand menggunakan palam Jenis I dengan dua pin leper yang condong, bekalan ${F.voltage}, ${F.frequency}. Peranti tanpa palam Jenis I memerlukan penyesuai.`,
    related: ["telefon-dan-kad-sim", "wang-dan-tip", "apa-itu-nzeta"],
    blocks: [
      {
        p: `New Zealand menggunakan palam Jenis I — sama seperti di Australia dan banyak pulau Pasifik. Palam ini mempunyai tiga pin leper: dua pin condong seperti huruf V terbalik dan satu pin tegak di bawahnya. Voltan bekalan ialah ${F.voltage} pada ${F.frequency}.`,
      },
      { h2: "Penyesuai atau penukar voltan?" },
      {
        ul: [
          `Penyesuai (adapter) hanya menukar bentuk palam. Anda memerlukannya melainkan peranti anda sudah mempunyai palam Jenis I.`,
          `Penukar voltan (transformer) menukar voltan. Anda hanya memerlukannya jika peranti anda tidak direka untuk voltan New Zealand.`,
          `Lihat label penarafan pada peranti atau pengecas: Tourism New Zealand menasihatkan anda menyemak sama ada label itu menyatakan dengan jelas bahawa peranti boleh digunakan dengan selamat sehingga 240 volt.`,
          `Jika tidak — contohnya sesetengah peranti untuk negara bervoltan lebih rendah seperti Amerika Syarikat, Kanada atau Jepun — anda juga memerlukan penukar voltan.`,
        ],
      },
      {
        note: `Banyak bilik mandi hotel dan motel mempunyai soket 110 V. Ia hanya untuk pencukur elektrik (dinilai 20 watt) — jangan sambungkan peranti lain kepadanya.`,
      },
      {
        p: `Peralatan elektrik yang dijual di New Zealand mesti direka untuk bekalan biasa ${F.voltage} ${F.frequency} dan dilabel dengan sewajarnya.`,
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
        q: "Adakah palam UK atau Eropah sesuai digunakan di New Zealand?",
        a: "Tidak. Palam UK (Jenis G) dan Eropah (Jenis C/F) memerlukan penyesuai untuk soket Jenis I di New Zealand. Secara umumnya, mana-mana palam yang bukan Jenis I memerlukan penyesuai.",
      },
      {
        q: "Adakah palam Australia berfungsi di New Zealand?",
        a: "Ya. Kedua-dua negara menggunakan palam Jenis I.",
      },
    ],
  },

  /* ── Cuti umum ── */
  {
    slug: "cuti-umum",
    enSlug: "public-holidays",
    nav: "Cuti umum 2026–2027",
    title: "Cuti umum di New Zealand 2026 dan 2027 (dan bila kedai ditutup)",
    description:
      "Cuti umum rasmi New Zealand 2026 dan 2027, Anniversary Day serantau dan tiga setengah hari apabila hampir semua kedai ditutup.",
    related: ["tempoh-tinggal", "wang-dan-tip", "memandu-di-new-zealand"],
    blocks: [
      {
        p: `Tarikh di bawah ialah cuti umum yang diterbitkan oleh Employment New Zealand. Jika cuti umum jatuh pada hujung minggu, ia sering dipindahkan ke hari Isnin berikutnya (“Mondayisation”).`,
      },
      { h2: "2026" },
      {
        ul: [
          `Hari Tahun Baharu (New Year's Day) — Khamis, 1 Januari; hari selepas Tahun Baharu — Jumaat, 2 Januari`,
          `Waitangi Day — Jumaat, 6 Februari`,
          `Good Friday — 3 April; Easter Monday — 6 April`,
          `Anzac Day — Sabtu, 25 April (bagi kebanyakan pekerja, Isnin, 27 April)`,
          `King's Birthday (Hari Keputeraan Raja) — Isnin, 1 Jun`,
          `Matariki — Jumaat, 10 Julai`,
          `Labour Day — Isnin, 26 Oktober`,
          `Hari Krismas (Christmas Day) — Jumaat, 25 Disember; Boxing Day — Sabtu, 26 Disember (bagi kebanyakan pekerja, Isnin, 28 Disember)`,
        ],
      },
      { h2: "2027" },
      {
        ul: [
          `Hari Tahun Baharu — Jumaat, 1 Januari; hari selepas Tahun Baharu — Sabtu, 2 Januari (Isnin, 4 Januari)`,
          `Waitangi Day — Sabtu, 6 Februari (Isnin, 8 Februari)`,
          `Good Friday — 26 Mac; Easter Monday — 29 Mac`,
          `Anzac Day — Ahad, 25 April (Isnin, 26 April)`,
          `King's Birthday — Isnin, 7 Jun`,
          `Matariki — Jumaat, 25 Jun`,
          `Labour Day — Isnin, 25 Oktober`,
          `Hari Krismas — Sabtu, 25 Disember (Isnin, 27 Disember); Boxing Day — Ahad, 26 Disember (Selasa, 28 Disember)`,
        ],
      },
      {
        note: `Dalam jadual Employment New Zealand bagi 2027, Anzac Day dicatat sebagai “Saturday 25 April”. Namun 25 April 2027 ialah hari Ahad; cuti pada hari Isnin, 26 April, tidak terjejas.`,
      },
      { h2: "Anniversary Day serantau" },
      {
        p: `Setiap wilayah juga mempunyai hari ulang tahunnya sendiri (Anniversary Day), biasanya pada hari Isnin yang paling hampir dengan tarikh bersejarahnya. Contohnya:`,
      },
      {
        ul: [
          `Wellington — Isnin, 19 Januari 2026 / Isnin, 25 Januari 2027`,
          `Auckland — Isnin, 26 Januari 2026 / Isnin, 1 Februari 2027`,
          `Otago — Isnin, 23 Mac 2026 / Isnin, 22 Mac 2027`,
          `Canterbury — Jumaat, 13 November 2026 / Jumaat, 12 November 2027 (Christchurch Show Day)`,
        ],
      },
      {
        p: `Employment New Zealand menyatakan bahawa senarai serantau mungkin mengandungi kesilapan dan majlis tempatan (council) merupakan sumber yang paling boleh dipercayai.`,
      },
      { h2: "Bila hampir semua kedai ditutup" },
      {
        ul: [
          `Hari Krismas`,
          `Good Friday`,
          `Easter Sunday (bukan cuti umum, tetapi kedai mesti ditutup — sesetengah council membenarkan kedai dibuka di kawasan mereka)`,
          `Anzac Day sehingga pukul 1 tengah hari`,
        ],
      },
      {
        p: `Pada hari-hari ini, sesetengah kedai masih boleh dibuka, contohnya kedai yang menjual makanan dan minuman atau makanan sedia dimakan. Destinasi pelancongan tertentu seperti Queenstown dan Taupō mempunyai pengecualian.`,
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
        q: "Bilakah Matariki?",
        a: "Pada hari Jumaat, 10 Julai 2026, dan hari Jumaat, 25 Jun 2027.",
      },
      {
        q: "Adakah kedai di New Zealand dibuka pada hari Krismas?",
        a: "Hampir semua kedai mesti ditutup pada Hari Krismas, Good Friday, Easter Sunday dan pagi Anzac Day. Terdapat pengecualian, contohnya bagi makanan dan minuman serta di beberapa destinasi pelancongan.",
      },
    ],
  },

  /* ── Kecemasan ── */
  {
    slug: "kecemasan-dan-keselamatan",
    enSlug: "emergency-and-safety",
    nav: "Kecemasan dan keselamatan",
    title: `Nombor kecemasan di New Zealand: ${F.emergencyNumber}, ${F.policeNonEmergency} dan keselamatan di luar bandar`,
    description: `${F.emergencyNumber} untuk polis, bomba dan ambulans, ${F.policeNonEmergency} untuk polis bagi perkara bukan kecemasan. Apa yang perlu dilakukan semasa gempa bumi, tsunami dan sebelum mendaki.`,
    related: ["penjagaan-kesihatan", "telefon-dan-kad-sim", "memandu-di-new-zealand"],
    blocks: [
      { h2: "Nombor penting" },
      {
        ul: [
          `${F.emergencyNumber} — polis, bomba atau ambulans. Percuma, dan boleh didail dari telefon bimbit walaupun tanpa baki kredit. Panggilan 112 dari telefon bimbit juga disambungkan ke ${F.emergencyNumber}.`,
          `${F.policeNonEmergency} — polis bagi perkara bukan kecemasan, 24 jam sehari (atau laporkan dalam talian).`,
          `${F.roadIncidentMobile} — insiden jalan raya yang mendesak tetapi tidak mengancam nyawa, percuma dari telefon bimbit (bukan dari talian tetap).`,
          `Healthline ${F.healthline} — nasihat kesihatan percuma 24 jam sehari, dengan jurubahasa.`,
        ],
      },
      {
        p: `Jika anda tidak pasti sama ada sesuatu keadaan benar-benar kecemasan dan anda bimbang, Polis New Zealand menasihatkan: hubungi ${F.emergencyNumber} dan tanya pegawai di pusat panggilan.`,
      },
      { h2: "Gempa bumi: Drop, Cover, Hold" },
      {
        p: `Seluruh New Zealand terdedah kepada gempa bumi. Apabila gempa berlaku: turun dengan tangan dan lutut, lindungi kepala dan leher (di bawah meja yang kukuh jika ada beberapa langkah sahaja dari anda) dan berpaut sehingga gegaran berhenti. Jangan berlari keluar dan jangan berdiri di ambang pintu.`,
      },
      { h2: "Tsunami: Long or Strong, Get Gone" },
      {
        p: `Mana-mana kawasan pantai boleh terjejas. Jika anda berada berhampiran pantai dan gempa bumi berlarutan lebih daripada seminit atau menyukarkan anda untuk berdiri, segera pergi ke kawasan tinggi atau sejauh mungkin ke pedalaman — sebaik-baiknya berjalan kaki atau berbasikal. Jangan tunggu amaran rasmi, dan jangan sekali-kali pergi melihat tsunami.`,
      },
      { h2: "Emergency Mobile Alerts" },
      {
        p: `Pihak berkuasa boleh menghantar amaran ke telefon bimbit di kawasan yang terjejas. Mesej itu datang dengan bunyi isyarat yang kuat; hentikan apa yang anda sedang lakukan dan ikut arahan. Pendaftaran tidak diperlukan. Kebanyakan telefon yang dibeli selepas 2017 boleh menerima amaran ini.`,
      },
      { h2: "Sebelum mendaki" },
      {
        ul: [
          `Pilih laluan yang sesuai dengan tahap kecergasan dan pengalaman anda, dan semak cuaca — cuaca di pergunungan berubah dengan cepat.`,
          `Bawa pakaian panas dan makanan tambahan.`,
          `Tinggalkan rancangan anda kepada orang yang anda percayai, beserta masa untuk mereka meminta bantuan jika anda belum kembali.`,
          `Bawa alat untuk meminta bantuan. Liputan telefon bimbit tidak menyeluruh; suar lokasi peribadi (Personal Locator Beacon, PLB) berfungsi di tempat telefon tidak berfungsi. PLB boleh disewa, antaranya di beberapa pusat pelawat Department of Conservation.`,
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
        q: "Apakah nombor kecemasan di New Zealand?",
        a: `${F.emergencyNumber}. Ia untuk polis, bomba dan ambulans, percuma dan boleh didail dari telefon bimbit walaupun tanpa baki kredit. Panggilan 112 dari telefon bimbit disambungkan ke ${F.emergencyNumber}.`,
      },
      {
        q: "Apa yang perlu saya lakukan jika merasai gempa bumi kuat di pantai?",
        a: "Drop, Cover, Hold sehingga gegaran berhenti — kemudian segera pergi ke kawasan tinggi atau ke pedalaman. Gempa bumi yang lama atau kuat itu sendiri ialah amaran tsunami.",
      },
    ],
  },

  /* ── Kesihatan ── */
  {
    slug: "penjagaan-kesihatan",
    enSlug: "healthcare-for-visitors",
    nav: "Kesihatan dan ACC",
    title: "Penjagaan kesihatan di New Zealand untuk pelawat: ACC, kos dan insurans",
    description:
      "ACC boleh menanggung kecederaan akibat kemalangan bagi pelawat, tetapi bukan penyakit. Perjanjian timbal balik hanya dengan UK dan Australia.",
    related: ["kecemasan-dan-keselamatan", "telefon-dan-kad-sim", "tempoh-tinggal"],
    blocks: [
      {
        p: `Sistem kesihatan awam New Zealand tidak percuma bagi kebanyakan pelawat. Jumlah yang anda bayar bergantung pada dua soalan yang berasingan: sama ada anda cedera dalam kemalangan, dan sama ada anda layak menerima penjagaan yang dibiayai oleh kerajaan.`,
      },
      { h2: "Kemalangan: ACC" },
      {
        p: `New Zealand mempunyai skim pampasan kemalangan tanpa mengira salah, yang dikendalikan oleh Accident Compensation Corporation (ACC). Skim ini boleh menanggung rawatan kecederaan akibat kemalangan tanpa mengira status pemastautin — termasuk bagi pelawat. Doktor atau hospital anda yang menentukan sama ada tuntutan dibuat; anda mengisi borang tuntutan semasa rawatan, dan ACC mesti menerima tuntutan sebelum membuat bayaran.`,
      },
      {
        note: `ACC terpakai kepada kecederaan akibat kemalangan. Ia bukan insurans kesihatan: penyakit bukan kemalangan, dan walaupun bagi kecederaan, ACC tidak menanggung segala-galanya. Menurut kerajaan, anda mungkin perlu menanggung sebahagian kos sendiri.`,
      },
      { h2: "Penyakit: biasanya anda membayar sendiri" },
      {
        p: `Pelawat yang tidak layak menerima penjagaan yang dibiayai kerajaan masih boleh menggunakan perkhidmatan awam, tetapi biasanya perlu membayarnya. Klinik doktor am (GP) ialah perniagaan swasta yang menetapkan yuran sendiri dan biasanya mengenakan kadar lebih tinggi kepada pesakit yang tidak berdaftar (“casual rate”). Hanya mereka yang layak menerima penjagaan yang dibiayai kerajaan boleh mendaftar. Tanyakan harga sebelum temu janji.`,
      },
      { h2: "Perjanjian timbal balik hanya dengan UK dan Australia" },
      {
        ul: [
          `United Kingdom: warganegara British yang biasanya bermastautin di UK menerima rawatan segera bagi keadaan yang timbul atau menjadi lebih teruk selepas tiba, dengan syarat yang sama seperti rakyat New Zealand. Pemastautin tetap UK yang bukan warganegara tidak termasuk.`,
          `Australia: warga Australia yang melawat sementara menerima rawatan yang diperlukan dengan segera, termasuk hospital dan ubat bersubsidi — tetapi tidak termasuk lawatan GP bersubsidi dan pengangkutan ambulans percuma.`,
          `Tiada perjanjian dengan negara lain — termasuk Brunei dan Malaysia.`,
        ],
      },
      {
        p: `Health New Zealand menyatakan bahawa kedua-dua perjanjian itu tidak menanggung segala-galanya, dan bahawa perubahan tentang siapa yang layak menerima perkhidmatan kesihatan yang dibiayai kerajaan berkuat kuasa mulai 1 Disember 2026.`,
      },
      { h2: "Insurans perjalanan" },
      {
        p: `Kerajaan New Zealand amat mengesyorkan pelawat mendapatkan insurans perjalanan yang menyeluruh dengan perlindungan kesihatan penuh — terutamanya jika anda tidak layak menerima penjagaan yang dibiayai kerajaan. Oleh kerana tiada perjanjian dengan Brunei atau Malaysia, perkara ini terpakai secara langsung kepada pemegang pasport kedua-dua negara.`,
      },
      { h2: "Mendapatkan bantuan" },
      {
        ul: [
          `Kecemasan: ${F.emergencyNumber}`,
          `Healthline: ${F.healthline} — nasihat percuma 24 jam sehari, jurubahasa tersedia. Healthline juga boleh mencadangkan klinik GP selepas waktu pejabat atau farmasi.`,
          `Perkhidmatan ambulans adalah percuma di wilayah Wellington; di tempat lain, St John mengenakan caj bagi sesetengah perkhidmatan.`,
          `Di pekan yang lebih besar terdapat farmasi yang dibuka di luar waktu biasa.`,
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
        q: "Adakah ACC menanggung pelancong?",
        a: "ACC boleh menanggung rawatan kecederaan akibat kemalangan tanpa mengira status pemastautin, sebaik sahaja ACC menerima tuntutan. ACC tidak menanggung penyakit, dan anda mungkin perlu membayar sebahagian kos sendiri.",
      },
      {
        q: "Adakah rawatan percuma bagi pelawat dari Brunei atau Malaysia?",
        a: "Tidak. Perjanjian kesihatan timbal balik New Zealand hanya dengan UK dan Australia. Pelawat lain biasanya membayar sendiri — sebab itulah kerajaan mengesyorkan insurans perjalanan dengan perlindungan kesihatan penuh.",
      },
    ],
  },

  /* ── Memandu ── */
  {
    slug: "memandu-di-new-zealand",
    enSlug: "driving-in-new-zealand",
    nav: "Memandu di New Zealand",
    title: "Memandu di New Zealand dengan lesen asing: apa yang pelawat perlukan",
    description:
      "Pandu di sebelah kiri dan sentiasa bawa lesen, ditambah terjemahan yang diluluskan atau IDP jika lesen bukan dalam bahasa Inggeris. Had alkohol dan perubahan November 2026.",
    related: ["kecemasan-dan-keselamatan", "tempoh-tinggal", "merokok-dan-alkohol", "telefon-dan-kad-sim"],
    blocks: [
      {
        p: `Pelawat boleh memandu di New Zealand dengan lesen memandu asing mereka, selagi lesen itu terkini dan sah dan anda tidak dibatalkan kelayakan atau digantung lesen di New Zealand. NZeTA tiada kaitan dengan pemanduan — ia tidak menggantikan lesen dan tidak mengehadkannya.`,
      },
      { h2: "Berapa lama lesen asing boleh digunakan" },
      {
        ul: [
          `Sehingga 31 Oktober 2026: dengan lesen kereta asing, sehingga 18 bulan dari tarikh kemasukan terakhir; dengan lesen motosikal atau lori, 12 bulan.`,
          `Mulai 1 November 2026: bagi lesen kereta, tempoh ini dipendekkan kepada 12 bulan dari tarikh kemasukan terakhir.`,
          `Jika anda tiba antara 1 November 2024 dan 31 Oktober 2026, tempoh 18 bulan masih terpakai kepada anda.`,
        ],
      },
      {
        p: `Dengan pasport Brunei atau Malaysia, anda boleh tinggal sebagai pelawat sehingga ${F.stayMonths} bulan bagi setiap kemasukan (${F.stayUkMonths} bulan hanya untuk pasport UK). Jadi tempoh-tempoh ini hanya penting jika anda tinggal lebih lama dengan visa lain.`,
      },
      { h2: "Jika lesen anda bukan dalam bahasa Inggeris" },
      {
        p: `Anda juga mesti membawa terjemahan bahasa Inggeris yang tepat atau Permit Memandu Antarabangsa (IDP) — dan sentiasa membawa lesen asal. Terjemahan mesti datang daripada perkhidmatan terjemahan yang diiktiraf oleh NZ Transport Agency (NZTA), suruhanjaya tinggi, kedutaan atau konsulat, atau pihak berkuasa yang mengeluarkan lesen anda. IDP yang dikeluarkan di bawah konvensyen lalu lintas jalan raya Pertubuhan Bangsa-Bangsa Bersatu diterima sebagai terjemahan; bagi lesen kereta, ia boleh masih sah atau telah tamat tempoh tidak lebih daripada enam bulan.`,
      },
      {
        note: `Pihak berkuasa New Zealand tidak menyatakan secara khusus lesen negara mana yang dianggap “dalam bahasa Inggeris”. Peraturannya hanya: jika lesen bukan dalam bahasa Inggeris, bawa terjemahan yang diiktiraf atau IDP bersama lesen asal. Jika anda ingin menyewa kereta, NZTA mengesyorkan anda bertanya kepada syarikat sewa sebelum menandatangani perjanjian sama ada lesen anda sesuai untuk kenderaan yang dikehendaki. Had umur minimum dan syarat lain ditetapkan oleh setiap syarikat.`,
      },
      { h2: "Peraturan yang sering mengejutkan pelawat" },
      {
        ul: [
          `Pandu di sebelah kiri — dan kekal di sebelah kiri di setiap persimpangan dan semasa memasuki jalan.`,
          `Di papan tanda berhenti (stop), berhenti sepenuhnya, kemudian beri laluan kepada semua kenderaan. Di bulatan, pandu mengikut arah jam dan beri laluan kepada kenderaan dari sebelah kanan.`,
          `Di jambatan satu lorong, anak panah merah kecil pada papan tanda menunjukkan arah yang mesti memberi laluan.`,
          `Garisan kuning tidak terputus di sebelah anda pada garisan tengah bermaksud dilarang memotong.`,
          `Semua penumpang mesti memakai tali pinggang keledar; kanak-kanak di bawah umur 7 tahun memerlukan kerusi keselamatan kanak-kanak yang diluluskan.`,
          `Memegang telefon bimbit semasa memandu adalah dilarang — denda NZ$150 dan 20 mata demerit.`,
          `Had laju dinyatakan dalam km/j dan dipaparkan pada papan tanda. Kenderaan melebihi 3,500 kg atau yang menarik treler (termasuk karavan) tidak boleh melebihi 90 km/j, walaupun di jalan yang membenarkan 100.`,
        ],
      },
      { h2: "Alkohol, dadah dan memandu laju" },
      {
        ul: [
          `Pemandu berumur 20 tahun ke atas: had 250 mikrogram alkohol bagi setiap liter nafas (50 mg bagi setiap 100 ml darah).`,
          `Pemandu di bawah umur 20 tahun: hadnya sifar.`,
          `Polis boleh menjalankan ujian nafas alkohol dan ujian dadah air liur pada bila-bila masa.`,
          `Denda memandu laju adalah antara NZ$30 (kurang daripada 10 km/j melebihi had) hingga NZ$630 (sehingga 50 km/j melebihi had); jika melebihi had lebih daripada 40 km/j, anda juga boleh digantung lesen selama 28 hari.`,
        ],
      },
      {
        p: `Jika polis mahu anda berhenti, mereka akan mengekori anda dengan lampu merah dan biru serta siren. Berhenti di tepi jalan dengan selamat secepat mungkin dan tunggu di dalam kereta. Insiden jalan raya yang mendesak tetapi tidak mengancam nyawa boleh dilaporkan dari telefon bimbit di ${F.roadIncidentMobile}.`,
      },
      {
        note: `NZTA menerbitkan buku panduan “Driving in New Zealand” untuk pelawat dalam banyak bahasa, serta New Zealand Road Code yang lengkap dalam talian.`,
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
        q: "Bolehkah saya memandu di New Zealand dengan lesen memandu Brunei atau Malaysia?",
        a: "Ya, jika lesen itu terkini dan sah. Jika ia bukan dalam bahasa Inggeris, bawa terjemahan bahasa Inggeris yang diiktiraf atau Permit Memandu Antarabangsa bersama lesen asal.",
      },
      {
        q: "Apakah had alkohol bagi pemandu di New Zealand?",
        a: "250 mikrogram bagi setiap liter nafas (50 mg bagi setiap 100 ml darah) bagi pemandu berumur 20 tahun ke atas, dan sifar bagi pemandu di bawah 20 tahun.",
      },
      {
        q: "Di sebelah manakah kenderaan dipandu?",
        a: "Sebelah kiri. Kekal di sebelah kiri di setiap persimpangan dan semasa memasuki jalan.",
      },
    ],
  },

  /* ── Merokok dan alkohol ── */
  {
    slug: "merokok-dan-alkohol",
    enSlug: "smoking-and-alcohol",
    nav: "Merokok, vape dan alkohol",
    title: "Merokok, vape dan alkohol di New Zealand: peraturannya",
    description:
      "Alkohol, tembakau dan vape untuk 18 tahun ke atas; bagi pelawat, pasport ialah bukti umur. Larangan merokok di dalam bar dan zon larangan alkohol tempatan.",
    related: ["memandu-di-new-zealand", "cuti-umum", "pengisytiharan-ketibaan"],
    blocks: [
      { h2: "Membeli alkohol: 18 tahun ke atas, dengan pasport" },
      {
        p: `Umur minimum sah untuk membeli ialah 18 tahun. Sesiapa yang kelihatan berumur 25 tahun atau lebih muda mungkin diminta menunjukkan bukti umur. Hanya pasport, lesen memandu New Zealand atau Kiwi Access Card diterima. Lesen memandu asing tiada dalam senarai — jadi bawalah pasport jika anda bercadang untuk minum.`,
      },
      {
        ul: [
          `Bar, pub dan kelab mesti ditutup selewat-lewatnya pukul 4 pagi; pasar raya dan kedai arak menjual alkohol antara pukul 7 pagi dan 11 malam (council boleh menetapkan waktu lain).`,
          `Orang yang mabuk tidak boleh dilayan dan tidak boleh dibenarkan masuk ke premis berlesen.`,
          `Menggunakan bukti umur palsu boleh dikenakan denda NZ$250.`,
          `Alkohol hanya boleh diberikan kepada orang di bawah 18 tahun oleh ibu bapa atau penjaga, atau dengan kebenaran nyata mereka.`,
        ],
      },
      { h2: "Zon larangan alkohol" },
      {
        p: `Kebanyakan bandar mempunyai larangan alkohol di tempat awam tertentu, seperti pusat bandar atau sekitar stadium. Sesiapa yang minum atau membawa bekas yang telah dibuka di situ boleh dikenakan denda NZ$250 atau ditangkap — dan zon larangan boleh merangkumi tempat letak kereta, bukan hanya jalan dan taman. Minum di dalam pengangkutan awam, termasuk teksi, juga boleh dikenakan denda.`,
      },
      {
        p: `Setiap council menetapkan zon dan waktunya sendiri. Contohnya di Hamilton, minum di tempat awam dilarang 24 jam sehari di pusat bandar, dan di semua tempat awam lain dari pukul 10 malam hingga 6 pagi. Semak laman web council bandar yang anda lawati.`,
      },
      { h2: "Merokok dan vape" },
      {
        ul: [
          `Merokok dan vape dilarang pada setiap masa di dalam bangunan tempat kerja, premis berlesen dan sesetengah kawasan awam tertutup — bar, restoran, kafe, kasino dan kelab bebas asap rokok di dalam premis sejak 2004.`,
          `Kedua-duanya dilarang di seluruh kawasan sekolah dan pusat asuhan kanak-kanak, di dalam dan di luar bangunan.`,
          `Merokok dan vape di dalam kereta yang membawa kanak-kanak adalah dilarang.`,
          `Banyak council mempunyai taman, taman permainan atau acara bebas asap rokok.`,
          `Anda mesti berumur 18 tahun untuk membeli tembakau dan produk vape.`,
        ],
      },
      {
        p: `Vape pakai buang tidak lagi boleh dijual sejak 17 Jun 2025. Undang-undang “generasi bebas asap rokok”, yang akan melarang penjualan tembakau kepada semua orang yang lahir selepas tahun tertentu, tidak pernah berkuat kuasa; ia dimansuhkan pada 2024, jadi umur minimum kekal 18 tahun.`,
      },
      { h2: "Barangan yang anda bawa sendiri" },
      {
        p: `Pengembara berumur ${F.customsAlcoholAgeMin} tahun ke atas boleh membawa masuk tanpa duti sehingga ${F.customsWineBeerLitres} liter wain atau bir, ${F.customsSpiritsBottles} botol spirit atau likur (setiap satu sehingga 1.125 liter) dan ${F.customsCigarettes} batang rokok atau 50 g produk tembakau. Apa-apa yang melebihi had ini mesti diisytiharkan.`,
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
        q: "Berapakah umur minimum untuk membeli alkohol di New Zealand?",
        a: "Umur minimum sah untuk membeli ialah 18 tahun. Alkohol hanya boleh diberikan kepada orang di bawah 18 tahun oleh ibu bapa atau penjaga, atau oleh orang lain dengan kebenaran mereka.",
      },
      {
        q: "Bolehkah saya menggunakan lesen memandu asing sebagai bukti umur di bar?",
        a: "Tidak. Hanya pasport, lesen memandu New Zealand atau Kiwi Access Card diterima sebagai bukti umur.",
      },
      {
        q: "Bolehkah saya merokok di teres luar restoran?",
        a: "Undang-undang melarang merokok dan vape di dalam premis. Di luar, ia dibenarkan oleh undang-undang, tetapi premis boleh melarangnya juga, dan sesetengah council mempunyai kawasan luar bebas asap rokok.",
      },
    ],
  },

  /* ── 2026-11-15 (major-airports / public-transport, tarikh semakan 15 November 2026).
        Seperti versi Inggeris: kemudahan Lapangan Terbang Auckland, SkyBus, tambang AirportLink
        dan tambang Christchurch/Queenstown tidak dinyatakan (belum disahkan). ── */
  {
    slug: "lapangan-terbang-new-zealand",
    enSlug: "major-airports",
    added: "2026-11-15",
    checked: CHECKED_NOV,
    nav: "Lapangan terbang antarabangsa",
    title: "Lapangan terbang antarabangsa New Zealand: Auckland, Wellington, Christchurch dan Queenstown",
    description:
      "Empat lapangan terbang dengan eGate kastam, apa yang berlaku semasa tiba (pasport Brunei melalui kaunter berpegawai) dan cara ke bandar dengan pengangkutan awam.",
    related: ["pengangkutan-awam", "egate-new-zealand", "pengisytiharan-ketibaan", "biosekuriti"],
    blocks: [
      {
        p: `New Zealand Customs mengendalikan eGate di empat lapangan terbang — Auckland, Wellington, Christchurch dan Queenstown — untuk pengembara yang tiba dan berlepas. Daripada empat lapangan terbang ini, hanya Auckland mengendalikan penumpang transit.`,
      },
      { h2: "Semasa tiba" },
      {
        ul: [
          `Lengkapkan New Zealand Traveller Declaration (NZTD) sebelum anda sampai ke pemeriksaan pasport. Menurut kastam, ia disemak secara automatik apabila anda mengimbas pasport di eGate atau apabila pegawai sempadan memeriksa pasport anda; anda tidak perlu mencetak apa-apa. Pasport Brunei tiada dalam senarai eGate, jadi pemeriksaan anda dibuat di kaunter berpegawai; pemegang e-pasport Malaysia boleh menggunakan eGate.`,
          `Kastam menyatakan bahawa pemeriksaan kastam, tuntutan bagasi dan pemeriksaan biosekuriti mungkin mengambil masa lebih lama daripada biasa dan barisan menunggu adalah perkara biasa.`,
          `Semua ketibaan antarabangsa melalui penilaian risiko biosekuriti.`,
        ],
      },
      { h2: "eGate diganti sehingga September 2027" },
      {
        p: `Kastam sedang mengganti eGate di seluruh negara sehingga September 2027 dan menyatakan bahawa ini boleh menyebabkan masa menunggu lebih lama daripada biasa. Menurut kastam, sesiapa yang meninggalkan New Zealand dalam tempoh ini hendaklah memperuntukkan masa tambahan untuk berlepas dan pemeriksaan kastam.`,
      },
      { h2: "Auckland" },
      {
        p: `Lapangan Terbang Antarabangsa Auckland ialah satu-satunya lapangan terbang yang boleh digunakan untuk transit melalui New Zealand, dan penumpang transit mesti kekal di kawasan transit. Pengangkutan awam antara lapangan terbang dan bandar dikendalikan oleh Auckland Transport: bas AirportLink berwarna oren berlepas dari Hentian A di terminal antarabangsa dan Hentian B di terminal domestik. Laluan dan cara pembayaran diterangkan di halaman pengangkutan awam kami.`,
      },
      { h2: "Wellington" },
      {
        ul: [
          `Airport Express beroperasi tujuh hari seminggu antara Lapangan Terbang Wellington dan stesen kereta api utama (Wellington Railway Station).`,
          `Perjalanan mengambil masa kira-kira 25–35 minit bergantung pada trafik.`,
          `Keluar dari terminal di tingkat bawah melalui Pintu E dan ikut papan tanda ke Airport Express.`,
          `Menurut Wellington Airport, anda boleh membeli kad Snapper dengan harga NZ$10 atau menambah nilainya di kiosk Snapper di tingkat bawah berhampiran Pintu E (dekat International Arrivals).`,
        ],
      },
      { h2: "Christchurch" },
      {
        ul: [
          `Bas berlepas dari hujung utara International Arrivals bersebelahan Novotel (keluar melalui Pintu 9).`,
          `Laluan 3 bergerak dari lapangan terbang melalui Avonhead dan pusat bandar ke Sumner. Christchurch Airport menyifatkannya sebagai perkhidmatan tetap setiap 10 minit pada hari bekerja dan setiap 15 minit pada hujung minggu.`,
          `Laluan 29 bergerak dari lapangan terbang melalui Fendalton ke bandar, setiap 30 minit tujuh hari seminggu.`,
        ],
      },
      { h2: "Queenstown" },
      {
        ul: [
          `Bagi ketibaan antarabangsa, anda melalui pemeriksaan pasport terlebih dahulu, kemudian mengambil bagasi.`,
          `Hentian bas awam terletak di hadapan terminal dan ditandakan dengan jelas; bas berhenti kira-kira setiap 15 minit berhampiran kawasan ketibaan dan perlepasan.`,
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
    slug: "pengangkutan-awam",
    enSlug: "public-transport",
    added: "2026-11-15",
    checked: CHECKED_NOV,
    nav: "Pengangkutan awam",
    title: "Pengangkutan awam di New Zealand: Auckland, Wellington, Christchurch dan Queenstown",
    description:
      "Cara pelawat membayar bas dan kereta api di setiap bandar, perkhidmatan ke lapangan terbang, had tambang dan feri Interislander — menurut pengendali pengangkutan.",
    related: ["lapangan-terbang-new-zealand", "memandu-di-new-zealand", "wang-dan-tip", "telefon-dan-kad-sim"],
    blocks: [
      {
        p: `Setiap wilayah mengendalikan pengangkutan awamnya sendiri dengan kad tersendiri. Di beberapa bandar, anda boleh membayar tanpa sentuh dengan kad bank, tetapi peraturannya berbeza dari satu tempat ke satu tempat. Di bawah ialah maklumat yang diberikan oleh setiap pengendali.`,
      },
      { h2: "Auckland: dari lapangan terbang ke bandar" },
      {
        ul: [
          `Bas AirportLink berwarna oren menghubungkan Lapangan Terbang Auckland dengan Puhinui Station dan Manukau Bus Station.`,
          `Dari Puhinui Station, bas ini bertolak setiap 10 minit dari pukul 4.30 pagi hingga 12.40 tengah malam, tujuh hari seminggu.`,
          `Dari Puhinui Station ke terminal antarabangsa mengambil masa 18 hingga 20 minit, ke terminal domestik 13 hingga 17 minit.`,
          `Di Puhinui, kereta api East West Line dan South City Line bergerak ke Karanga-a-Hape, Te Waihorotiu dan Waitematā.`,
          `Sebagai alternatif, Laluan 38 bergerak antara lapangan terbang dan Onehunga melalui Māngere Town Centre; dari Onehunga ke lapangan terbang mengambil masa 30 hingga 35 minit.`,
          `Jika kereta api tidak beroperasi kerana kerja-kerja pembinaan, naiki bas pengganti ke Puhinui.`,
        ],
      },
      { h2: "Auckland: pembayaran" },
      {
        p: `Auckland Transport menerima kad AT HOP, kad debit atau kredit tanpa sentuh (Visa, Mastercard, American Express, UnionPay) atau telefon pintar dan jam tangan pintar.`,
      },
      {
        ul: [
          `Kad AT HOP berharga NZ$5 jika dibeli di kaunter (dengan tambah nilai sekurang-kurangnya NZ$1 semasa membeli) atau NZ$25 di mesin termasuk baki NZ$20. Ia dijual di terminal domestik dan antarabangsa Lapangan Terbang Auckland.`,
          `Pembayaran tanpa sentuh dikenakan tambang HOP dewasa.`,
          `Setiap orang mesti tap masuk dan tap keluar dengan kad tanpa sentuh atau peranti sendiri; anda tidak boleh membayar untuk orang lain secara tanpa sentuh.`,
          `Dengan kad AT HOP, anda membayar tidak lebih daripada NZ$50 dalam tempoh 7 hari. Bagi pembayaran tanpa sentuh, had 7 hari ini tidak terpakai; sebaliknya terdapat had harian NZ$20.`,
          `Semasa bertukar kenderaan, anda mesti tap masuk semula dalam tempoh 30 minit selepas tap keluar dan menamatkan perjalanan dalam tempoh 4 jam.`,
          `Fullers360 ke Waiheke dan feri pelancongan tidak termasuk dalam pembayaran tanpa sentuh.`,
          `Tiket kertas hanya tersedia untuk kereta api dan feri, bukan untuk bas.`,
          `Jika perjalanan tanpa sentuh anda dalam sehari melebihi NZ$35, ia mungkin muncul sebagai 2 transaksi dalam penyata akaun anda.`,
        ],
      },
      { h2: "Wellington: Airport Express" },
      {
        ul: [
          `Airport Express (AX) Metlink beroperasi tujuh hari seminggu setiap 10–20 minit, kecuali perjalanan awal pagi dan lewat malam.`,
          `Dari stesen kereta api Wellington ke lapangan terbang mengambil masa kira-kira 25–35 minit.`,
          `Pembayaran dibuat di dalam bas dengan Snapper, tunai atau tanpa sentuh.`,
          `Dewasa: NZ$12.00 tunai atau tanpa sentuh, NZ$9.23 dengan kad Snapper. Kanak-kanak: NZ$6.00 tunai atau tanpa sentuh, NZ$4.62 dengan kad Snapper.`,
          `Airport Express mempunyai sistem tanpa sentuh tersendiri: tap kad anda sekali pada terminal di hadapan bas semasa menaiki bas; anda tidak perlu tap keluar.`,
          `Diskaun luar waktu puncak dan pertukaran kenderaan percuma tidak terpakai bagi Airport Express.`,
          `Sehingga 5 orang boleh tap masuk dengan satu kad Snapper.`,
        ],
      },
      {
        p: `Metlink menyatakan bahawa kad setara SuperGold dari luar negara tidak melayakkan perjalanan percuma di luar waktu puncak.`,
      },
      { h2: "Christchurch: Motu Move" },
      {
        ul: [
          `Bas dan feri Metro di Christchurch, Selwyn dan Waimakariri menggunakan Motu Move untuk pembayaran dan tiket.`,
          `Anda boleh membayar tanpa sentuh dengan kad kredit atau debit, termasuk Apple Pay dan Google Pay — tetapi hanya untuk satu orang bagi setiap kad atau peranti.`,
          `Jika anda tidak berada di Christchurch, anda boleh memesan kad Motu Move dalam talian dengan harga NZ$10 sekeping, dengan tambah nilai minimum NZ$5.`,
          `Semua cara pembayaran Motu Move menyokong had tambang dan sehingga dua pertukaran kenderaan percuma dalam tempoh 2 jam.`,
        ],
      },
      {
        note: `Menurut Christchurch Airport, Metrocard dan wang tunai masih diterima dalam bas Metro, tetapi akan dihentikan pada 23 November 2026. Mulai tarikh itu, anda tidak lagi boleh membayar perjalanan Metro dengan Metrocard atau tunai.`,
      },
      { h2: "Queenstown: Orbus dan Bee Card" },
      {
        ul: [
          `Rangkaian Orbus dikendalikan oleh Otago Regional Council.`,
          `Bee Card yang didaftarkan menawarkan tambang paling murah; wang tunai juga diterima di dalam bas.`,
          `Kad yang tidak didaftarkan dikenakan tambang dewasa.`,
          `Anda boleh mendapatkan Bee Card dalam talian, di kedai PaperPlus di terminal lapangan terbang atau di pejabat Otago Regional Council di Frankton semasa waktu pejabat.`,
          `Jika anda bertukar bas dalam tempoh 45 minit dengan Bee Card yang sama, satu pertukaran adalah percuma.`,
        ],
      },
      { h2: "Antara pulau dan dengan kereta api" },
      {
        p: `Great Journeys New Zealand milik KiwiRail mengendalikan feri Interislander merentasi Selat Cook antara Wellington dan Picton — pelayaran sejauh 93 kilometer yang mengambil masa tiga setengah jam — serta tiga laluan kereta api: Northern Explorer (Auckland–Wellington), TranzAlpine (Christchurch–Greymouth) dan Coastal Pacific (Christchurch–Picton).`,
      },
      {
        note: `Tambang, jadual dan perubahan diterbitkan oleh setiap pengendali sendiri. Semak laman pengendali berkenaan untuk tarikh perjalanan anda.`,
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

export const MS_PRACTICAL: LangPage[] = RAW.map((p) => ({ ...p, checked: p.checked ?? CHECKED }));
