import { FACTS as F, type LangContent } from "./_schema";
import { MS_PRACTICAL } from "./ms-practical";

/* F.decisionTypical（"72 hours"）のマレー語表記。⚠️ F 側を変えたらここも変える */
const DECISION = "72 jam"; // = F.decisionTypical

/* ビザ免除国リスト（Immigration New Zealand）。読者国の対象可否の出典 */
const WAIVER_LIST_URL =
  "https://www.immigration.govt.nz/visit/what-you-need-to-visit-new-zealand/visa-waiver-countries-and-territories/";

/*
 * マレー語（/ms/）。読者＝ブルネイ旅券の保持者（主）。マレーシア旅券の保持者にも触れる。
 *
 * ⚠️ ブルネイ・マレーシアともビザ免除リストに条件なしで掲載 → NZeTAで足りる（ビザは不要）。
 * ⚠️ 滞在は3か月まで。6か月は英国旅券だけの例外。
 * ⚠️ eGate: ブルネイは対象外（係官のいる入国審査レーン）、マレーシアは対象。
 * ⚠️ 文体: ブルネイ・マレーシアで通用する標準マレー語の公的文体（「anda」）。インドネシア語の語彙を避ける。
 * ⚠️ 数値は F（data/facts.ts）から入れる。本文に直接書かない。
 */
