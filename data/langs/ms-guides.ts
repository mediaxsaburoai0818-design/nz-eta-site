import { FACTS as F } from "./_schema";
import type { LangPage } from "./_schema";

/*
 * Versi Bahasa Melayu bagi halaman panduan (2026-12-19), berdasarkan model de-guides.ts.
 * Pembaca: pemegang pasport Brunei (utama) dan pasport Malaysia — kedua-duanya tersenarai tanpa syarat
 * dalam senarai negara yang dikecualikan visa (NZeTA, tanpa visa). Sumber: nzeta-eligibility.md.
 * eGate: Malaysia termasuk dalam senarai eGate (sejak 13 Oktober 2025); Brunei TIDAK → kaunter kawalan pasport berpegawai.
 * Brunei dan Malaysia bukan anggota EU → perkara eGate EU 2024 tidak terpakai kepada mereka.
 * ⚠️ Angka diambil daripada F (data/facts.ts). Jangan taip sendiri dalam teks.
 * ⚠️ Tempoh tinggal: 3 bulan bagi setiap kemasukan (6 bulan hanya untuk pasport British).
 */

/* Tarikh semakan halaman pages-guides.ts (= "15 November 2026") */
const CHECKED = "15 November 2026";
/* = F.decisionTypical ("72 hours"). ⚠️ Kemas kini jika F berubah */
const DECISION = "72 jam";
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