export const ms: LangContent = {
  code: "ms",
  htmlLang: "ms",
  label: "Bahasa Melayu",
  audience: "Pengembara yang memegang pasport Brunei (dan pasport Malaysia)",
  siteName: "Panduan NZeTA",
  tagline: "Kebenaran perjalanan New Zealand, diterangkan langkah demi langkah",
  homeTitle: `NZeTA untuk pemegang pasport Brunei: ${F.totalApp} keseluruhan, sah ${F.validYears} tahun`,
  homeDescription: `Panduan NZeTA dalam Bahasa Melayu: yuran permohonan ${F.feeApp} serta levi ${F.ivl}, berjumlah ${F.totalApp}. Sah selama ${F.validYears} tahun, dengan tempoh tinggal sehingga ${F.stayMonths} bulan bagi setiap kemasukan.`,
  homeLead: `Brunei tersenarai dalam senarai negara pengecualian visa New Zealand tanpa sebarang syarat tambahan (Malaysia juga tersenarai tanpa syarat). Oleh itu, pemegang pasport Brunei tidak memerlukan visa untuk melawat New Zealand, tetapi perlu memiliki NZeTA. Yurannya ${F.feeApp} melalui aplikasi rasmi, ditambah levi ${F.ivl}, berjumlah ${F.totalApp}. Keputusan biasanya diterima dalam tempoh ${DECISION}.`,
  officialLinkLabel: "Mohon di laman rasmi New Zealand",
  sticky: {
    title: `Mohon NZeTA: ${F.totalApp} termasuk levi`,
    sub: "Aplikasi dan laman web rasmi Immigration New Zealand · panduan bebas",
    button: "Mohon sekarang",
  },
  disclaimer:
    "Ini ialah panduan bebas. Kami tidak bergabung dengan Kerajaan New Zealand, tidak menerima permohonan dan tidak mengenakan sebarang bayaran.",
  ui: {
    updated: "Dikemas kini",
    pages: "Semua topik",
    backToTop: "Kembali ke atas",
    languages: "Bahasa",
    years: "tahun sah",
    monthsPerEntry: "bulan setiap kemasukan",
    decision: "Keputusan biasanya dalam",
    faq: "Soalan lazim",
  },
  pages: [
    {
      slug: "apa-itu-nzeta",
      enSlug: "what-is-nzeta",
      nav: "Apa itu NZeTA",
      title: "Apa itu NZeTA? Kebenaran perjalanan, bukan visa",
      description:
        "NZeTA ialah kebenaran awal bagi pemegang pasport negara pengecualian visa. Apa yang diliputinya, siapa yang memerlukannya dan apa yang jelas bukan fungsinya.",
      blocks: [
        {
          p: `New Zealand Electronic Travel Authority (NZeTA) ialah kebenaran yang mesti diperoleh sebelum berlepas. Ia diperlukan oleh pengembara yang memegang pasport negara pengecualian visa, penumpang kapal persiaran dan penumpang yang transit melalui Auckland. Brunei dan Malaysia kedua-duanya tersenarai dalam senarai rasmi negara pengecualian visa tanpa sebarang syarat tambahan. Oleh itu, pemegang pasport Brunei dan pasport Malaysia melawat New Zealand dengan NZeTA, bukan dengan visa.`,
        },
        { h2: "Ia bukan visa" },
        {
          p: `Inilah perkara yang paling penting. NZeTA membenarkan anda menaiki pesawat dan hadir di pemeriksaan sempadan. Keputusan untuk membenarkan anda masuk dibuat oleh pihak berkuasa sempadan New Zealand, bukan oleh NZeTA.`,
        },
        {
          ul: [
            `Ia dipautkan secara elektronik kepada pasport anda, jadi tiada apa-apa yang perlu dicetak.`,
            `Ia sah selama ${F.validYears} tahun dan untuk kemasukan berulang kali.`,
            `Ia membenarkan tempoh tinggal sehingga ${F.stayMonths} bulan bagi setiap kemasukan.`,
          ],
        },
        {
          note: `Tempoh tinggal enam bulan hanya terpakai kepada pasport British. Bagi pasport Brunei dan pasport Malaysia, tempohnya ialah ${F.stayMonths} bulan, walaupun anda mungkin membaca ringkasan lain yang menyatakan sebaliknya.`,
        },
        {
          source: {
            label: "Immigration New Zealand — Visa waiver countries and territories",
            url: WAIVER_LIST_URL,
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
      slug: "kos",
      enSlug: "cost",
      nav: "Kos",
      title: `Berapakah kos NZeTA? ${F.totalApp}, dalam dua bahagian`,
      description: `Yuran permohonan ialah ${F.feeApp} melalui aplikasi rasmi (${F.feeWeb} melalui pelayar web). Selain itu, levi IVL sebanyak ${F.ivl} turut dikenakan.`,
      blocks: [
        {
          p: `Harga NZeTA sering dinyatakan dengan salah kerana ia terdiri daripada dua bahagian dan berbeza mengikut cara permohonan dibuat.`,
        },
        { h2: "Dua komponen harga" },
        {
          ul: [
            `Yuran permohonan: ${F.feeApp} melalui aplikasi rasmi, ${F.feeWeb} melalui laman web.`,
            `International Visitor Conservation and Tourism Levy (IVL): ${F.ivl}.`,
            `Jumlah keseluruhan: ${F.totalApp} melalui aplikasi, ${F.totalWeb} melalui laman web.`,
          ],
        },
        { h2: "Mengapa laman lain mengenakan bayaran lebih tinggi" },
        {
          p: `Penyedia komersial mengisi borang yang sama dan menambah caj perkhidmatan. Mereka tidak membuat keputusan terhadap permohonan dan tidak dapat mempercepatkannya. Dalam kedua-dua keadaan, keputusan dibuat oleh pihak berkuasa yang sama.`,
        },
        {
          note: `Aplikasi lebih murah daripada permohonan melalui pelayar web. Ini bukan diskaun daripada mana-mana ejen, tetapi perbezaan harga rasmi.`,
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
      slug: "tempoh-tinggal",
      enSlug: "length-of-stay",
      nav: "Tempoh tinggal",
      title: `Berapa lama anda boleh tinggal dengan NZeTA? ${F.stayMonths} bulan`,
      description: `Dengan pasport Brunei, anda boleh tinggal sehingga ${F.stayMonths} bulan bagi setiap kemasukan, dan tidak lebih daripada ${F.stayMaxInTwelveMonths} bulan dalam tempoh 12 bulan.`,
      blocks: [
        {
          p: `Bagi setiap kemasukan, anda boleh tinggal sehingga ${F.stayMonths} bulan. Namun, terdapat had kedua yang sering terlepas pandang.`,
        },
        { h2: `Tidak lebih daripada ${F.stayMaxInTwelveMonths} bulan dalam 12 bulan` },
        {
          p: `New Zealand mengira ke belakang dari tarikh keberangkatan yang dirancang. Dalam tempoh 12 bulan tersebut, jumlah masa anda berada di negara itu tidak boleh melebihi ${F.stayMaxInTwelveMonths} bulan. Keluar dan masuk semula beberapa kali tidak menghapuskan had ini.`,
        },
        { h2: "Perkara lain yang ingin dilihat oleh pihak berkuasa sempadan" },
        {
          ul: [
            `Pasport yang masih sah sekurang-kurangnya ${F.passportValidityMonths} bulan selepas tarikh anda meninggalkan New Zealand.`,
            `Bukti perjalanan seterusnya.`,
            `Dana yang mencukupi untuk tempoh tinggal: kira-kira ${F.fundsPerMonth} sebulan, atau ${F.fundsPerMonthPrepaid} jika penginapan telah dibayar.`,
          ],
        },
        {
          note: `Tempoh sah pasport dikira dari tarikh keberangkatan yang dirancang, bukan dari tarikh kemasukan.`,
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
      slug: "bekerja-dan-belajar",
      enSlug: "work-and-study",
      nav: "Bekerja dan belajar",
      title: `Bolehkah anda bekerja dengan NZeTA? Tidak. Belajar sehingga ${F.studyMonthsInTwelveMonths} bulan`,
      description: `Tempoh tinggal sebagai pelawat membenarkan kursus sehingga ${F.studyMonthsInTwelveMonths} bulan. Bekerja tidak dibenarkan, dan maksud "bekerja" lebih luas daripada yang disangka ramai.`,
      blocks: [
        {
          p: `NZeTA membawa anda masuk ke New Zealand sebagai pelawat. Syarat tempoh tinggal pelawat yang menentukan apa yang boleh anda lakukan di sana, dan syarat itu agak ketat.`,
        },
        { h2: "Bekerja tidak dibenarkan" },
        {
          p: `Peraturan ini terpakai walaupun kerja itu singkat, kelihatan tidak berbayar atau dibayar oleh majikan di luar New Zealand. Jika memperoleh pendapatan merupakan sebahagian daripada tujuan perjalanan, anda memerlukan visa kerja.`,
        },
        { h2: `Belajar sehingga ${F.studyMonthsInTwelveMonths} bulan` },
        {
          p: `Kursus jangka pendek dibenarkan. Hadnya ialah ${F.studyMonthsInTwelveMonths} bulan pengajian dalam tempoh 12 bulan. Program yang lebih panjang memerlukan visa pelajar, dan pendaftaran yang telah dibuat tidak mengubah keperluan ini.`,
        },
        {
          ul: [
            `Menghadiri persidangan biasanya tidak menjadi masalah, tetapi berucap di persidangan itu dengan bayaran adalah perkara yang berbeza.`,
            `Kerja sukarela boleh dianggap sebagai bekerja jika ia menggantikan jawatan berbayar.`,
            `Bekerja dari jauh untuk majikan asing tidak semestinya dibenarkan secara automatik.`,
          ],
        },
        {
          note: `Jika anda tidak pasti, tanyakan kepada Immigration New Zealand sebelum perjalanan. Ditolak masuk di sempadan jauh lebih mahal daripada bertanya terlebih dahulu.`,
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
      slug: "cara-memohon",
      enSlug: "how-to-apply",
      nav: "Cara memohon",
      title: "Cara dan tempat memohon NZeTA",
      description: `Permohonan dibuat melalui aplikasi rasmi atau laman web rasmi New Zealand. Keputusan biasanya diterima dalam tempoh ${DECISION}.`,
      blocks: [
        {
          p: `Hanya terdapat dua cara rasmi: aplikasi Immigration New Zealand dan laman webnya. Selain itu, semuanya ialah perantara. Brunei tersenarai dalam senarai negara pengecualian visa tanpa sebarang syarat tambahan, jadi pemegang pasport Brunei memohon NZeTA, bukan visa pelawat. Perkara yang sama terpakai kepada pemegang pasport Malaysia.`,
        },
        { h2: "Perkara yang perlu disediakan" },
        {
          ul: [
            `Pasport yang benar-benar akan anda gunakan untuk perjalanan.`,
            `Kaedah pembayaran untuk ${F.totalApp} (aplikasi) atau ${F.totalWeb} (laman web).`,
            `Alamat e-mel yang boleh anda akses semasa dalam perjalanan.`,
          ],
        },
        { h2: "Masa memohon" },
        {
          p: `Keputusan biasanya diterima dalam tempoh ${DECISION}, tetapi boleh mengambil masa lebih lama. Jangan memohon pada hari penerbangan. Syarikat penerbangan menyemak status kebenaran semasa daftar masuk.`,
        },
        {
          note: `Masukkan nama, nombor pasport dan tarikh lahir tepat seperti yang tertera dalam pasport. Ketidakpadanan maklumat ialah punca paling biasa masalah semasa menaiki pesawat.`,
        },
        {
          source: {
            label: "Immigration New Zealand — Visa waiver countries and territories",
            url: WAIVER_LIST_URL,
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
      slug: "pengisytiharan-ketibaan",
      enSlug: "traveller-declaration",
      nav: "Pengisytiharan ketibaan",
      title: "New Zealand Traveller Declaration: wajib, percuma dan digital",
      description: `Selain NZeTA, semua pengembara wajib mengisi pengisytiharan ketibaan. Ia percuma dan boleh diisi mulai ${F.nztdHoursBefore} jam sebelum berlepas.`,
      blocks: [
        {
          p: `NZeTA bukan satu-satunya dokumen. Sebelum tiba, semua pengembara wajib mengisi New Zealand Traveller Declaration (NZTD), termasuk kanak-kanak.`,
        },
        { h2: "Percuma dan berasingan daripada NZeTA" },
        {
          p: `Pengisytiharan ini tidak dikenakan sebarang bayaran. Ia boleh dihantar mulai ${F.nztdHoursBefore} jam sebelum berlepas dan menggantikan kad kertas yang digunakan sebelum ini.`,
        },
        { h2: "Mengapa ia penting" },
        {
          p: `Dalam pengisytiharan ini, anda antara lain menyatakan makanan, produk tumbuhan atau produk haiwan yang dibawa. Maklumat yang salah atau tidak diisytiharkan dikenakan tindakan di bawah peraturan biosekuriti, dan setiap pelanggaran dikenakan denda serta-merta sebanyak ${F.biosecurityInstantFine}.`,
        },
        {
          note: `Isi pengisytiharan sebelum penerbangan, bukan di dalam pesawat. Tanpa sambungan internet, keadaan boleh menjadi kelam-kabut tanpa sebab.`,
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
      slug: "biosekuriti",
      enSlug: "biosecurity",
      nav: "Biosekuriti",
      title: `Biosekuriti di New Zealand: denda ${F.biosecurityInstantFine} serta-merta bagi pengisytiharan yang salah`,
      description: `New Zealand mengawal makanan dan produk semula jadi dengan ketat. Barang yang tidak diisytiharkan boleh menyebabkan denda ${F.biosecurityInstantFine}, walaupun tanpa niat.`,
      blocks: [
        {
          p: `New Zealand ialah negara kepulauan yang sektor pertaniannya bergantung pada ketiadaan perosak tertentu. Oleh itu, pemeriksaan semasa ketibaan sangat ketat dan benar-benar dikuatkuasakan.`,
        },
        { h2: "Denda dikenakan serta-merta" },
        {
          ul: [
            `Barang berisiko yang tidak diisytiharkan: denda serta-merta ${F.biosecurityInstantFine}.`,
            `Kes yang lebih serius: sehingga ${F.biosecurityMaxFine} atau penjara sehingga ${F.biosecurityMaxPrisonYears} tahun.`,
            `Terlupa bukan alasan. Yang diambil kira ialah sama ada barang itu diisytiharkan atau tidak.`,
          ],
        },
        { h2: "Barang yang kerap menimbulkan masalah" },
        {
          p: `Buah-buahan dari pesawat, kacang dan buah kering dalam bagasi tangan, madu, produk daging, kasut mendaki yang masih bertanah dan cenderamata kayu. Jika ragu-ragu, isytiharkan. Membuat pengisytiharan tidak dikenakan bayaran, dan paling teruk pun barang itu hanya akan dirampas.`,
        },
        {
          note: `Tong sampah khas biosekuriti disediakan sebelum kawasan pemeriksaan. Membuang barang di situ tidak dikenakan bayaran, tetapi menyimpannya tanpa mengisytiharkannya boleh mendatangkan kos yang tinggi.`,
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
      slug: "tempoh-pemprosesan",
      enSlug: "processing-time",
      nav: "Tempoh pemprosesan",
      title: `Berapa lama untuk mendapatkan NZeTA? Rancang untuk ${DECISION}`,
      description: `Kebanyakan permohonan diputuskan dalam beberapa minit. Namun, Immigration New Zealand menyatakan ${DECISION} sebagai anggaran, dan anda harus merancang berdasarkan tempoh itu.`,
      blocks: [
        {
          p: `Maklumat rasmi menyatakan keputusan dibuat dalam tempoh sehingga ${DECISION}. Dalam praktiknya, sebahagian besar permohonan diluluskan secara automatik dalam beberapa minit. Namun, jangan merancang berdasarkan andaian itu.`,
        },
        { h2: "Perkara yang melambatkan keputusan" },
        {
          ul: [
            `Rekod jenayah yang diisytiharkan atau pengusiran sebelum ini.`,
            `Maklumat yang tidak sepadan sepenuhnya dengan pasport.`,
            `Gambar yang tidak dapat diproses.`,
            `Permohonan yang dibuat menjelang musim cuti, ketika ramai orang memohon serentak.`,
          ],
        },
        { h2: "Bila perlu memohon" },
        {
          p: `Sebaik sahaja perjalanan anda disahkan, dan sebelum anda membuat tempahan yang tidak boleh dikembalikan wangnya. Syarikat penerbangan menyemak kebenaran secara elektronik semasa daftar masuk. Selagi keputusan belum diterima, anda tidak boleh terbang.`,
        },
        {
          note: `Tiada saluran rasmi yang menawarkan pemprosesan segera berbayar. Penyedia yang menjanjikan pemprosesan lebih cepat dengan bayaran tambahan tidak dapat mengubah giliran permohonan.`,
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
      slug: "tempoh-sah",
      enSlug: "validity",
      nav: "Tempoh sah",
      title: `Berapa lama NZeTA sah? ${F.validYears} tahun, kemasukan berulang kali`,
      description: `NZeTA yang diluluskan sah selama ${F.validYears} tahun dari tarikh dikeluarkan, atau sehingga pasport anda tamat tempoh, mengikut mana-mana yang lebih awal.`,
      blocks: [
        {
          p: `NZeTA yang diluluskan sah selama ${F.validYears} tahun dari tarikh dikeluarkan, atau sehingga pasport yang dipautkan kepadanya tamat tempoh. Tarikh yang lebih awal antara kedua-duanya yang terpakai.`,
        },
        { h2: "Kemasukan berulang kali" },
        {
          p: `Dalam tempoh ini, anda boleh masuk ke New Zealand seberapa kerap yang anda mahu. Setiap tempoh tinggal tertakluk kepada had tempoh tinggal yang dibenarkan, dan setiap kemasukan diputuskan semula oleh pihak berkuasa sempadan.`,
        },
        { h2: "Pasport baharu bermakna NZeTA baharu" },
        {
          p: `Kebenaran ini terikat kepada pasport yang digunakan semasa memohon. Jika anda memperbaharui pasport, menukar nama atau melancong dengan pasport kewarganegaraan lain, anda perlu memohon semula. Kebenaran tidak boleh dipindahkan.`,
        },
        { h2: "Penumpang kapal persiaran" },
        {
          p: `Penumpang kapal persiaran memerlukan NZeTA tanpa mengira kewarganegaraan, dan tempoh sah yang sama terpakai. Jika pelayaran anda hampir dengan tarikh tamat tempoh, semak perkara ini sebelum belayar.`,
        },
        {
          note: `Tarikh tamat tempoh dikira dari tarikh dikeluarkan, bukan dari tarikh perjalanan anda. NZeTA yang anda mohon dua tahun lalu untuk percutian lain mungkin baru sahaja tamat tempoh.`,
        },
      ],
    },
    {
      slug: "transit-auckland",
      enSlug: "transit",
      nav: "Transit di Auckland",
      title: "Adakah anda memerlukan NZeTA hanya untuk transit di Auckland?",
      description:
        "Dalam kebanyakan kes, ya. Keperluan kebenaran paling kerap terlepas pandang semasa transit, walaupun anda tidak pernah keluar dari bangunan terminal.",
      blocks: [
        {
          p: `Dalam kebanyakan kes, ya. Transit ialah keperluan yang paling kerap terlepas pandang, kerana di banyak negara, menukar penerbangan tidak memerlukan apa-apa. New Zealand bukan salah satu daripadanya: kebanyakan penumpang yang menukar penerbangan di Lapangan Terbang Antarabangsa Auckland memerlukan NZeTA.`,
        },
        { h2: "Mengapa perkara ini kerap menjadi masalah" },
        {
          ul: [
            `Anda tidak masuk ke negara itu, jadi ia tidak terasa seperti sesuatu yang memerlukan kebenaran.`,
            `Pemeriksaan dibuat di lapangan terbang berlepas, bukan semasa tiba.`,
            `Tanpa kebenaran, syarikat penerbangan akan menolak untuk membawa anda. Perjalanan berakhir sebelum bermula.`,
          ],
        },
        { h2: "Apa yang perlu dilakukan" },
        {
          p: `Mohon NZeTA sebelum berlepas, sama seperti pengembara lain: ${F.feeApp} melalui aplikasi rasmi atau ${F.feeWeb} melalui laman web, dan peruntukkan ${DECISION} yang biasanya diperlukan untuk mendapat keputusan.`,
        },
        {
          note: `Jika jadual perjalanan anda berubah dan transit itu menjadi persinggahan yang lebih lama di luar lapangan terbang, anda bukan lagi penumpang transit tetapi pelawat, dan syarat tempoh tinggal pelawat akan terpakai.`,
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
      slug: "soalan-lazim",
      enSlug: "faq",
      nav: "Soalan lazim",
      title: "NZeTA: soalan lazim",
      description:
        "Jawapan ringkas kepada soalan yang paling kerap ditanya tentang kebenaran perjalanan New Zealand.",
      blocks: [
        { h2: "Adakah pemegang pasport Brunei memerlukan visa untuk ke New Zealand?" },
        {
          p: `Tidak. Brunei tersenarai dalam senarai negara pengecualian visa Immigration New Zealand tanpa sebarang syarat tambahan. Untuk lawatan, anda memerlukan NZeTA, bukan visa. Malaysia juga tersenarai tanpa syarat, jadi perkara yang sama terpakai kepada pemegang pasport Malaysia.`,
        },
        {
          source: {
            label: "Immigration New Zealand — Visa waiver countries and territories",
            url: WAIVER_LIST_URL,
          },
        },
        { h2: `Adakah NZeTA benar-benar berharga ${F.totalApp}?` },
        {
          p: `Yuran permohonan ialah ${F.feeApp} melalui aplikasi atau ${F.feeWeb} melalui pelayar web, dan levi ${F.ivl} dikutip dalam bayaran yang sama. Secara keseluruhan, kebanyakan pengembara membayar antara ${F.totalApp} dan ${F.totalWeb}.`,
        },
        { h2: "Adakah aplikasi benar-benar lebih murah daripada laman web?" },
        { p: `Ya. ${F.feeApp} berbanding ${F.feeWeb}, untuk kebenaran yang sama sepenuhnya.` },
        { h2: "Adakah kanak-kanak memerlukan NZeTA sendiri?" },
        {
          p: `Ya. Setiap pengembara memerlukan kebenaran sendiri, termasuk bayi, masing-masing berdasarkan pasport sendiri.`,
        },
        { h2: "Adakah saya memerlukan NZeTA hanya untuk transit?" },
        {
          p: `Kebanyakan penumpang yang menukar penerbangan di Auckland memerlukannya, walaupun tidak keluar dari lapangan terbang.`,
        },
        { h2: "Saya mempunyai pasport baharu. Adakah NZeTA saya masih sah?" },
        { p: `Tidak. Ia terikat kepada pasport lama. Mohon semula dengan pasport baharu anda.` },
        { h2: "Adakah NZeTA menjamin kemasukan ke negara itu?" },
        {
          p: `Tidak. Ia membenarkan anda tiba. Keputusan kemasukan dibuat oleh pihak berkuasa sempadan semasa ketibaan.`,
        },
        { h2: "Bolehkah saya bekerja di New Zealand dengan NZeTA?" },
        {
          p: `Tidak. Lawatan perniagaan seperti mesyuarat dan persidangan dibenarkan, tetapi bekerja dengan majikan New Zealand tidak dibenarkan.`,
        },
        { h2: "Berapa lama saya boleh tinggal?" },
        {
          p: `Dengan pasport Brunei, sehingga ${F.stayMonths} bulan bagi setiap kemasukan, dan tidak lebih daripada ${F.stayMaxInTwelveMonths} bulan dalam tempoh 12 bulan. Tempoh enam bulan bagi setiap kemasukan yang sering disebut hanya terpakai kepada pasport British.`,
        },
      ],
    },
    {
      slug: "kebenaran-perjalanan-mana",
      enSlug: "travel-authorisations-compared",
      nav: "Kebenaran mana yang diperlukan?",
      title: "NZeTA, eVisitor, K-ETA, ESTA: kebenaran perjalanan mana yang anda perlukan dan untuk ke mana?",
      description:
        "Nama yang hampir sama, peraturan yang sangat berbeza. Sistem mana untuk destinasi mana, dan kekeliruan yang benar-benar merugikan wang.",
      blocks: [
        {
          p: `Dari luar, kebenaran perjalanan elektronik kelihatan seolah-olah boleh ditukar ganti. Hakikatnya tidak. Setiap negara mengendalikan sistemnya sendiri, dengan senarai kelayakan, harga dan pandangan tersendiri tentang apa sebenarnya dokumen itu: sebahagiannya visa, manakala sebahagian lagi dengan jelas bukan visa.`,
        },
        {
          p: `Halaman ini ialah peta untuk membezakan setiap satu. Bagi New Zealand, sistemnya ialah NZeTA, dengan kos keseluruhan ${F.totalApp} (yuran permohonan ${F.feeApp} ditambah levi ${F.ivl}).`,
        },
        {
          note: `Satu peraturan terpakai di mana-mana: mohon di laman kerajaan itu sendiri, dan tiada ejen yang dapat mempercepatkan keputusan. Laman yang mengenakan bayaran beberapa kali ganda yuran rasmi hanya mengisi borang yang sama bagi pihak anda.`,
        },
        { h2: "New Zealand: NZeTA" },
        {
          p: `Bagi pemegang pasport Brunei: NZeTA, bukan visa. Brunei tersenarai dalam senarai negara pengecualian visa tanpa sebarang syarat tambahan, begitu juga Malaysia. Kos keseluruhan ${F.totalApp} (yuran permohonan ${F.feeApp} ditambah levi ${F.ivl}) dan sah selama ${F.validYears} tahun. Ia bukan visa.`,
        },
        { h2: "Australia: eVisitor atau ETA" },
        {
          p: `Australia menggunakan dua sistem bergantung pada pasport. eVisitor (subclass 651) ialah visa dan percuma. ETA (subclass 601) ialah alternatif berbayar dan dimohon melalui aplikasi rasmi.`,
        },
        { h2: "Korea Selatan: K-ETA" },
        {
          p: `⚠️ Banyak kewarganegaraan dikecualikan sementara daripada K-ETA pada masa ini, jadi soalan pertama ialah sama ada anda memerlukannya sama sekali, bukan cara memohonnya.`,
        },
        { h2: "United Kingdom: ETA" },
        {
          p: `Meliputi lawatan sehingga 6 bulan ke United Kingdom, Jersey, Guernsey dan Isle of Man. GOV.UK menyatakan kosnya sebanyak £20. Permohonan dibuat melalui perkhidmatan rasmi.`,
        },
        {
          source: {
            label: "GOV.UK — Apply for an electronic travel authorisation (ETA)",
            url: "https://www.gov.uk/guidance/apply-for-an-electronic-travel-authorisation-eta",
          },
        },
        { h2: "Amerika Syarikat: ESTA, dan Kanada: eTA" },
        {
          p: `Kedua-dua negara mengendalikan sistem yang setara untuk pengembara pengecualian visa. Kami tidak menyatakan yuran mereka di sini kerana kami tidak dapat mengesahkan jumlah terkini dengan sumber rasmi semasa menulis halaman ini, dan harga yang sudah lapuk lebih buruk daripada tiada harga langsung. Semak terus di laman rasmi, dan hanya di laman rasmi.`,
        },
        {
          ul: [
            "Amerika Syarikat: esta.cbp.dhs.gov",
            "Kanada: canada.ca (Immigration, Refugees and Citizenship Canada)",
          ],
        },
        { h2: "Kekeliruan yang benar-benar merugikan wang" },
        {
          ul: [
            `Menganggap satu kebenaran meliputi perjalanan ke beberapa negara. Setiap destinasi adalah berasingan, termasuk persinggahan yang memerlukan anda keluar dari lapangan terbang.`,
            `Menganggap ia ialah visa. Sebahagiannya visa dan sebahagiannya bukan, dan perbezaan itu menentukan apa yang boleh anda lakukan di destinasi.`,
            `Menganggap harga yang dipaparkan ialah harga akhir. Beberapa sistem mengenakan levi berasingan atau jumlah berbeza mengikut cara permohonan dibuat.`,
            `Memohon melalui perantara berbayar dengan anggapan ia lebih cepat. Borangnya sama dan keputusannya juga sama.`,
          ],
        },
        { h2: "Semak pasport anda sendiri, bukan ringkasan" },
        {
          p: `Senarai kelayakan boleh berubah, dan pemegang dua pasport sering mendapat dua jawapan yang berbeza. Setiap sistem di atas menyediakan alat semakan rasmi. Gunakannya untuk pasport yang benar-benar akan anda gunakan untuk perjalanan.`,
        },
      ],
    },
    // 入国後の実用ページ（ms-practical.ts）
    ...MS_PRACTICAL,
  ],
};