export const msGuides: LangPage[] = [
  /* ── required-documents ── */
  {
    slug: "dokumen-diperlukan",
    enSlug: "required-documents",
    added: ADDED,
    nav: "Dokumen diperlukan",
    title: "Perkara yang anda perlukan untuk memohon NZeTA",
    description:
      "Pasport yang sah, foto wajah, alamat e-mel dan kad pembayaran. Syarat foto dan soalan lain yang ditanya dalam permohonan.",
    related: ["cara-memohon", "tempoh-sah-pasport", "kanak-kanak-dan-bayi", "tempoh-pemprosesan"],
    blocks: [
      { p: `Permohonan NZeTA adalah ringkas. Bagi kebanyakan pelawat, memadai untuk menyediakan empat perkara berikut terlebih dahulu.` },
      {
        p: `Brunei dan Malaysia kedua-duanya tersenarai tanpa sebarang syarat dalam senarai rasmi negara dan wilayah yang dikecualikan visa. Oleh itu, pemegang pasport Brunei atau Malaysia memohon NZeTA, bukan visa.`,
      },
      { source: INZ_WAIVER_LIST },
      { h2: "Empat perkara utama" },
      {
        ul: [
          `Pasport yang sah untuk perjalanan anda — kebenaran tersebut dikaitkan dengan pasport ini.`,
          `Foto wajah anda, yang diambil semasa membuat permohonan.`,
          `Alamat e-mel yang boleh anda akses walaupun semasa dalam perjalanan.`,
          `Kad kredit atau kad debit untuk pembayaran.`,
        ],
      },
      { h2: "Mengenai foto" },
      {
        p: `Aplikasi mengambil foto secara terus. Pandang tepat ke arah kamera, pastikan pencahayaan sekata, tanggalkan topi dan cermin mata hitam, dan gunakan latar belakang yang ringkas. Elakkan terutamanya bayang-bayang pada wajah.`,
      },
      { h2: "Soalan yang perlu anda jawab" },
      {
        ul: [
          `Rekod jenayah, walaupun hukuman itu sudah lama berlalu.`,
          `Sama ada anda pernah diusir atau dilarang masuk ke mana-mana negara.`,
          `Tujuan perjalanan anda dan — bagi penumpang kapal persiaran — nama kapal.`,
        ],
      },
      {
        note: `Jawab dengan jujur. Maklumat yang perlu disemak akan melambatkan keputusan, tetapi maklumat palsu boleh menyebabkan permohonan ditolak dan menjejaskan permohonan anda pada masa hadapan.`,
      },
    ],
  },

  /* ── status-check ── */
  {
    slug: "semak-status",
    enSlug: "status-check",
    added: ADDED,
    nav: "Semak status",
    title: "Cara menyemak status NZeTA anda",
    description:
      "Ke mana pengesahan dihantar, cara menyemak NZeTA sedia ada dan perkara yang perlu dilakukan jika e-mel tidak diterima.",
    related: ["tempoh-pemprosesan", "laman-rasmi", "tempoh-sah", "nzeta-ditolak"],
    blocks: [
      {
        p: `Keputusan dihantar melalui e-mel ke alamat yang anda berikan dalam permohonan. Anda tidak perlu mencetak apa-apa — kebenaran tersebut dikaitkan secara elektronik dengan pasport anda.`,
      },
      { h2: "Jika e-mel tidak diterima" },
      {
        ul: [
          `Semak folder spam atau folder promosi terlebih dahulu.`,
          `Pastikan alamat e-mel yang dimasukkan dalam permohonan tidak mengandungi kesilapan ejaan.`,
          `Immigration New Zealand menyediakan halaman khas untuk menyemak status: nzeta.immigration.govt.nz/check-status.`,
          `Tunggu sehingga tempoh pemprosesan penuh berlalu sebelum menganggap ada masalah.`,
        ],
      },
      { h2: "Menyemak NZeTA yang lebih lama" },
      {
        p: `Jika anda memohon lebih daripada ${F.validYears} tahun yang lalu, NZeTA anda sudah tamat tempoh. Jika anda tidak pasti sama ada NZeTA anda masih sah, cara paling selamat ialah menyemaknya melalui saluran rasmi Immigration New Zealand — bukan melalui laman pihak ketiga yang meminta nombor pasport anda.`,
      },
      {
        note: `Berhati-hati di mana anda memasukkan butiran pasport. Saluran yang sah hanyalah immigration.govt.nz dan aplikasi rasmi.`,
      },
    ],
  },

  /* ── six-months-in-12-months ── */
  {
    slug: "enam-bulan-dalam-dua-belas",
    enSlug: "six-months-in-12-months",
    added: ADDED,
    nav: `${F.stayMaxInTwelveMonths} bulan dalam 12 bulan`,
    title: `Peraturan yang sebenarnya mengehadkan tempoh tinggal anda: ${F.stayMaxInTwelveMonths} bulan dalam 12 bulan`,
    description: `${F.stayMonths} bulan bagi setiap kemasukan bukan satu-satunya had: secara keseluruhan, anda hanya boleh berada di New Zealand paling lama ${F.stayMaxInTwelveMonths} bulan dalam tempoh 12 bulan, tidak kira berapa kali anda berkunjung.`,
    related: ["tempoh-tinggal", "keluar-dan-kembali", "melanjutkan-tempoh-tinggal", "nzeta-atau-visa"],
    blocks: [
      {
        p: `Banyak panduan berhenti setakat “${F.stayMonths} bulan bagi setiap kemasukan”. Kenyataan itu betul, tetapi bukan had yang sebenarnya menyukarkan pelawat. Immigration New Zealand turut mengehadkan jumlah keseluruhan: anda hanya boleh melawat New Zealand paling lama ${F.stayMaxInTwelveMonths} bulan dalam tempoh ${2 * F.stayMaxInTwelveMonths} bulan.`,
      },
      { h2: "Mengapa terdapat dua angka" },
      {
        p: `Had bagi setiap kemasukan menentukan berapa lama satu lawatan boleh berlangsung: bagi pemegang pasport Brunei atau Malaysia, ${F.stayMonths} bulan (tempoh ${F.stayUkMonths} bulan hanya terpakai kepada pasport British). Peraturan “${F.stayMaxInTwelveMonths} bulan dalam ${2 * F.stayMaxInTwelveMonths}” pula menentukan berapa banyak masa dalam setahun yang boleh anda habiskan di negara itu secara keseluruhan. Kedua-dua had ini mesti dipatuhi.`,
      },
      { h2: "Maksudnya secara praktikal" },
      {
        ul: [
          `Dua lawatan berasingan selama ${F.stayMonths} bulan setiap satu dalam setahun sudah mencapai had ${F.stayMaxInTwelveMonths} bulan.`,
          `Tempoh ini dikira secara bergerak, bukan mengikut tahun kalendar — ia dikira ke belakang dari tarikh anda ingin masuk.`,
        ],
      },
      { h2: `Jika anda sudah menggunakan ${F.stayMaxInTwelveMonths} bulan anda` },
      {
        p: `Immigration New Zealand jelas mengenai perkara ini: sesiapa yang telah berada di New Zealand selama ${F.stayMaxInTwelveMonths} bulan dalam tempoh 12 bulan mesti memohon Visa Pelawat (Visitor Visa) sebelum perjalanan. Masuk dengan NZeTA bukan lagi satu pilihan, dan keputusan dibuat sebelum anda menaiki pesawat.`,
      },
      { source: INZ_WAIVER },
      {
        note: `NZeTA yang telah diluluskan tidak membatalkan peraturan ini. NZeTA membenarkan anda melakukan perjalanan ke New Zealand; ia tidak mengesahkan bahawa anda belum menggunakan kuota ${F.stayMaxInTwelveMonths} bulan anda.`,
      },
    ],
  },

  /* ── leaving-and-returning ── */
  {
    slug: "keluar-dan-kembali",
    enSlug: "leaving-and-returning",
    added: ADDED,
    nav: "Keluar dan kembali",
    title: `Adakah tempoh ${F.stayMonths} bulan anda bermula semula jika anda keluar sebentar?`,
    description: `Perjalanan singkat ke Australia dan kembali tidak memberi anda ${F.stayMonths} bulan yang baharu. Apa yang bermula semula, apa yang tidak, dan mengapa kemasukan berulang menimbulkan pertanyaan.`,
    related: ["enam-bulan-dalam-dua-belas", "tempoh-tinggal", "melanjutkan-tempoh-tinggal", "tempoh-sah-pasport"],
    blocks: [
      {
        p: `Perkara ini sering disalah faham dalam kemasukan tanpa visa ke New Zealand. Jawapan ringkasnya: tidak. Perjalanan singkat ke Australia atau ke sebuah pulau Pasifik, kemudian kembali semula, tidak memberi anda ${F.stayMonths} bulan yang baharu.`,
      },
      { h2: "Apa yang bermula semula dan apa yang tidak" },
      {
        ul: [
          `Had bagi setiap kemasukan memang bermula semula — setiap kemasukan baharu ialah lawatan baharu sehingga ${F.stayMonths} bulan.`,
          `Had keseluruhan tidak — ia kekal paling lama ${F.stayMaxInTwelveMonths} bulan dalam tempoh ${2 * F.stayMaxInTwelveMonths} bulan.`,
          `NZeTA anda tidak terjejas dalam apa jua keadaan: ia sah selama ${F.validYears} tahun dan untuk beberapa kali kemasukan.`,
        ],
      },
      {
        p: `Jadi, keluar dari negara itu tidak mewujudkan masa baharu. Ia hanya membahagikan masa yang sedia ada kepada beberapa lawatan. Jika anda telah menggunakan 4 daripada ${F.stayMaxInTwelveMonths} bulan anda, selepas keluar dan masuk semula anda masih mempunyai baki 2 bulan.`,
      },
      { h2: "Corak perjalanan sama penting dengan pengiraannya" },
      {
        p: `Pegawai sempadan menilai corak perjalanan anda secara keseluruhan, bukan setiap kemasukan secara berasingan. Seseorang yang keluar selama tiga hari setiap tiga bulan dan menghabiskan baki tahun di New Zealand sebenarnya menetap di sana — tidak kira apa yang ditunjukkan oleh cop pasport. Bersedialah untuk menjawab soalan tentang hubungan anda dengan negara asal, pekerjaan anda dan cara anda membiayai lawatan yang panjang.`,
      },
      { h2: "Perkara yang patut dibawa semasa masuk semula" },
      {
        ul: [
          `Tiket penerbangan seterusnya atau tiket pulang.`,
          `Bukti dana yang mencukupi — ${F.fundsPerMonth} sebulan, atau ${F.fundsPerMonthPrepaid} sebulan jika penginapan sudah dibayar.`,
          `Sesuatu yang menunjukkan anda akan pulang: pekerjaan, perjanjian sewa, pendaftaran pengajian atau tanggungjawab keluarga.`,
        ],
      },
      { source: INZ_WAIVER },
      {
        note: `Jika rancangan anda benar-benar memerlukan lebih daripada ${F.stayMaxInTwelveMonths} bulan setahun, mohon Visa Pelawat sebelum perjalanan dan jangan bergantung pada kemasukan berulang.`,
      },
    ],
  },

  /* ── extending-your-stay ── */
  {
    slug: "melanjutkan-tempoh-tinggal",
    enSlug: "extending-your-stay",
    added: ADDED,
    nav: "Melanjutkan tempoh tinggal",
    title: "Bolehkah tempoh tinggal tanpa visa di New Zealand dilanjutkan?",
    description:
      "NZeTA itu sendiri tidak boleh dilanjutkan. Yang boleh dilakukan ialah memohon Visa Pelawat dari dalam New Zealand — dan masa permohonan amat penting.",
    related: ["enam-bulan-dalam-dua-belas", "tempoh-tinggal", "nzeta-atau-visa", "rawatan-perubatan"],
    blocks: [
      {
        p: `NZeTA bukan visa dan tidak mempunyai proses lanjutan. Kebenaran anda yang sah selama ${F.validYears} tahun ialah kebenaran untuk menaiki pesawat — bukan kebenaran untuk tinggal lebih lama. Sesiapa yang ingin tinggal melebihi tempoh tanpa visa memerlukan status yang berbeza: Visa Pelawat (Visitor Visa).`,
      },
      { h2: "Mohon sebelum tempoh tinggal anda tamat" },
      {
        p: `Permohonan yang dibuat semasa anda masih berada di New Zealand secara sah dilayan dengan cara yang sangat berbeza daripada permohonan yang dibuat selepas tempoh yang dibenarkan tamat. Sebaik sahaja anda melebihi tempoh tersebut, anda berada di negara itu secara tidak sah. Ini menjejaskan permohonan masa hadapan di New Zealand dan boleh membawa akibat di negara lain juga. Jangan biarkan tarikh itu berlalu semasa anda masih menimbang.`,
      },
      { h2: `Had ${F.stayMaxInTwelveMonths} bulan masih terpakai` },
      {
        p: `Visa Pelawat juga tertakluk kepada had keseluruhan bagi pelawat. Menurut garis panduan Immigration New Zealand, pelawat boleh berada di New Zealand paling lama ${F.stayMaxInTwelveMonths} bulan dalam tempoh ${2 * F.stayMaxInTwelveMonths} bulan; tempoh yang lebih panjang memerlukan justifikasi khusus.`,
      },
      { h2: "Perkara yang diperlukan oleh Visa Pelawat tetapi tidak oleh NZeTA" },
      {
        ul: [
          `Bukti dana yang mencukupi untuk keseluruhan tempoh lanjutan.`,
          `Sebab untuk tinggal lebih lama yang selaras dengan tujuan lawatan.`,
          `Bukti bahawa anda akan meninggalkan negara itu — hubungan dengan negara asal anda.`,
          `Dalam sesetengah kes, dokumen perubatan atau bukti berkelakuan baik.`,
        ],
      },
      { h2: "Perkara yang tidak diberikan oleh lanjutan" },
      {
        ul: [
          `Hak untuk bekerja dengan majikan di New Zealand.`,
          `Pengajian tanpa had — sebagai pelawat, pengajian dihadkan kepada ${F.studyMonthsInTwelveMonths} bulan dalam tempoh ${2 * F.stayMaxInTwelveMonths} bulan.`,
          `Hak bermastautin (Residence) atau laluan ke arahnya.`,
        ],
      },
      { source: INZ_WAIVER },
      {
        note: `Permohonan hanya dibuat kepada Immigration New Zealand. Tiada pihak ketiga yang boleh melanjutkan tempoh tinggal bagi pihak anda, dan tiada perkhidmatan berbayar yang boleh mempercepatkan keputusan.`,
      },
    ],
  },

  /* ── passport-validity ── */
  {
    slug: "tempoh-sah-pasport",
    enSlug: "passport-validity",
    added: ADDED,
    nav: "Tempoh sah pasport",
    title: "Berapa lama pasport anda mesti masih sah untuk ke New Zealand?",
    description: `Pasport anda mesti masih sah sekurang-kurangnya ${F.passportValidityMonths} bulan selepas tarikh anda dijadualkan meninggalkan New Zealand — bukan dari tarikh masuk. Pasport baharu menjadikan NZeTA tidak sah.`,
    related: ["tempoh-sah", "dwikewarganegaraan", "kanak-kanak-dan-bayi", "tempoh-tinggal"],
    blocks: [
      {
        p: `Immigration New Zealand mensyaratkan pasport anda masih sah sekurang-kurangnya ${F.passportValidityMonths} bulan selepas tarikh anda bercadang meninggalkan New Zealand. Baca dengan teliti: pengiraan bermula dari tarikh keluar, bukan tarikh masuk. Pasport yang tamat tempoh empat bulan selepas anda tiba mungkin tidak mencukupi jika anda tinggal selama tiga bulan.`,
      },
      { h2: "Kira dari tarikh akhir perjalanan" },
      {
        ul: [
          `Ambil tarikh anda dijadualkan meninggalkan New Zealand.`,
          `Tambah ${F.passportValidityMonths} bulan.`,
          `Pasport anda mesti masih sah pada tarikh tersebut.`,
        ],
      },
      { h2: "Pasport baharu bermakna NZeTA baharu" },
      {
        p: `NZeTA dikaitkan secara elektronik dengan pasport yang digunakan semasa memohon. Jika anda memperbaharui pasport, kebenaran itu tidak berpindah ke pasport baharu — walaupun tempoh ${F.validYears} tahunnya belum tamat. Anda perlu memohon NZeTA baharu sebelum perjalanan.`,
      },
      { h2: "Gunakan pasport yang sama seperti semasa memohon" },
      {
        p: `Jika anda mempunyai lebih daripada satu kewarganegaraan, pasport yang anda tunjukkan semasa daftar masuk mestilah pasport yang dikaitkan dengan NZeTA anda. Jika anda menunjukkan pasport yang lain, sistem tidak akan menemui sebarang kebenaran dan anda tidak dibenarkan menaiki pesawat.`,
      },
      { source: INZ_WAIVER },
      {
        note: `Pasport yang rosak membawa risiko tersendiri. Halaman data yang rosak akibat air atau koyak boleh ditolak walaupun tarikh tamat tempohnya mencukupi, dan cip pasport mungkin tidak dapat dibaca oleh aplikasi NZeTA.`,
      },
    ],
  },

  /* ── customs-allowances ── */
  {
    slug: "elaun-kastam",
    enSlug: "customs-allowances",
    added: ADDED,
    nav: "Elaun kastam",
    title: "Elaun bebas cukai New Zealand: barangan, alkohol, tembakau dan wang tunai",
    description: `Barangan bernilai melebihi ${F.customsGoodsAllowance}, lebih daripada ${F.customsCigarettes} batang rokok dan wang tunai sebanyak ${F.customsCashThreshold} atau lebih mesti diisytiharkan semasa ketibaan.`,
    related: ["biosekuriti", "pengisytiharan-ketibaan", "ubat-ubatan", "wang-dan-tip"],
    blocks: [
      {
        p: `Kastam dan biosekuriti ialah dua pemeriksaan berasingan dengan peraturan masing-masing. Biosekuriti berkaitan dengan apa-apa yang boleh merosakkan alam semula jadi New Zealand; kastam pula berkaitan dengan duti, GST dan barangan larangan. Anda mungkin lulus satu pemeriksaan tetapi ditahan dalam pemeriksaan yang lain.`,
      },
      { h2: "Barangan yang dibeli di luar negara" },
      {
        p: `Barangan yang dibeli di luar negara atau dibeli secara bebas cukai dengan jumlah nilai melebihi ${F.customsGoodsAllowance} mesti diisytiharkan — termasuk hadiah. Rakan seperjalanan tidak boleh menggabungkan elaun masing-masing untuk mendapat jumlah yang lebih besar.`,
      },
      { h2: "Alkohol dan tembakau" },
      {
        ul: [
          `Elaun alkohol dan tembakau hanya terpakai kepada mereka yang berumur ${F.customsAlcoholAgeMin} tahun ke atas.`,
          `Alkohol: lebih daripada ${F.customsSpiritsBottles} botol minuman keras (setiap satu sehingga 1.125 liter) dan ${F.customsWineBeerLitres} liter wain atau bir mesti diisytiharkan.`,
          `Tembakau: lebih daripada ${F.customsCigarettes} batang rokok atau ${F.customsCigarettes} gram produk tembakau mesti diisytiharkan.`,
        ],
      },
      { h2: "Wang tunai" },
      {
        p: `Sesiapa yang membawa ${F.customsCashThreshold} atau lebih — atau nilai yang setara dalam mata wang lain — mesti mengisytiharkannya. Ini termasuk cek kembara, draf bank dan kiriman wang, bukan sahaja wang kertas. Mengisytiharkannya tidak menjadi masalah; tidak mengisytiharkannya yang menjadi masalah.`,
      },
      { h2: "Akibat kesilapan" },
      {
        p: `Pengisytiharan yang palsu atau tidak tepat dikenakan denda serta-merta sebanyak ${F.biosecurityInstantFine} — jumlah yang sama seperti barangan berisiko biosekuriti yang tidak diisytiharkan.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — On your arrival",
          url: "https://www.customs.govt.nz/travel-to-and-from-new-zealand/travel-by-air/on-your-arrival",
        },
      },
      {
        note: `Barangan bebas cukai yang dibeli dalam perjalanan ke New Zealand juga dikira dalam elaun barangan. Membelinya di kawasan berlepas lapangan terbang tidak mengubah perkara ini.`,
      },
    ],
  },

  /* ── medicines ── */
  {
    slug: "ubat-ubatan",
    enSlug: "medicines",
    added: ADDED,
    nav: "Membawa ubat-ubatan",
    title: "Membawa ubat preskripsi ke New Zealand",
    description: `Anda boleh membawa bekalan ubat preskripsi sehingga ${F.medsMonthsPrescription} bulan, tetapi bagi dadah terkawal hanya ${F.medsMonthsControlled} bulan. Kedua-duanya memerlukan bukti dan pengisytiharan.`,
    related: ["elaun-kastam", "pengisytiharan-ketibaan", "penjagaan-kesihatan", "cecair-bagasi-tangan"],
    blocks: [
      {
        p: `New Zealand menganggap ubat untuk kegunaan peribadi sebagai import, dan peraturannya bergantung pada jenis ubat. Kesilapan dalam perkara ini ialah salah satu daripada sedikit sebab ketibaan yang mudah boleh bertukar menjadi soal jawab yang panjang di sempadan.`,
      },
      { h2: "Dua had" },
      {
        ul: [
          `Ubat preskripsi: bekalan sehingga ${F.medsMonthsPrescription} bulan.`,
          `Pil perancang oral: bekalan sehingga ${F.medsMonthsContraceptive} bulan.`,
          `Ubat yang juga merupakan dadah terkawal (controlled drugs): bekalan ${F.medsMonthsControlled} bulan sahaja.`,
        ],
      },
      {
        p: `Dadah terkawal ialah bahagian yang perlu diberi perhatian. Ubat tahan sakit yang kuat, sesetengah ubat ADHD dan sesetengah ubat tidur termasuk dalam kategori ini, walaupun ia lazim dipreskripsikan di negara anda.`,
      },
      { h2: "Perkara yang mesti anda bawa" },
      {
        ul: [
          `Salinan preskripsi atau surat doktor yang menyatakan anda sedang dirawat dengan ubat tersebut.`,
          `Ubat dalam bungkusan asal yang berlabel — bukan dalam kotak ubat harian.`,
          `Bagi dadah terkawal, surat tersebut sepatutnya menyatakan nama dan kekuatan ubat.`,
        ],
      },
      { h2: "Pengisytiharan" },
      {
        p: `Ubat-ubatan dinyatakan dalam New Zealand Traveller Declaration. Dadah terkawal mesti diisytiharkan. Mengisytiharkannya tidak menjadi masalah; tiba dengan dadah terkawal yang tidak diisytiharkan yang menjadi masalah.`,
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
        note: `Jika perjalanan anda lebih panjang daripada bekalan yang dibenarkan, aturkan rawatan di New Zealand dan jangan membawa lebih banyak. Kuantiti yang melebihi had dianggap sebagai import, bukan lagi kegunaan peribadi.`,
      },
    ],
  },

  /* ── cruise-passengers ── */
  {
    slug: "penumpang-kapal-persiaran",
    enSlug: "cruise-passengers",
    added: ADDED,
    nav: "Kapal persiaran",
    title: "Penumpang kapal persiaran memerlukan NZeTA — tanpa mengira kewarganegaraan",
    description:
      "Bagi ketibaan dengan kapal persiaran, senarai negara yang dikecualikan visa tidak relevan: setiap penumpang memerlukan NZeTA, termasuk bayi.",
    related: ["tempoh-sah", "kanak-kanak-dan-bayi", "cara-memohon", "pengisytiharan-ketibaan"],
    blocks: [
      {
        p: `Peraturan ini berbeza daripada jangkaan ramai. Bagi perjalanan udara, NZeTA hanya untuk pasport dari negara yang dikecualikan visa. Bagi kapal persiaran, ia terpakai kepada semua orang — tanpa mengira pasport yang dipegang. Bagi pemegang pasport Brunei atau Malaysia, hasilnya tetap sama: anda memerlukan NZeTA dalam kedua-dua keadaan.`,
      },
      { h2: "Mengapa berbeza" },
      {
        p: `Kapal persiaran singgah di beberapa pelabuhan dalam masa beberapa hari. Daripada memeriksa setiap penumpang secara berasingan di setiap pelabuhan, New Zealand mensyaratkan kebenaran terlebih dahulu daripada semua penumpang dan memproses ketibaan kapal secara keseluruhan.`,
      },
      { h2: "Maksudnya secara praktikal" },
      {
        ul: [
          `Setiap penumpang memerlukan NZeTA sendiri, termasuk bayi.`,
          `Kewarganegaraan tidak memberi pengecualian — senarai negara yang dikecualikan visa bukan ukurannya di sini.`,
          `Mohon NZeTA sebelum menaiki kapal, bukan di pelabuhan pertama di New Zealand.`,
        ],
      },
      { h2: "Jangan bergantung pada syarikat pelayaran" },
      {
        p: `Sesetengah syarikat pelayaran mengingatkan penumpang, sesetengahnya tidak — tanggungjawab itu tetap terletak pada anda. Tidak dibenarkan menaiki kapal pada permulaan pelayaran lebih buruk daripada ditolak di lapangan terbang, kerana kapal akan berlayar tanpa anda.`,
      },
      { source: INZ_NZETA },
      {
        note: `Kebenaran ini sah selama ${F.validYears} tahun. Jadi satu permohonan juga meliputi pelayaran lain dalam tempoh tersebut — selagi anda masih menggunakan pasport yang sama.`,
      },
    ],
  },

  /* ── if-declined ── */
  {
    slug: "nzeta-ditolak",
    enSlug: "if-declined",
    added: ADDED,
    nav: "NZeTA ditolak",
    title: "Apa yang berlaku jika NZeTA anda ditolak",
    description:
      "NZeTA yang ditolak bukan penamat perjalanan anda. Namun, permohonan baharu dengan maklumat yang sama tidak akan mengubah keputusan. Langkah seterusnya.",
    related: ["tempoh-pemprosesan", "nzeta-atau-visa", "semak-status", "kesilapan-biasa"],
    blocks: [
      {
        p: `Kebanyakan permohonan NZeTA diluluskan secara automatik. Jika tidak diluluskan, permohonan itu sama ada dirujuk untuk semakan manual — yang hanya mengambil masa lebih lama — atau ditolak. Kedua-duanya berbeza dan memerlukan tindakan yang berbeza.`,
      },
      { h2: "Kenal pasti dahulu keadaan anda" },
      {
        ul: [
          `Masih diproses: keputusan biasanya mengambil masa ${DECISION}, kadangkala lebih lama. Tunggu dan jangan memohon semula.`,
          `Ditolak: permohonan anda telah disemak dan ditolak. NZeTA lain dengan maklumat yang sama akan membawa kepada keputusan yang sama.`,
        ],
      },
      { h2: "Mengapa NZeTA ditolak" },
      {
        ul: [
          `Pasport anda tidak termasuk dalam pengecualian visa.`,
          `Maklumat yang dimasukkan tidak sepadan dengan pasport.`,
          `Soalan tentang rekod jenayah atau sejarah imigresen yang memerlukan semakan penuh.`,
          `Anda sudah menggunakan sepenuhnya kuota masa sebagai pelawat.`,
        ],
      },
      { h2: "Perkara yang boleh anda lakukan" },
      {
        p: `Jika puncanya ialah kesilapan memasukkan maklumat, anda boleh membetulkannya dan memohon semula. Jika NZeTA bukan pilihan bagi anda, jalannya ialah Visa Pelawat — permohonan yang lebih terperinci dan disemak oleh pegawai. Jangan membuat permohonan NZeTA berulang kali dengan harapan mendapat keputusan berbeza: corak ini sendiri akan menjadi sebahagian daripada rekod anda.`,
      },
      { h2: "Jangan minta pihak ketiga “membetulkannya”" },
      {
        p: `Tiada perantara yang boleh mempengaruhi keputusan, dan tiada yang boleh membuat rayuan bagi pihak anda. Permohonan hanya dibuat kepada Immigration New Zealand: ${F.feeApp} melalui aplikasi atau ${F.feeWeb} melalui laman web.`,
      },
      { source: INZ_NZETA },
      {
        note: `NZeTA yang diluluskan juga tidak menjamin kemasukan. Keputusan itu dibuat oleh pihak berkuasa sempadan semasa ketibaan, dan ditolak masuk di sempadan berbeza daripada NZeTA yang ditolak.`,
      },
    ],
  },

  /* ── dual-nationals ── */
  {
    slug: "dwikewarganegaraan",
    enSlug: "dual-nationals",
    added: ADDED,
    nav: "Dwikewarganegaraan",
    title: "Dwikewarganegaraan: pasport mana yang digunakan untuk memohon NZeTA?",
    description:
      "NZeTA dikaitkan dengan satu pasport sahaja, dan anda mesti melakukan perjalanan dengan pasport itu. Kewarganegaraan kedua bukan masalah — pasport yang salah semasa daftar masuk yang menjadi masalah.",
    related: ["tempoh-sah-pasport", "tempoh-sah", "kesilapan-biasa", "cara-memohon"],
    blocks: [
      {
        p: `Peraturannya ringkas: NZeTA dikaitkan secara elektronik dengan pasport yang digunakan semasa memohon, dan anda mesti melakukan perjalanan dengan pasport yang sama. Perkara lain berpunca daripada peraturan ini.`,
      },
      { h2: "Pasport mana yang dipilih" },
      {
        ul: [
          `Pasport itu mestilah dari negara atau wilayah yang dikecualikan visa — jika tidak, NZeTA tidak boleh dipohon dengan dokumen tersebut. Pasport Brunei dan pasport Malaysia memenuhi syarat ini.`,
          `Jika hanya satu pasport anda yang layak, gunakan pasport itu.`,
          `Jika kedua-duanya layak, gunakan pasport yang benar-benar anda bawa dan tunjukkan semasa daftar masuk.`,
        ],
      },
      { h2: "Di mana kesilapan berlaku" },
      {
        p: `Syarikat penerbangan memadankan pasport di tangan anda dengan rekod dalam sistem. Jika NZeTA dikaitkan dengan pasport anda yang lain, sistem tidak akan menemui apa-apa — dan kakitangan kaunter daftar masuk bertindak berdasarkan maklumat itu.`,
      },
      { h2: "Jika anda memperbaharui salah satu pasport" },
      {
        p: `Pasport baharu bermakna NZeTA baharu, walaupun kebenaran itu sepatutnya sah selama ${F.validYears} tahun. Ini terpakai kepada pasport yang dikaitkan dengan NZeTA.`,
      },
      { h2: "Kewarganegaraan New Zealand" },
      {
        p: `Jika salah satu kewarganegaraan anda ialah New Zealand, anda melakukan perjalanan dengan pasport New Zealand dan tidak memerlukan NZeTA sama sekali. Memohon dengan pasport anda yang lain tidak mengubah perkara ini.`,
      },
      { source: INZ_NZETA },
    ],
  },

  /* ── children-and-infants ── */
  {
    slug: "kanak-kanak-dan-bayi",
    enSlug: "children-and-infants",
    added: ADDED,
    nav: "Kanak-kanak dan bayi",
    title: "Adakah kanak-kanak dan bayi memerlukan NZeTA sendiri?",
    description:
      "Ya. Setiap orang yang melakukan perjalanan memerlukan NZeTA atas nama sendiri — termasuk bayi yang duduk di riba ibu bapa tanpa tempat duduk sendiri.",
    related: ["kos", "dokumen-diperlukan", "tempoh-sah-pasport", "penumpang-kapal-persiaran"],
    blocks: [
      {
        p: `Ya — setiap orang yang melakukan perjalanan memerlukannya, termasuk bayi. Tiada permohonan keluarga, dan anak tidak boleh dimasukkan ke dalam kebenaran ibu atau bapa. Setiap orang mempunyai pasport sendiri dan oleh itu NZeTA sendiri.`,
      },
      { h2: "Ini juga terpakai kepada" },
      {
        ul: [
          `Bayi yang duduk di riba ibu atau bapa tanpa tempat duduk sendiri.`,
          `Kanak-kanak yang tersenarai dalam tempahan ibu bapa tetapi mempunyai pasport sendiri.`,
          `Penumpang kapal persiaran dari semua peringkat umur.`,
        ],
      },
      { h2: "Memohon untuk kanak-kanak" },
      {
        ul: [
          `Gunakan butiran pasport kanak-kanak itu, bukan butiran pasport ibu atau bapa.`,
          `Syarat foto juga terpakai kepada kanak-kanak — beri perhatian khusus bagi bayi.`,
          `Setiap permohonan berharga ${F.feeApp} melalui aplikasi atau ${F.feeWeb} melalui laman web, ditambah levi ${F.ivl} jika dikenakan.`,
        ],
      },
      { h2: "Kira kos untuk seluruh keluarga" },
      {
        p: `Keluarga empat orang membuat empat permohonan berasingan dan membayar levi sebanyak empat kali. Jika setiap permohonan dibuat melalui aplikasi, anda menjimatkan perbezaan antara ${F.feeApp} dan ${F.feeWeb} bagi setiap orang — jumlahnya boleh menjadi ketara.`,
      },
      { h2: "Pasport kanak-kanak tamat tempoh lebih awal" },
      {
        p: `Pasport kanak-kanak dikeluarkan untuk tempoh yang lebih singkat daripada pasport dewasa. NZeTA sah selama ${F.validYears} tahun, tetapi pasport kanak-kanak mungkin tamat tempoh lebih awal — dan apabila itu berlaku, NZeTA juga tidak boleh digunakan lagi. Semak tarikh tamat tempoh sebelum menganggap kebenaran tahun lalu masih meliputi perjalanan tahun ini.`,
      },
      { source: INZ_WAIVER },
    ],
  },

  /* ── australian-citizens-and-residents ── */
  {
    slug: "warganegara-dan-penduduk-australia",
    enSlug: "australian-citizens-and-residents",
    added: ADDED,
    nav: "Bermastautin di Australia",
    title: "Warganegara Australia tidak memerlukan NZeTA, tetapi pemastautin tetap memerlukannya",
    description:
      "Warganegara Australia tidak memerlukan visa atau NZeTA untuk ke New Zealand. Pemegang taraf pemastautin tetap Australia sahaja perlu memohon NZeTA sebelum berlepas.",
    related: ["dwikewarganegaraan", "apa-itu-nzeta", "cara-memohon", "kebenaran-perjalanan-mana"],
    blocks: [
      {
        p: `Halaman ini relevan bagi anda jika anda tinggal di Australia atau memegang kewarganegaraan Australia. New Zealand melayan kewarganegaraan Australia dan taraf pemastautin tetap (Permanent Residence) Australia secara berbeza — perkara ini wajar diketahui sebelum membuat tempahan.`,
      },
      { h2: "Jika anda warganegara Australia" },
      {
        p: `Anda tidak memerlukan visa atau NZeTA. Immigration New Zealand menyenaraikan warganegara Australia antara pelawat yang tidak memerlukan kedua-duanya. Anda tetap melakukan perjalanan dengan pasport Australia dan mengisi pengisytiharan ketibaan seperti orang lain. Jika anda juga memegang pasport lain, perkara yang menentukan ialah pasport yang anda gunakan untuk perjalanan — lihat halaman mengenai dwikewarganegaraan.`,
      },
      { h2: "Jika anda pemastautin tetap Australia" },
      {
        p: `Anda memerlukan NZeTA. Taraf pemastautin tetap Australia tidak membawa hak masuk yang sama seperti kewarganegaraan, dan syarikat penerbangan menyemak sama ada kebenaran itu wujud sebelum anda menaiki pesawat. Dengan pasport Brunei atau Malaysia, anda memohonnya seperti pelawat lain — sebelum perjalanan, bukan di lapangan terbang.`,
      },
      {
        note: `Visa Australia tidak sama dengan taraf pemastautin tetap Australia. Jika anda tidak pasti status yang anda miliki, semak surat kelulusan (grant letter) daripada Department of Home Affairs sebelum bergantung padanya.`,
      },
      { h2: "Perjalanan seterusnya ke Australia" },
      {
        p: `Jika anda melalui New Zealand dalam perjalanan ke atau dari Australia, anda memerlukan visa yang sah daripada Kerajaan Australia untuk memasuki Australia. New Zealand tidak mengeluarkannya, dan NZeTA tidak menggantikannya.`,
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
    slug: "rawatan-perubatan",
    enSlug: "medical-treatment",
    added: ADDED,
    nav: "Rawatan perubatan",
    title: "Ke New Zealand untuk rawatan perubatan? NZeTA tidak mencukupi",
    description:
      "Jika tujuan perjalanan ialah rawatan perubatan, Immigration New Zealand mensyaratkan Medical Treatment Visitor Visa. NZeTA tidak meliputinya.",
    related: ["penjagaan-kesihatan", "nzeta-atau-visa", "melanjutkan-tempoh-tinggal", "ubat-ubatan"],
    blocks: [
      {
        p: `NZeTA meliputi lawatan biasa — percutian, melawat keluarga dan urusan perniagaan. Sesiapa yang datang khusus untuk mendapatkan rawatan tertakluk kepada peraturan yang berbeza.`,
      },
      { h2: "Perkara yang diperlukan" },
      {
        p: `Immigration New Zealand merujuk pelawat yang datang untuk rawatan perubatan kepada Medical Treatment Visitor Visa. Ini ialah permohonan visa dengan syarat tersendiri, bukan sesuatu yang boleh dipenuhi dengan NZeTA.`,
      },
      { h2: "Jika anda jatuh sakit semasa perjalanan" },
      {
        p: `Ini keadaan yang berbeza. Rawatan bagi sesuatu yang berlaku semasa lawatan anda tidak sama dengan perjalanan untuk tujuan rawatan. Jika anda perlu tinggal lebih lama daripada tempoh yang dibenarkan kerana perkara itu, ia menjadi soal lanjutan tempoh tinggal — dan perkara itu perlu diuruskan sebelum tempoh tinggal semasa anda tamat.`,
      },
      {
        note: `Sistem kesihatan awam New Zealand tidak meliputi kebanyakan pelawat. Dapatkan insurans perjalanan yang merangkumi perlindungan perubatan sebelum berlepas, apa pun tujuan perjalanan anda.`,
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
    slug: "nzeta-atau-visa",
    enSlug: "nzeta-or-visitor-visa",
    added: ADDED,
    nav: "NZeTA atau visa?",
    title: "NZeTA atau Visa Pelawat: yang mana sebenarnya anda perlukan?",
    description: `NZeTA meliputi lawatan singkat dengan pasport dari negara yang dikecualikan visa. Tempoh tinggal yang lebih lama, bekerja, belajar melebihi ${F.studyMonthsInTwelveMonths} bulan dan rawatan perubatan memerlukan visa.`,
    related: ["apa-itu-nzeta", "tempoh-tinggal", "bekerja-dan-belajar", "rawatan-perubatan"],
    blocks: [
      {
        p: `Kebanyakan pelawat hanya perlu menjawab dua soalan: Adakah pasport saya termasuk dalam pengecualian visa, dan adakah perjalanan saya sesuai dalam rangka lawatan sebagai pelawat? Jika kedua-duanya ya, NZeTA ialah pilihan yang betul. Brunei dan Malaysia tersenarai tanpa sebarang syarat dalam senarai rasmi negara yang dikecualikan visa — jadi bagi anda, semuanya bergantung pada soalan kedua.`,
      },
      { source: INZ_WAIVER_LIST },
      { h2: "NZeTA mencukupi jika" },
      {
        ul: [
          `Anda memegang pasport dari negara atau wilayah yang dikecualikan visa (pasport Brunei dan Malaysia memenuhi syarat ini).`,
          `Anda tinggal sehingga ${F.stayMonths} bulan bagi setiap lawatan (tempoh ${F.stayUkMonths} bulan hanya terpakai kepada pemegang pasport British).`,
          `Anda tidak bekerja dan pengajian tidak melebihi ${F.studyMonthsInTwelveMonths} bulan.`,
        ],
      },
      { h2: "Anda memerlukan Visa Pelawat jika" },
      {
        ul: [
          `Pasport anda tiada dalam senarai negara yang dikecualikan visa.`,
          `Anda ingin tinggal lebih lama daripada yang dibenarkan oleh pengecualian visa.`,
          `Anda telah berada di New Zealand selama ${F.stayMaxInTwelveMonths} bulan dalam tempoh 12 bulan yang lalu.`,
          `Anda datang untuk rawatan perubatan.`,
          `Anda transit melalui lapangan terbang selain Auckland.`,
        ],
      },
      { h2: "Perbezaan kosnya besar" },
      {
        p: `NZeTA berharga ${F.feeApp} melalui aplikasi rasmi ditambah levi ${F.ivl}, iaitu ${F.totalApp} secara keseluruhan. Visa Pelawat jauh lebih mahal dan keputusannya lebih lambat. Ini satu lagi sebab untuk menyemak apa yang terpakai kepada anda sebelum membuat pembayaran.`,
      },
      {
        note: `Immigration New Zealand menyediakan alat semakan yang menjawab soalan ini dengan tepat bagi pasport dan perjalanan anda. Gunakan alat itu dan jangan membuat kesimpulan berdasarkan ringkasan — termasuk ringkasan ini.`,
      },
      {
        source: {
          label: "Immigration New Zealand — Check if you need a visa or an NZeTA",
          url: "https://www.immigration.govt.nz/new-zealand-visas/visas/visa/nzeta",
        },
      },
    ],
  },

  /* ── common-mistakes (pages-guides.ts dalam bahasa Inggeris, tarikh semakan 15 November 2026) ── */
  {
    slug: "kesilapan-biasa",
    enSlug: "common-mistakes",
    added: ADDED,
    checked: CHECKED,
    nav: "Kesilapan biasa",
    title: "Kesilapan biasa semasa memohon NZeTA — dan cara mengelakkannya",
    description:
      "Pasport yang salah, maklumat yang tidak sepadan, memohon terlalu lewat, terlupa NZTD: kesilapan yang boleh menghalang anda menaiki pesawat, setiap satunya berdasarkan panduan rasmi.",
    related: ["cara-memohon", "dwikewarganegaraan", "pengisytiharan-ketibaan", "aplikasi-nzeta"],
    blocks: [
      {
        p: `Setiap perkara di bawah berdasarkan maklumat yang diterbitkan oleh Immigration New Zealand dan Kastam New Zealand (New Zealand Customs). Kebanyakannya mudah dielakkan jika anda mengetahuinya sebelum memohon.`,
      },
      { h2: "1. Memohon NZeTA dengan pasport yang lain" },
      {
        p: `Menurut Immigration New Zealand, anda mesti memohon NZeTA dengan pasport, iaitu pasport yang sama yang anda gunakan untuk perjalanan. Jika anda mempunyai lebih daripada satu pasport, mohon dengan pasport yang akan anda tunjukkan semasa daftar masuk.`,
      },
      { h2: "2. Maklumat yang tidak sepadan dengan pasport" },
      {
        p: `Maklumat dalam NZeTA anda mesti sentiasa sepadan dengan maklumat dalam pasport yang anda gunakan untuk ke New Zealand. Bandingkan nama, nombor pasport dan tarikh dengan pasport itu sendiri sebelum menghantar permohonan.`,
      },
      { h2: "3. Memohon terlalu hampir dengan tarikh penerbangan" },
      {
        p: `Immigration New Zealand meminta anda memperuntukkan ${DECISION}. Menurut agensi itu, pemprosesan boleh mengambil masa sehingga 3 hari, dan lebih lama jika semakan lanjut diperlukan. Mohon NZeTA lebih awal sebelum tarikh penerbangan.`,
      },
      { h2: "4. Menganggap satu permohonan meliputi seluruh keluarga" },
      {
        p: `Di laman web, setiap orang yang melakukan perjalanan memerlukan permohonan sendiri. Dalam aplikasi rasmi, anda boleh memohon NZeTA untuk sehingga 10 orang sekali gus.`,
      },
      { h2: "5. Tiba di kaunter daftar masuk tanpa pengesahan" },
      {
        p: `Menurut Immigration New Zealand, anda mesti membawa e-mel pengesahan NZeTA semasa daftar masuk. Simpan e-mel itu supaya anda boleh membukanya di lapangan terbang.`,
      },
      { h2: "6. Menggunakan saluran yang tidak rasmi" },
      {
        p: `Immigration New Zealand mengesyorkan agar NZeTA dipohon melalui laman web rasmi atau aplikasi rasmi. Alamat kedua-dua saluran ini terdapat di halaman kami mengenai laman web dan aplikasi rasmi.`,
      },
      { h2: "7. Terlupa New Zealand Traveller Declaration" },
      {
        p: `NZeTA dan New Zealand Traveller Declaration (NZTD) ialah dua perkara yang berasingan. Menurut New Zealand Customs, setiap orang yang memasuki New Zealand mesti mengisi NZTD.`,
      },
      { h2: "8. Mengelirukan transit dengan persinggahan" },
      {
        ul: [
          `Transit melalui New Zealand hanya boleh dilakukan melalui Auckland International Airport.`,
          `Anda mesti kekal di kawasan transit lapangan terbang.`,
          `Anda boleh berada dalam transit sehingga 24 jam. Sesiapa yang perlu berada lebih lama daripada 24 jam bukan penumpang transit.`,
        ],
      },
      { h2: "9. Terlepas pandang had 12 bulan" },
      {
        p: `Menurut Immigration New Zealand, anda hanya boleh berada di New Zealand paling lama ${F.stayMaxInTwelveMonths} bulan dalam tempoh 12 bulan. Oleh itu, jumlahkan lawatan anda sebelum ini sebelum merancang perjalanan seterusnya. Anda juga mesti mempunyai sekurang-kurangnya ${F.fundsPerMonth} sebulan, atau ${F.fundsPerMonthPrepaid} sebulan jika penginapan anda sudah dibayar.`,
      },
      {
        note: `Jika anda tidak pasti sama ada mana-mana perkara ini melibatkan perjalanan anda, semak halaman NZeTA Immigration New Zealand sebelum berlepas.`,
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
    slug: "aplikasi-nzeta",
    enSlug: "nzeta-app",
    added: ADDED,
    checked: CHECKED,
    nav: "Aplikasi NZeTA",
    title: "Aplikasi rasmi NZeTA: fungsinya dan siapa yang mengeluarkannya",
    description:
      "Aplikasi NZeTA percuma dikeluarkan oleh kementerian New Zealand, MBIE. Tersedia untuk iOS dan Android, sehingga 10 orang bagi setiap pembayaran, lebih murah daripada laman web.",
    related: ["cara-memohon", "laman-rasmi", "kanak-kanak-dan-bayi", "kesilapan-biasa"],
    blocks: [
      {
        p: `Immigration New Zealand menyediakan dua cara untuk memohon NZeTA: laman web dan aplikasi mudah alih. Aplikasi ini dikeluarkan oleh Ministry of Business, Innovation and Employment (MBIE) New Zealand, yang menyifatkannya sebagai aplikasi rasmi Kerajaan New Zealand yang percuma.`,
      },
      { h2: "Di mana untuk mendapatkannya" },
      {
        ul: [
          `Apple App Store (iOS): disenaraikan sebagai NZeTA, pembangun Ministry of Business, Innovation and Employment.`,
          `Google Play (Android): pembangun Ministry Of Business, Innovation & Employment, nama pakej nz.govt.mbie.eta.`,
          `Pautan ke kedua-dua kedai aplikasi terdapat di halaman NZeTA Immigration New Zealand.`,
        ],
      },
      {
        p: `Muat turun adalah percuma. Permohonan dan pembayaran yuran, termasuk International Visitor Conservation and Tourism Levy (IVL), dibuat dalam aplikasi.`,
      },
      { h2: "Fungsi aplikasi" },
      {
        ul: [
          `Ia mengimbas pasport anda dan mengambil butiran anda secara automatik.`,
          `Ia mengimbas kad kredit atau kad debit anda untuk pembayaran.`,
          `Anda boleh memohon dan membayar sehingga 10 NZeTA untuk keluarga atau kumpulan dalam satu pembayaran.`,
          `MBIE menyifatkan aplikasi ini sebagai cara terpantas untuk mendapatkan NZeTA; permohonan dikatakan mengambil masa kurang daripada 5 minit.`,
        ],
      },
      { h2: "Mengapa menggunakan aplikasi dan bukan laman web" },
      {
        p: `Menurut Immigration New Zealand, aplikasi lebih murah daripada laman web, dan anda boleh memohon untuk sehingga 10 orang sekali gus. Di laman web, setiap orang memerlukan permohonan sendiri. Immigration New Zealand menyatakan harganya sebagai “dari ${F.feeApp}”.`,
      },
      { h2: "Kemas kini menurut MBIE" },
      {
        ul: [
          `Versi 1.6.0 (26 Oktober 2025): Sejak 3 November 2025, pelawat dari China dan dari negara Pacific Islands Forum yang memegang visa Australia yang layak boleh memohon NZeTA untuk perjalanan dari Australia ke New Zealand.`,
          `Versi 1.7.8: Skrin untuk merekod butiran pasport telah ditambah baik, dan terdapat lebih banyak maklumat tentang cara Immigration New Zealand mengumpul dan menyimpan data, terutamanya data biometrik.`,
        ],
      },
      {
        note: `Anda boleh menyemak status permohonan di halaman Immigration New Zealand di nzeta.immigration.govt.nz/check-status.`,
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
    slug: "laman-rasmi",
    enSlug: "official-website",
    added: ADDED,
    checked: CHECKED,
    nav: "Laman web rasmi",
    title: "Laman web dan aplikasi rasmi NZeTA: cara mengenal pastinya",
    description:
      "Dua saluran rasmi untuk NZeTA: laman web Immigration New Zealand dan aplikasinya. Alamat yang perlu diperhatikan dan laman yang rasmi.",
    related: ["cara-memohon", "aplikasi-nzeta", "semak-status", "pengisytiharan-ketibaan"],
    blocks: [
      {
        p: `Immigration New Zealand mengesyorkan agar NZeTA dipohon melalui laman web rasmi atau aplikasi rasmi. Halaman ini menyenaraikan alamat saluran tersebut supaya anda boleh memastikan di mana anda berada sebelum memasukkan butiran pasport atau kad.`,
      },
      { h2: "Saluran rasmi" },
      {
        ul: [
          `Maklumat: immigration.govt.nz — halaman NZeTA memaut ke borang permohonan dan ke aplikasi.`,
          `Borang permohonan: nzeta.immigration.govt.nz`,
          `Semakan status: nzeta.immigration.govt.nz/check-status`,
          `Aplikasi: NZeTA, pembangun Ministry of Business, Innovation and Employment di App Store, pakej nz.govt.mbie.eta di Google Play.`,
        ],
      },
      { h2: "Harga rasmi" },
      {
        p: `Immigration New Zealand menyatakan harganya sebagai “dari ${F.feeApp}” dan menjelaskan bahawa aplikasi lebih murah daripada laman web. Pecahan yuran permohonan dan levi diterangkan di halaman kos kami.`,
      },
      { h2: "Laman rasmi lain untuk perjalanan anda" },
      {
        ul: [
          `New Zealand Traveller Declaration (NZTD): travellerdeclaration.govt.nz`,
          `New Zealand Customs Service: customs.govt.nz`,
        ],
      },
      {
        p: `Menurut New Zealand Customs, setiap orang yang memasuki New Zealand mesti membuat pengisytiharan, dan pengisytiharan itu percuma.`,
      },
      {
        note: `Laman web ini ialah panduan bebas. Kami tidak menerima permohonan atau pembayaran. Permohonan NZeTA hanya dibuat melalui laman web dan aplikasi rasmi yang dinyatakan di atas.`,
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
    slug: "berita",
    enSlug: "news",
    added: ADDED,
    checked: CHECKED,
    nav: "Berita",
    title: "Berita NZeTA dan sempadan: perubahan bertarikh daripada sumber rasmi",
    description:
      "Perubahan pada NZeTA, eGate dan pengangkutan lapangan terbang yang melibatkan pelawat ke New Zealand — setiap satunya dengan tarikh dan sumber rasmi.",
    related: ["egate-new-zealand", "apa-itu-nzeta", "pengangkutan-awam", "aplikasi-nzeta"],
    blocks: [
      {
        p: `Halaman ini menyenaraikan perubahan yang telah kami sahkan di laman rasmi Kerajaan New Zealand dan pengendali pengangkutan, bermula dengan yang terkini. Senarai ini tidak lengkap: hanya perkara yang dapat kami sahkan di laman rasmi dimasukkan.`,
      },
      { h2: "23 November 2026 — Christchurch Metro tidak lagi menerima Metrocard dan wang tunai" },
      {
        p: `Bas Metro di Christchurch masih menerima Metrocard dan wang tunai. Namun, menurut Christchurch Airport, kedua-duanya akan dimansuhkan pada 23 November 2026. Mulai tarikh itu, anda tidak lagi boleh membayar tambang Metro dengan Metrocard atau wang tunai. Metro kini menggunakan Motu Move untuk pembayaran dan tiket.`,
      },
      {
        source: {
          label: "Christchurch Airport — Public transport",
          url: "https://www.christchurchairport.co.nz/travellers/parking-and-transport/public-transport/",
        },
      },
      { h2: "Sehingga September 2027 — eGate sedang diganti" },
      {
        p: `New Zealand Customs sedang menggantikan eGate di seluruh negara sehingga September 2027 dan memaklumkan bahawa ini boleh menyebabkan masa menunggu lebih lama daripada biasa. Menurut Kastam, mereka yang berlepas dalam tempoh ini perlu memperuntukkan masa tambahan untuk berlepas dan pemeriksaan kastam. Pemegang pasport Malaysia termasuk dalam senarai eGate; pemegang pasport Brunei tidak termasuk dalam senarai itu dan melalui kaunter kawalan pasport yang dikendalikan oleh pegawai, yang juga mungkin sesak.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — eGate",
          url: "https://www.customs.govt.nz/travel-to-and-from-new-zealand/travel-by-air/egate",
        },
      },
      { h2: "3 November 2025 — NZeTA untuk warganegara China dan Pacific Islands Forum yang datang dari Australia" },
      {
        p: `Warganegara China atau negara anggota Pacific Islands Forum yang melakukan perjalanan dari Australia ke New Zealand dengan visa Australia yang layak boleh memohon NZeTA. Menurut nota keluaran MBIE bagi versi 1.6.0 aplikasi NZeTA, ini terpakai untuk perjalanan mulai 3 November 2025. Visa Australia yang layak ditentukan oleh Immigration New Zealand; semak perkara ini di halaman NZeTA mereka sebelum memohon. Bagi pemegang pasport Brunei dan Malaysia, perubahan ini tidak mengubah apa-apa.`,
      },
      { source: INZ_NZETA },
      { source: { label: "Apple App Store — NZeTA (version history)", url: "https://apps.apple.com/nz/app/nzeta/id1470900142" } },
      { h2: "13 Oktober 2025 — eGate dibuka kepada 11 lagi negara dan wilayah" },
      {
        p: `Kastam telah membuka eGate kepada pemegang pasport dari Argentina, Brazil, Chile, Mexico, Hong Kong, Malaysia, Taiwan, Thailand, Filipina, Seychelles dan San Marino. Sejak tarikh itu, pemegang pasport Malaysia boleh menggunakan eGate. Brunei tidak termasuk dalam perluasan ini.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — Eleven more countries and territories now eligible to use eGates",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/eleven-more-countries-and-territories-now-eligible-to-use-egates",
        },
      },
      { h2: "Mei 2025 — eGate dibuka kepada 11 lagi negara dan wilayah" },
      {
        p: `Kastam telah menambah Andorra, Iceland, Liechtenstein, Monaco, Norway, Vatican City, Macau, Oman, Kuwait, Bahrain dan Emiriah Arab Bersatu ke dalam senarai eGate. Brunei dan Malaysia tidak termasuk dalam perluasan ini.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — Customs opens eGates to 11 more countries and territories",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/customs-opens-egates-to-11-more-countries-and-territories",
        },
      },
      { h2: "23 September 2024 — eGate untuk kesemua 27 negara anggota Kesatuan Eropah" },
      {
        p: `Sejak 23 September 2024, pemegang pasport elektronik (ePassport) dari kesemua 27 negara anggota Kesatuan Eropah boleh menggunakan eGate New Zealand semasa masuk dan keluar. Brunei dan Malaysia bukan anggota Kesatuan Eropah, jadi perubahan ini tidak melibatkan mereka. Pemegang pasport Malaysia hanya boleh menggunakan eGate sejak 13 Oktober 2025 (lihat di atas); pasport Brunei tidak termasuk dalam senarai eGate, dan pemegangnya melalui kaunter kawalan pasport yang dikendalikan oleh pegawai.`,
      },
      {
        source: {
          label: "New Zealand Customs Service — Customs opens eGates for all European Union member states",
          url: "https://www.customs.govt.nz/about-us/news/media-releases/customs-opens-egates-for-all-european-union-member-states",
        },
      },
      { h2: `27 Mei 2024 — Umur minimum eGate diturunkan daripada 12 kepada ${F.egateMinAge} tahun` },
      {
        p: `Kastam telah menurunkan umur minimum untuk menggunakan eGate daripada 12 kepada ${F.egateMinAge} tahun dan membuka eGate kepada enam lagi negara.`,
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
