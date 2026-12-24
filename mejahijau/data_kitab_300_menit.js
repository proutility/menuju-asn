// =========================================================================
// MODUL KHUSUS: 300 MENIT BELAJAR MEMBACA KITAB GUNDUL (METODE AS-SHAFF & AL-MAHIR)
// Materi Lengkap Bab 1–6 + Audio Pelafalan Arab (TTS) + 30 Soal Pilihan Ganda
// =========================================================================

window.DATA_KITAB_300_MENIT = [
  {
    id: 'k300_bab1',
    urutan: 1,
    badge: 'STRUKTUR KALIMAT • CIRI ISIM • MA\'RIFAT VS NAKIROH',
    title: 'Bab 1. Struktur Kalimat Arab & Mengenal Isim',
    materi: `
      <div class="k300-callout">
        <strong>Kunci Dasar Kitab Gundul:</strong> Setiap kata dalam Bahasa Arab hanya terbagi menjadi 3 jenis: <b>Isim (الِاسْمُ)</b>, <b>Fi'il (الْفِعْلُ)</b>, dan <b>Huruf (الْحَرْفُ)</b>. Langkah pertama membaca kitab gundul adalah membedakan ketiganya.
      </div>
      <h4>1. Tiga Struktur Kalimat dalam Bahasa Arab</h4>
      <ul>
        <li><b>Isim (الِاسْمُ / Kata Benda):</b> Menunjukkan nama orang, hewan, tumbuhan, benda mati, tempat, waktu, atau kata sifat yang <b>tidak terikat waktu</b>. Contoh: <i>مَسْجِدٌ</i> (masjid), <i>الْمَسْجِدُ</i> (masjid itu).</li>
        <li><b>Fi'il (الْفِعْلُ / Kata Kerja):</b> Menunjukkan perbuatan yang <b>terikat waktu</b> (lampau, sedang, atau akan datang). Contoh: <i>قَرَأَ – يَقْرَأُ</i> (telah/sedang membaca).</li>
        <li><b>Huruf (الْحَرْفُ / Kata Bantu):</b> Kata yang belum sempurna maknanya sebelum bersambung dengan Isim atau Fi'il. Contoh: <i>فِي</i> (di dalam), <i>عَلَى</i> (di atas).</li>
      </ul>
      <h4>2. Ciri-Ciri Utama Isim</h4>
      <p>Suatu kata dipastikan sebagai <b>Isim</b> apabila memiliki salah satu dari dua tanda utama: diawali <b>Al (ال)</b> ATAU diakhiri <b>Tanwin (ـً / ـٍ / ـٌ)</b>.</p>
      <h4>3. Jenis Isim: Ma'rifat vs Nakiroh</h4>
      <table class="k300-table">
        <tr><th>Jenis Isim</th><th>Ciri Utama</th><th>Contoh</th><th>Pelafalan</th></tr>
        <tr><td><b>Ma'rifat (م)</b></td><td>Berawalan <b>Al (ال)</b> dan <b>tidak bertanwin</b> (makna sudah jelas/khusus)</td><td class="k300-arab">الْمَسْجِدُ / الْعَادِلُ / الْمَاهِرُ</td><td><button class="k300-voice" onclick="window.speakArabic300('الْمَسْجِدُ، الْعَادِلُ، الْمَاهِرُ', this)">🔊 Dengarkan</button></td></tr>
        <tr><td><b>Nakiroh (ن)</b></td><td>Tanpa Al (ال), diakhiri <b>Tanwin</b> (makna masih umum)</td><td class="k300-arab">مَسْجِدٌ / عَادِلٌ / مَاهِرٌ</td><td><button class="k300-voice" onclick="window.speakArabic300('مَسْجِدٌ، عَادِلٌ، مَاهِرٌ', this)">🔊 Dengarkan</button></td></tr>
      </table>
    `,
    questions: [
      {
        no: 1,
        stem: 'Perhatikan kata <span class="k300-arab-inline">الْمَسْجِدُ</span> dalam kalimat Arab. Ditinjau dari struktur kalimat dan jenisnya, kata tersebut termasuk...',
        arabAudio: 'الْمَسْجِدُ',
        options: {
          A: 'Fi\'il Madhi karena menunjukkan tempat beribadah umat Islam.',
          B: 'Isim Ma\'rifat karena diawali Al (ال) dan tidak bertanwin.',
          C: 'Isim Nakiroh karena dapat berdiri sendiri tanpa didahului huruf.',
          D: 'Huruf Jer karena berada di awal susunan kalimat Arab.',
          E: 'Fi\'il Mudhori karena memiliki arti yang terikat dengan waktu.'
        },
        correct: 'B',
        analysis: 'Kata yang diawali Al (ال) dan tidak bertanwin merupakan ciri khas <b>Isim Ma\'rifat (م)</b> yang maknanya sudah tertentu/jelas.'
      },
      {
        no: 2,
        stem: 'Manakah di antara kelompok kata berikut yang seluruhnya merupakan <b>Isim Nakiroh (ن)</b>?',
        arabAudio: 'بَيْتٌ، رَسُولٌ، مَدْرَسَةٌ',
        options: {
          A: 'فِي، عَلَى، مِنْ',
          B: 'قَرَأَ، يَقْرَأُ، كَتَبَ',
          C: 'الْكِتَابُ، الْمَدْرَسَةُ، النُّورُ',
          D: 'بَيْتٌ، رَسُولٌ، مَدْرَسَةٌ',
          E: 'إِنَّ، أَنَّ، لَكِنَّ'
        },
        correct: 'D',
        analysis: '<b>بَيْتٌ، رَسُولٌ، مَدْرَسَةٌ</b> semuanya tidak berawalan Al dan berakhiran tanwin, sehingga dikategorikan sebagai Isim Nakiroh (ن).'
      },
      {
        no: 3,
        stem: 'Dalam penggalan kalimat <span class="k300-arab-inline">قَرَأَ الطَّالِبُ فِي الْمَسْجِدِ</span>, kata yang berkedudukan sebagai <b>Fi\'il (kata kerja)</b> adalah...',
        arabAudio: 'قَرَأَ الطَّالِبُ فِي الْمَسْجِدِ',
        options: {
          A: 'قَرَأَ (telah membaca)',
          B: 'الطَّالِبُ (pelajar itu)',
          C: 'فِي (di dalam)',
          D: 'الْمَسْجِدِ (masjid)',
          E: 'فِي الْمَسْجِدِ (di dalam masjid)'
        },
        correct: 'A',
        analysis: '<b>قَرَأَ</b> berarti "telah membaca" (terikat waktu lampau) sehingga merupakan <b>Fi\'il</b>. Sedangkan الطَّالِبُ dan الْمَسْجِدِ adalah Isim, dan فِي adalah Huruf.'
      },
      {
        no: 4,
        stem: 'Kata <span class="k300-arab-inline">عَلَى</span> dan <span class="k300-arab-inline">فِي</span> diklasifikasikan sebagai <b>Huruf (الْحَرْفُ)</b> karena...',
        arabAudio: 'فِي، عَلَى',
        options: {
          A: 'Selalu diakhiri dengan harakat dhommahtain.',
          B: 'Menunjukkan perbuatan yang terjadi pada masa lampau.',
          C: 'Selalu menerima awalan Al (ال) di depan katanya.',
          D: 'Maknanya belum sempurna sebelum bersambung dengan Isim atau Fi\'il.',
          E: 'Menunjukkan nama benda mati yang tidak terikat waktu.'
        },
        correct: 'D',
        analysis: 'Huruf (الحرف) adalah kata bantu yang belum dapat dipahami maknanya secara utuh kecuali jika dibarengi dengan Isim atau Fi\'il.'
      },
      {
        no: 5,
        stem: 'Mengapa sebuah Isim tidak boleh sekaligus memiliki awalan <b>Al (ال)</b> dan akhiran <b>Tanwin</b> pada saat bersamaan?',
        arabAudio: 'اَلْعِلْمُ نُورٌ',
        options: {
          A: 'Karena Al hanya boleh masuk pada kata kerja (Fi\'il).',
          B: 'Karena Al adalah tanda Ma\'rifat (jelas), sedangkan Tanwin adalah tanda Nakiroh (umum).',
          C: 'Karena Tanwin hanya berlaku apabila kata tersebut didahului Huruf Qosam.',
          D: 'Karena semua kata yang berawalan Al wajib dibaca sukun di akhirnya.',
          E: 'Karena Tanwin hanya digunakan untuk kata kerja yang terikat waktu.'
        },
        correct: 'B',
        analysis: 'Al (ال) dan Tanwin saling meniadakan: ada <b>Al</b> berarti <b>Ma\'rifat</b> (tanpa tanwin), tanpa Al berarti <b>Nakiroh</b> (bertanwin).'
      }
    ]
  },
  {
    id: 'k300_bab2',
    urutan: 2,
    badge: 'ROFA\' • 6 AMIL NASHOB • HURUF JER, DHOROF & QOSAM',
    title: 'Bab 2. Hukum Bacaan Isim & Pengaruh Amil',
    materi: `
      <div class="k300-callout">
        <strong>Rumus Emas Harakat Akhir Isim:</strong><br>
        • <b>Rofa'</b> (Dhomah / Dhomatain) = <b>Tanpa Amil</b><br>
        • <span style="color:#dc2626; font-weight:800;">Nashob</span> (Fathah / Fathatain) = Didahului <b>Amil Nashob</b><br>
        • <span style="color:#16a34a; font-weight:800;">Jer</span> (Kasroh / Kasrotain) = Didahului <b>Huruf Jer / Dhorof / Qosam</b>
      </div>
      <h4>1. Enam Amil Nashob (Wajib Hafal — Warna Merah)</h4>
      <div class="k300-box-arab">
        <span style="color:#dc2626;">إِنَّ &nbsp;•&nbsp; أَنَّ &nbsp;•&nbsp; كَأَنَّ &nbsp;•&nbsp; لَكِنَّ &nbsp;•&nbsp; لَعَلَّ &nbsp;•&nbsp; لَيْتَ</span>
        <button class="k300-voice" onclick="window.speakArabic300('إِنَّ، أَنَّ، كَأَنَّ، لَكِنَّ، لَعَلَّ، لَيْتَ', this)">🔊 Hafalkan</button>
      </div>
      <p>Contoh: <span class="k300-arab-inline"><span style="color:#dc2626;">إِنَّ</span> الْأُسْتَاذَ</span> / <span class="k300-arab-inline"><span style="color:#dc2626;">لَكِنَّ</span> مَدْرَسَةً</span> <button class="k300-voice" onclick="window.speakArabic300('إِنَّ الْأُسْتَاذَ، لَكِنَّ مَدْرَسَةً', this)">🔊</button></p>
      <h4>2. Amil Jer (Wajib Hafal — Warna Hijau)</h4>
      <ul>
        <li><b>Huruf Jer:</b> <span style="color:#16a34a; font-weight:700;">مِنْ، إِلَى، عَنْ، عَلَى، فِي، بِـ، كَـ، لِـ، رُبَّ، مُذْ، مُنْذُ، خَلَا، عَدَا، حَاشَا، حَتَّى</span> <button class="k300-voice" onclick="window.speakArabic300('مِنْ، إِلَى، عَنْ، عَلَى، فِي، رُبَّ، حَتَّى', this)">🔊</button></li>
        <li><b>Dhorof (Keterangan Tempat/Waktu):</b> <span style="color:#16a34a; font-weight:700;">أَمَامَ، وَرَاءَ، جَانِبَ، حَوْلَ، فَوْقَ، تَحْتَ، بَيْنَ، لَدُنْ، مَعَ، خَلْفَ، يَوْمَ، عِنْدَ، لَدَى، قَبْلَ، بَعْدَ</span> (normalnya berharakat fathah). <button class="k300-voice" onclick="window.speakArabic300('أَمَامَ الْمَسْجِدِ، تَحْتَ الشَّجَرَةِ، فَوْقَ السَّحَابِ', this)">🔊</button></li>
        <li><b>Huruf Qosam (Sumpah):</b> <span style="color:#16a34a; font-weight:700;">وَ، تَـ</span> — hanya masuk ke Isim Ma'rifat. Contoh: <span class="k300-arab-inline">وَالْعَصْرِ، تَاللَّهِ</span> <button class="k300-voice" onclick="window.speakArabic300('وَالْعَصْرِ، تَاللَّهِ', this)">🔊</button></li>
      </ul>
    `,
    questions: [
      {
        no: 6,
        stem: 'Bagaimana cara membaca yang tepat untuk tulisan gundul <span class="k300-arab-inline">لعل الساعة</span> ?',
        arabAudio: 'لَعَلَّ السَّاعَةَ',
        options: {
          A: 'La\'alla as-saa\'atu (Rofa\' karena di awal jumlah)',
          B: 'La\'alla as-saa\'ata (Nashob karena didahului Amil Nashob لَعَلَّ)',
          C: 'La\'alla as-saa\'ati (Jer karena kata sifat waktu)',
          D: 'La\'alla saa\'atin (Nakiroh bertanwin kasroh)',
          E: 'La\'alla as-saa\'atun (Ma\'rifat bertanwin dhommah)'
        },
        correct: 'B',
        analysis: '<b>لَعَلَّ</b> termasuk dalam 6 Amil Nashob (إِنَّ، أَنَّ، كَأَنَّ، لَكِنَّ، لَعَلَّ، لَيْتَ), sehingga Isim Ma\'rifat setelahnya dibaca Fathah (Nashob): <b>لَعَلَّ السَّاعَةَ</b>.'
      },
      {
        no: 7,
        stem: 'Bagaimana cara membaca yang tepat untuk ungkapan gundul <span class="k300-arab-inline">تحت الشجرة</span> ?',
        arabAudio: 'تَحْتَ الشَّجَرَةِ',
        options: {
          A: 'Tahta asy-syajaratu (Rofa\' karena subjek)',
          B: 'Tahta asy-syajarata (Nashob karena Dhorof)',
          C: 'Tahta asy-syajarati (Jer/Kasroh karena didahului Dhorof تَحْتَ)',
          D: 'Tahti asy-syajaratu (Dhorof selalu kasroh)',
          E: 'Tahtu asy-syajaratin (Isim Nakiroh bertanwin)'
        },
        correct: 'C',
        analysis: '<b>تَحْتَ</b> adalah Dhorof (Amil Jer) yang normalnya berharakat fathah, dan membuat Isim setelahnya dibaca Jer/Kasroh: <b>تَحْتَ الشَّجَرَةِ</b>.'
      },
      {
        no: 8,
        stem: 'Manakah di antara kata berikut yang merupakan <b>Amil Nashob</b>?',
        arabAudio: 'كَأَنَّ، لَيْتَ، إِنَّ',
        options: {
          A: 'مِنْ، إِلَى، فِي',
          B: 'أَمَامَ، خَلْفَ، عِنْدَ',
          C: 'إِنَّ، كَأَنَّ، لَيْتَ',
          D: 'وَ، تَـ (Huruf Qosam)',
          E: 'حَتَّى، رُبَّ، مُنْذُ'
        },
        correct: 'C',
        analysis: '6 Amil Nashob adalah: إِنَّ، أَنَّ، كَأَنَّ، لَكِنَّ، لَعَلَّ، لَيْتَ. Pilihan lain adalah Huruf Jer, Dhorof, dan Huruf Qosam.'
      },
      {
        no: 9,
        stem: 'Manakah ketentuan yang tepat mengenai <b>Huruf Qosam</b> (<span class="k300-arab-inline">وَ / تَـ</span>)?',
        arabAudio: 'وَالْعَصْرِ، تَاللَّهِ',
        options: {
          A: 'Menjadikan Isim setelahnya dibaca Nashob (Fathah).',
          B: 'Hanya berlaku pada Isim Nakiroh yang bertanwin.',
          C: 'Membuat Isim Ma\'rifat setelahnya dibaca Jer (Kasroh) dan tidak berlaku untuk Nakiroh.',
          D: 'Hanya boleh masuk pada kata kerja Fi\'il Madhi.',
          E: 'Sama fungsinya dengan 6 Amil Nashob.'
        },
        correct: 'C',
        analysis: 'Huruf Qosam (sumpah) termasuk Amil Jer yang menyebabkan Isim Ma\'rifat dibaca Kasroh (contoh: وَالْعَصْرِ، تَاللَّهِ) dan <b>tidak berlaku pada Isim Nakiroh</b>.'
      },
      {
        no: 10,
        stem: 'Pada kalimat gundul <span class="k300-arab-inline">من ماء</span>, bacaan yang tepat untuk kata kedua adalah...',
        arabAudio: 'مِنْ مَاءٍ',
        options: {
          A: 'Min maa-un (Rofa\' Dhommahtain)',
          B: 'Min maa-an (Nashob Fathatain)',
          C: 'Min maa-i (Kasroh tanpa tanwin)',
          D: 'Min maa-in (Jer Kasrotain karena Nakiroh didahului Huruf Jer مِنْ)',
          E: 'Min al-maa-i (Harus ditambah Al)'
        },
        correct: 'D',
        analysis: '<b>مِنْ</b> adalah Huruf Jer, sedangkan <b>مَاءٍ</b> adalah Isim Nakiroh (tanpa Al), sehingga dibaca Kasrotain: <b>مِنْ مَاءٍ</b>.'
      }
    ]
  },
  {
    id: 'k300_bab3',
    urutan: 3,
    badge: '5 RUMUS PENGGABUNGAN ISIM • NAKIROH SIFAT',
    title: 'Bab 3. Lima Rumus Penggabungan Isim (Rumus I–V)',
    materi: `
      <div class="k300-callout">
        <strong>Inti Membaca Susunan 2 Isim (Rumus I–V):</strong><br>
        • <b>Rumus I (م + ن):</b> Ma'rifat (sesuai Amil) + Nakiroh (<b>ROFA'</b>). Contoh: <span class="k300-arab-inline">إِنَّ اللَّهَ غَفُورٌ</span> <button class="k300-voice" onclick="window.speakArabic300('إِنَّ اللَّهَ غَفُورٌ', this)">🔊</button><br>
        • <b>Rumus II (ن + م):</b> Nakiroh (sesuai Amil, tanpa tanwin) + Ma'rifat (<b>JER</b>). Contoh: <span class="k300-arab-inline">فِي كِتَابِ الْأُسْتَاذِ</span> <button class="k300-voice" onclick="window.speakArabic300('فِي كِتَابِ الْأُسْتَاذِ', this)">🔊</button><br>
        • <b>Rumus III (م + م):</b> Ma'rifat (sesuai Amil) + Ma'rifat ke-2 (<b>SAMA</b>). Contoh: <span class="k300-arab-inline">إِنَّ الْكِتَابَ الْجَدِيدَ</span> <button class="k300-voice" onclick="window.speakArabic300('إِنَّ الْكِتَابَ الْجَدِيدَ', this)">🔊</button><br>
        • <b>Rumus IV (ن + ن):</b> Nakiroh ke-1 (sesuai Amil, <b>tanpa tanwin</b>) + Nakiroh ke-2 (<b>JER</b>). Contoh: <span class="k300-arab-inline">كِتَابُ تِلْمِيذٍ</span> <button class="k300-voice" onclick="window.speakArabic300('كِتَابُ تِلْمِيذٍ', this)">🔊</button><br>
        • <b>Rumus V (ن + ن ص):</b> Nakiroh ke-1 (sesuai Amil, <b>boleh tanwin</b>) + Nakiroh Sifat (<b>SAMA</b>). Contoh: <span class="k300-arab-inline">رَسُولٌ كَرِيمٌ</span> <button class="k300-voice" onclick="window.speakArabic300('رَسُولٌ كَرِيمٌ', this)">🔊</button>
      </div>
      <h4>Ciri-Ciri Nakiroh Sifat (ن ص) agar Tidak Tertukar Rumus IV &amp; V</h4>
      <table class="k300-table">
        <tr><th>No</th><th>Ciri Nakiroh Sifat</th><th>Contoh</th><th>Pelafalan</th></tr>
        <tr><td>1</td><td>Diawali <b>Mim (م)</b> atau Hamzah warna <b>(أ)</b></td><td class="k300-arab">مُؤْمِنٌ، مُسْلِمٌ، أَسْوَدُ، أَبْيَضُ</td><td><button class="k300-voice" onclick="window.speakArabic300('مُؤْمِنٌ، أَسْوَدُ', this)">🔊</button></td></tr>
        <tr><td>2</td><td>Huruf ke-2 berupa <b>Alif (ا)</b></td><td class="k300-arab">مَاهِرٌ، سَالِمٌ، عَادِلٌ</td><td><button class="k300-voice" onclick="window.speakArabic300('مَاهِرٌ، سَالِمٌ', this)">🔊</button></td></tr>
        <tr><td>3</td><td>Huruf ke-3 berupa <b>Wau (و)</b> atau <b>Ya' (ي)</b></td><td class="k300-arab">غَفُورٌ، صَبُورٌ، طَوِيلٌ، كَرِيمٌ</td><td><button class="k300-voice" onclick="window.speakArabic300('غَفُورٌ، طَوِيلٌ، كَرِيمٌ', this)">🔊</button></td></tr>
        <tr><td>4</td><td>Diakhiri <b>Ya' (ي)</b> atau <b>Ya'-Ta' (ية)</b></td><td class="k300-arab">إِسْلَامِيٌّ، إِسْلَامِيَّةٌ</td><td><button class="k300-voice" onclick="window.speakArabic300('إِسْلَامِيٌّ، إِسْلَامِيَّةٌ', this)">🔊</button></td></tr>
      </table>
    `,
    questions: [
      {
        no: 11,
        stem: 'Perhatikan tulisan gundul <span class="k300-arab-inline">إن سلامة الإنسان</span>. Dengan menerapkan Rumus II (ن + م), bacaan yang benar adalah...',
        arabAudio: 'إِنَّ سَلَامَةَ الْإِنْسَانِ',
        options: {
          A: 'Inna salaamatu al-insaanu',
          B: 'Inna salaamatan al-insaani',
          C: 'Inna salaamata al-insaani',
          D: 'Inna salaamati al-insaana',
          E: 'Inna salaamatin al-insaanu'
        },
        correct: 'C',
        analysis: 'سَلَامَةَ adalah Nakiroh setelah Amil Nashob إِنَّ (dibaca Fathah tanpa tanwin), dan الْإِنْسَانِ adalah Ma\'rifat setelah Nakiroh sehingga wajib dibaca Jer (Kasroh): <b>إِنَّ سَلَامَةَ الْإِنْسَانِ</b>.'
      },
      {
        no: 12,
        stem: 'Manakah bacaan yang tepat untuk <span class="k300-arab-inline">من الله العزيز الحميد</span> berdasarkan Rumus III (م + م)?',
        arabAudio: 'مِنَ اللَّهِ الْعَزِيزِ الْحَمِيدِ',
        options: {
          A: 'Minallaahi al-\'aziizu al-hamiidu',
          B: 'Minallaahi al-\'aziizi al-hamiidi',
          C: 'Minallaaha al-\'aziiza al-hamiida',
          D: 'Minallaahi al-\'aziiza al-hamiidu',
          E: 'Minallaahu al-\'aziizi al-hamiidi'
        },
        correct: 'B',
        analysis: 'Setelah Huruf Jer مِنْ, lafaz اللَّهِ dibaca Jer (Kasroh), maka Ma\'rifat berikutnya mengikuti SAMA (Jer semua): <b>مِنَ اللَّهِ الْعَزِيزِ الْحَمِيدِ</b>.'
      },
      {
        no: 13,
        stem: 'Pada ungkapan <span class="k300-arab-inline">في بيت تلميذ</span> (Rumus IV: ن + ن), mengapa kata <span class="k300-arab-inline">بيت</span> tidak boleh dibaca tanwin?',
        arabAudio: 'فِي بَيْتِ تِلْمِيذٍ',
        options: {
          A: 'Karena merupakan kata kerja Fi\'il Madhi.',
          B: 'Karena merupakan Nakiroh pertama dalam Rumus IV (Idhofah) yang tidak boleh bertanwin.',
          C: 'Karena termasuk kelompok nama perempuan Ghairu Munsharif.',
          D: 'Karena didahului oleh Amil Nashob.',
          E: 'Karena kata تِلْمِيذٍ merupakan Nakiroh Sifat.'
        },
        correct: 'B',
        analysis: 'Dalam Rumus IV (ن + ن), Nakiroh pertama dibaca sesuai Amil (di sini Jer karena فِي) <b>tanpa tanwin</b> (بَيْتِ), dan Nakiroh kedua wajib dibaca Jer bertanwin (تِلْمِيذٍ).'
      },
      {
        no: 14,
        stem: 'Perhatikan tulisan gundul <span class="k300-arab-inline">من شيطان رجيم</span>. Kata <span class="k300-arab-inline">رجيم</span> memiliki huruf Ya\' pada huruf ke-3 sehingga berlaku Rumus V (ن + ن ص). Bacaannya adalah...',
        arabAudio: 'مِنْ شَيْطَانٍ رَجِيمٍ',
        options: {
          A: 'Min syaithaanin rajiimun',
          B: 'Min syaithaani rajiimin',
          C: 'Min syaithaanan rajiiman',
          D: 'Min syaithaanin rajiimin',
          E: 'Min syaithaanun rajiimun'
        },
        correct: 'D',
        analysis: 'رَجِيمٍ adalah Nakiroh Sifat (huruf ke-3 berupa Ya\'), sehingga Nakiroh pertama boleh tanwin (شَيْطَانٍ karena Huruf Jer مِنْ) dan Nakiroh Sifat ikut SAMA: <b>مِنْ شَيْطَانٍ رَجِيمٍ</b>.'
      },
      {
        no: 15,
        stem: 'Manakah di bawah ini yang BUKAN termasuk ciri <b>Nakiroh Sifat (ن ص)</b>?',
        arabAudio: 'مُؤْمِنٌ، مَاهِرٌ، غَفُورٌ',
        options: {
          A: 'Diawali huruf Mim (م) seperti مُسْلِمٌ.',
          B: 'Alif pada huruf ke-2 seperti عَادِلٌ.',
          C: 'Wau atau Ya\' pada huruf ke-3 seperti صَبُورٌ dan قَصِيرٌ.',
          D: 'Diakhiri huruf Ya\'/Ya\'-Ta\' seperti إِسْلَامِيٌّ.',
          E: 'Berawalan Al (ال) dan tidak bertanwin seperti الْمَسْجِدُ.'
        },
        correct: 'E',
        analysis: 'Kata yang berawalan Al (ال) dan tidak bertanwin adalah Isim Ma\'rifat (م), bukan Nakiroh Sifat (ن ص).'
      }
    ]
  },
  {
    id: 'k300_bab4',
    urutan: 4,
    badge: 'ISIM KHUSUS • IBNUN/BINTUN • ABUN DKK (ASMAUL KHOMSAH)',
    title: 'Bab 4. Isim Khusus: Ibnun/Bintun & Abun dkk',
    materi: `
      <h4>1. Rumus Ibnun / Bintun (<span class="k300-arab-inline">ابْنٌ / بِنْتٌ</span>)</h4>
      <ul>
        <li><b>Jika setelah Nama Orang:</b> Harokat <i>Ibnun/Bintun</i> <b>mengikuti nama orang sebelumnya</b> (bila >1 suku kata seperti <i>عَبْدُ اللَّهِ</i>, ikuti suku kata pertama), sedangkan nama orang setelah <i>Ibnun/Bintun</i> <b>wajib JER</b>. Contoh: <span class="k300-arab-inline">مُحَمَّدُ بْنُ عَبَّاسٍ</span> / <span class="k300-arab-inline">إِنَّ عَبْدَ اللَّهِ بْنَ عَبَّاسٍ</span> <button class="k300-voice" onclick="window.speakArabic300('مُحَمَّدُ بْنُ عَبَّاسٍ، إِنَّ عَبْدَ اللَّهِ بْنَ عَبَّاسٍ', this)">🔊</button></li>
        <li><b>Jika setelah BUKAN Nama Orang:</b> <i>Ibnun/Bintun</i> <b>harus dibaca JER</b> (dan kata pertamanya tanpa tanwin). Contoh: <span class="k300-arab-inline">حَدِيثُ ابْنِ عَبَّاسٍ</span> <button class="k300-voice" onclick="window.speakArabic300('حَدِيثُ ابْنِ عَبَّاسٍ', this)">🔊</button></li>
      </ul>
      <h4>2. Rumus Abun dkk (<span class="k300-arab-inline">أَبٌ، أَخٌ، حَمٌ، ذُو، فُو</span>)</h4>
      <table class="k300-table">
        <tr><th>Keadaan</th><th>Huruf Tambahan</th><th>Contoh + Isim Setelahnya (Wajib JER)</th><th>Pelafalan</th></tr>
        <tr><td><b>Rofa'</b> (Tanpa Amil)</td><td>Tambah <b>Wau (و)</b></td><td class="k300-arab">أَبُو زَيْدٍ / ذُو مَالٍ</td><td><button class="k300-voice" onclick="window.speakArabic300('أَبُو زَيْدٍ، ذُو مَالٍ', this)">🔊</button></td></tr>
        <tr><td><b>Nashob</b> (Amil Nashob)</td><td>Tambah <span style="color:#dc2626; font-weight:800;">Alif (ا)</span></td><td class="k300-arab">إِنَّ أَبَا زَيْدٍ / إِنَّ ذَا مَالٍ</td><td><button class="k300-voice" onclick="window.speakArabic300('إِنَّ أَبَا زَيْدٍ، إِنَّ ذَا مَالٍ', this)">🔊</button></td></tr>
        <tr><td><b>Jer</b> (Amil Jer / setelah Ibnun)</td><td>Tambah <span style="color:#16a34a; font-weight:800;">Ya' (ي)</span></td><td class="k300-arab">مِنْ أَبِي زَيْدٍ / عَنْ ذِي مَالٍ</td><td><button class="k300-voice" onclick="window.speakArabic300('مِنْ أَبِي زَيْدٍ، عَنْ ذِي مَالٍ', this)">🔊</button></td></tr>
      </table>
    `,
    questions: [
      {
        no: 16,
        stem: 'Bagaimana bacaan yang benar untuk tulisan gundul <span class="k300-arab-inline">إن فاطمة بنت محمد</span> ?',
        arabAudio: 'إِنَّ فَاطِمَةَ بِنْتَ مُحَمَّدٍ',
        options: {
          A: 'Inna Faathimatu bintu Muhammadin',
          B: 'Inna Faathimata binta Muhammadin',
          C: 'Inna Faathimata binti Muhammadin',
          D: 'Inna Faathimati binti Muhammadun',
          E: 'Inna Faathimatan bintan Muhammadin'
        },
        correct: 'B',
        analysis: 'فَاطِمَةَ dibaca Nashob (Fathah tanpa tanwin) karena Amil Nashob إِنَّ, maka بِنْتَ mengikuti menjadi Nashob (Fathah), dan مُحَمَّدٍ setelah Bintun wajib Jer.'
      },
      {
        no: 17,
        stem: 'Manakah bacaan yang tepat untuk ungkapan <span class="k300-arab-inline">عن حديث ابن عباس</span> ?',
        arabAudio: 'عَنْ حَدِيثِ ابْنِ عَبَّاسٍ',
        options: {
          A: '\'An hadiitsun ibnu \'Abbaasin',
          B: '\'An hadiitsi ibni \'Abbaasin',
          C: '\'An hadiitsa ibna \'Abbaasin',
          D: '\'An hadiitsi ibnu \'Abbaasin',
          E: '\'An hadiitsin ibni \'Abbaasun'
        },
        correct: 'B',
        analysis: 'حَدِيثِ dibaca Jer (tanpa tanwin) karena عَنْ; karena حَدِيثِ adalah <b>bukan nama orang</b>, maka ابْنِ setelahnya wajib dibaca Jer, dan عَبَّاسٍ juga Jer.'
      },
      {
        no: 18,
        stem: 'Pada kalimat <span class="k300-arab-inline">إِنَّ أَخَا زَيْدٍ</span>, mengapa digunakan huruf <b>Alif (أَخَا)</b> bukan Wau (أَخُو)?',
        arabAudio: 'إِنَّ أَخَا زَيْدٍ',
        options: {
          A: 'Karena Abun dkk dalam keadaan Jer ditandai dengan tambahan Alif.',
          B: 'Karena Abun dkk dalam keadaan Nashob (setelah إِنَّ) ditandai dengan tambahan Alif.',
          C: 'Karena زَيْدٍ berstatus sebagai Isim Nakiroh Sifat.',
          D: 'Karena أَخٌ tidak termasuk kelompok Asmaul Khomsah.',
          E: 'Karena dalam keadaan Rofa\' Abun dkk wajib memakai Alif.'
        },
        correct: 'B',
        analysis: 'Abun dkk (أَبٌ، أَخٌ، حَمٌ، ذُو، فُو) dibaca Rofa\' dengan Wau (و), Nashob dengan <b>Alif (ا)</b>, dan Jer dengan Ya\' (ي).'
      },
      {
        no: 19,
        stem: 'Bagaimana bacaan yang tepat untuk rangkaian <span class="k300-arab-inline">من أبي هريرة</span> ?',
        arabAudio: 'مِنْ أَبِي هُرَيْرَةَ',
        options: {
          A: 'Min abuu Hurairata',
          B: 'Min abaa Hurairati',
          C: 'Min abii Hurairatin',
          D: 'Min abii Hurairata',
          E: 'Min abun Hurairatu'
        },
        correct: 'D',
        analysis: 'مِنْ adalah Huruf Jer sehingga أَبِي memakai Ya\' (Jer), dan هُرَيْرَةَ (nama orang berakhiran Ta\' Bulat/Ghairu Munsharif) tanda Jer-nya adalah <b>Fathah</b> tanpa tanwin.'
      },
      {
        no: 20,
        stem: 'Jika nama orang sebelum <span class="k300-arab-inline">بن</span> terdiri dari dua suku kata seperti <span class="k300-arab-inline">في بيت عبد الله بن عمر</span>, kata <span class="k300-arab-inline">بن</span> mengikuti harakat dari kata...',
        arabAudio: 'فِي بَيْتِ عَبْدِ اللَّهِ بْنِ عُمَرَ',
        options: {
          A: 'عَبْدِ (suku kata pertama dari nama orang tersebut, yakni Jer)',
          B: 'اللَّهِ saja tanpa melihat kata sebelumnya',
          C: 'عُمَرَ (nama orang yang terletak sesudah ibnun)',
          D: 'Selalu dibaca Rofa\' (بْنُ) dalam kondisi apa pun',
          E: 'Selalu dibaca Nashob (بْنَ) setelah dua suku kata'
        },
        correct: 'A',
        analysis: 'Jika nama orang terdiri dari lebih dari satu suku kata (seperti عَبْدُ اللَّهِ), maka Ibnun/Bintun mengikuti harakat <b>suku kata pertama (عَبْدِ)</b>.'
      }
    ]
  },
  {
    id: 'k300_bab5',
    urutan: 5,
    badge: 'GHAIRU MUNSHARIF (NAMA ORANG) • SANAD HADITS',
    title: 'Bab 5. Nama Orang (Tak Bertanwin/Kasroh) & Sanad Hadits',
    materi: `
      <h4>1. Rumus Nama Orang (Ghairu Munsharif — Tidak Boleh Tanwin &amp; Tidak Boleh Kasroh)</h4>
      <p>Untuk 8 kelompok nama ini: <b>Rofa' = Dhomah</b>, <b>Nashob = Fathah</b>, dan <b>Jer = Fathah</b> (bukan kasroh!).</p>
      <table class="k300-table">
        <tr><th>Kelompok</th><th>Contoh</th><th>Contoh Jer (Dibaca Fathah)</th><th>Pelafalan</th></tr>
        <tr><td>1. Nama Perempuan (Ta' Bulat / bukan)</td><td class="k300-arab">فَاطِمَةُ، خَدِيجَةُ، زَيْنَبُ</td><td class="k300-arab">مِنْ فَاطِمَةَ، عَنْ عَائِشَةَ</td><td><button class="k300-voice" onclick="window.speakArabic300('مِنْ فَاطِمَةَ، عَنْ عَائِشَةَ', this)">🔊</button></td></tr>
        <tr><td>2. Kota / Negara tanpa AL</td><td class="k300-arab">مَكَّةُ، مِصْرُ، بَغْدَادُ</td><td class="k300-arab">فِي مَكَّةَ، إِلَى مِصْرَ</td><td><button class="k300-voice" onclick="window.speakArabic300('فِي مَكَّةَ، إِلَى مِصْرَ', this)">🔊</button></td></tr>
        <tr><td>3. Nama Asing / Non-Arab</td><td class="k300-arab">مَرْيَمُ، فِرْعَوْنُ</td><td class="k300-arab">إِلَى فِرْعَوْنَ</td><td><button class="k300-voice" onclick="window.speakArabic300('إِلَى فِرْعَوْنَ', this)">🔊</button></td></tr>
        <tr><td>4. Nama diawali Hamzah</td><td class="k300-arab">إِبْرَاهِيمُ، إِسْمَاعِيلُ، إِسْحَاقُ</td><td class="k300-arab">عَنْ إِبْرَاهِيمَ</td><td><button class="k300-voice" onclick="window.speakArabic300('عَنْ إِبْرَاهِيمَ', this)">🔊</button></td></tr>
        <tr><td>5. Nama berpola Fi'il (أ/ي)</td><td class="k300-arab">أَحْمَدُ، يُوسُفُ، يَزِيدُ</td><td class="k300-arab">عَنْ أَحْمَدَ</td><td><button class="k300-voice" onclick="window.speakArabic300('عَنْ أَحْمَدَ', this)">🔊</button></td></tr>
        <tr><td>6. Nama diakhiri Alif-Nun (ان)</td><td class="k300-arab">عُثْمَانُ، عَدْنَانُ، سُلَيْمَانُ</td><td class="k300-arab">عَنْ عُثْمَانَ</td><td><button class="k300-voice" onclick="window.speakArabic300('عَنْ عُثْمَانَ', this)">🔊</button></td></tr>
        <tr><td>7–8. Wazan Fu'alu (فُعَلُ) &amp; Af'alu (أَفْعَلُ)</td><td class="k300-arab">عُمَرُ، زُحَلُ، أَسْوَدُ، أَكْبَرُ</td><td class="k300-arab">عَنْ عُمَرَ</td><td><button class="k300-voice" onclick="window.speakArabic300('عَنْ عُمَرَ', this)">🔊</button></td></tr>
      </table>
      <h4>2. Rumus Membaca Sanad Hadits</h4>
      <ul>
        <li><b>Rumus I (ROFA'):</b> Setelah kata <span class="k300-arab-inline">حَدَّثَنَا، حَدَّثَنِي، أَخْبَرَنَا، أَخْبَرَنِي، قَالَ، رَوَى</span> → Isim setelahnya dibaca <b>ROFA'</b>. Contoh: <span class="k300-arab-inline">حَدَّثَنَا عُمَرُ بْنُ الْخَطَّابِ</span> <button class="k300-voice" onclick="window.speakArabic300('حَدَّثَنَا عُمَرُ بْنُ الْخَطَّابِ عَنْ عَلِيِّ بْنِ أَبِي طَالِبٍ', this)">🔊</button></li>
        <li><b>Rumus II (NASHOB):</b> Setelah kata <span class="k300-arab-inline">سَمِعْتُ</span> → Isim setelahnya dibaca <b>NASHOB</b>. Contoh: <span class="k300-arab-inline">سَمِعْتُ أَبَا ذَرٍّ</span> <button class="k300-voice" onclick="window.speakArabic300('سَمِعْتُ أَبَا ذَرٍّ يَقُولُ سَمِعْتُ رَسُولَ اللَّهِ', this)">🔊</button></li>
      </ul>
    `,
    questions: [
      {
        no: 21,
        stem: 'Manakah bacaan yang tepat untuk tulisan gundul <span class="k300-arab-inline">عن عثمان بن زيد</span> ?',
        arabAudio: 'عَنْ عُثْمَانَ بْنِ زَيْدٍ',
        options: {
          A: '\'An \'Utsmaani ibni Zaidin',
          B: '\'An \'Utsmaana ibni Zaidin',
          C: '\'An \'Utsmaanun ibnu Zaidin',
          D: '\'An \'Utsmaanan ibna Zaidin',
          E: '\'An \'Utsmaana ibnu Zaidun'
        },
        correct: 'B',
        analysis: 'عُثْمَانَ diakhiri Alif-Nun (ان) sehingga tanda Jer-nya adalah <b>Fathah</b> tanpa tanwin (\'Utsmaana), lalu بْنِ mengikuti status Jer (\'ibni\'), dan زَيْدٍ Jer.'
      },
      {
        no: 22,
        stem: 'Perhatikan penggalan sanad: <span class="k300-arab-inline">أخبرنا أبو منصور بن سفيان بن عيينة</span>. Mengapa <span class="k300-arab-inline">أبو</span> dibaca dengan Wau (Rofa\') dan <span class="k300-arab-inline">عيينة</span> dibaca Fathah?',
        arabAudio: 'أَخْبَرَنَا أَبُو مَنْصُورٍ بْنُ سُفْيَانَ بْنِ عُيَيْنَةَ',
        options: {
          A: 'Karena أَخْبَرَنَا membuat Isim setelahnya Rofa\', sedangkan عُيَيْنَةَ nama bertanwin.',
          B: 'Karena أَخْبَرَنَا membuat Isim setelahnya Rofa\' (أَبُو), dan عُيَيْنَةَ nama ber-Ta\' Bulat yang tanda Jer-nya Fathah.',
          C: 'Karena أَخْبَرَنَا termasuk Amil Nashob sehingga semua nama setelahnya berakhiran Fathah.',
          D: 'Karena عُيَيْنَةَ terletak setelah kata Abun dkk sehingga wajib Nashob.',
          E: 'Karena سُفْيَانَ dibaca Dhommah setelah kata Ibnun.'
        },
        correct: 'B',
        analysis: 'Rumus Sanad I: أَخْبَرَنَا membuat kata berikutnya Rofa\' (أَبُو). Adapun عُيَيْنَةَ (berakhiran Ta\' Bulat) saat Jer tetap bertanda Fathah tanpa tanwin.'
      },
      {
        no: 23,
        stem: 'Dalam potongan hadits <span class="k300-arab-inline">سمعت أبا هريرة</span>, kata setelah <span class="k300-arab-inline">سَمِعْتُ</span> wajib dibaca...',
        arabAudio: 'سَمِعْتُ أَبَا هُرَيْرَةَ',
        options: {
          A: 'Rofa\' (أَبُو) karena sebagai subjek.',
          B: 'Jer (أَبِي) karena sanad hadits.',
          C: 'Nashob (أَبَا) karena didahului kata سَمِعْتُ (Rumus II Sanad Hadits).',
          D: 'Sukun karena kata kerja.',
          E: 'Kasrotain karena Isim Nakiroh.'
        },
        correct: 'C',
        analysis: 'Rumus II Sanad Hadits: setelah kata <b>سَمِعْتُ</b> ("aku mendengar"), Isim setelahnya berkedudukan sebagai objek sehingga dibaca <b>Nashob</b> (أَبَا).'
      },
      {
        no: 24,
        stem: 'Bagaimana bacaan yang tepat untuk <span class="k300-arab-inline">في مكة</span> dan <span class="k300-arab-inline">عن عمر</span>?',
        arabAudio: 'فِي مَكَّةَ، عَنْ عُمَرَ',
        options: {
          A: 'Fii Makkati dan \'an \'Umari',
          B: 'Fii Makkatin dan \'an \'Umarin',
          C: 'Fii Makkata dan \'an \'Umara',
          D: 'Fii Makkatu dan \'an \'Umaru',
          E: 'Fii Makkatan dan \'an \'Umaran'
        },
        correct: 'C',
        analysis: 'مَكَّةُ (nama kota tanpa Al) dan عُمَرُ (wazan فُعَلُ) termasuk 8 kelompok Ghairu Munsharif, sehingga tanda Jer-nya adalah <b>Fathah</b> tanpa tanwin: فِي مَكَّةَ dan عَنْ عُمَرَ.'
      },
      {
        no: 25,
        stem: 'Manakah di antara kelompok kata berikut yang <b>tetap dibaca Rofa\'</b> dalam sanad hadits?',
        arabAudio: 'حَدَّثَنَا مَالِكٌ، قَالَ أَحْمَدُ',
        options: {
          A: 'Isim tepat setelah حَدَّثَنَا، أَخْبَرَنَا، قَالَ، رَوَى',
          B: 'Isim tepat setelah سَمِعْتُ',
          C: 'Isim tepat setelah عَنْ',
          D: 'Isim tepat setelah ابْنُ / بِنْتُ',
          E: 'Isim tepat setelah فِي / مِنْ'
        },
        correct: 'A',
        analysis: 'Rumus I Sanad Hadits: kata setelah حَدَّثَنَا، حَدَّثَنِي، أَخْبَرَنَا، أَخْبَرَنِي، قَالَ، رَوَى dibaca <b>Rofa\'</b>.'
      }
    ]
  },
  {
    id: 'k300_bab6',
    urutan: 6,
    badge: 'ISIM MA\'RIFAT NON-AL • DHOMIR • ISYAROH • MAUSHUL',
    title: 'Bab 6. Isim Ma\'rifat Non-AL & Rangkuman Rumus',
    materi: `
      <div class="k300-callout">
        <strong>Konsep Penting:</strong> Tidak semua Isim Ma'rifat memakai Al (ال). Ada 6 jenis <b>Isim Ma'rifat Non-AL</b> yang bentuk tulisannya tetap (mabni), namun tetap dihitung sebagai <b>Ma'rifat (م)</b> saat menerapkan Rumus I–III!
      </div>
      <table class="k300-table">
        <tr><th>No</th><th>Jenis Ma'rifat Non-AL</th><th>Contoh</th><th>Aturan Penting</th></tr>
        <tr><td>1</td><td><b>Isim Dhomir Munfashil</b> (Berdiri sendiri)</td><td class="k300-arab">هُوَ، هِيَ، أَنْتَ، أَنَا، نَحْنُ</td><td>Mayoritas berstatus <b>Rofa'</b>. Contoh: <span class="k300-arab-inline">هُوَ الْأَوَّلُ</span> (Rumus III: م+م) <button class="k300-voice" onclick="window.speakArabic300('هُوَ الْأَوَّلُ', this)">🔊</button></td></tr>
        <tr><td>2</td><td><b>Isim Dhomir Muttashil</b> (Menempel)</td><td class="k300-arab">ـهُ، ـهَا، ـكَ، ـكُمْ، ـي، ـنَا</td><td>Menempel di Isim = <b>Jer</b> (<span class="k300-arab-inline">كِتَابُهُ</span>); di Fi'il = <b>Nashob</b> <button class="k300-voice" onclick="window.speakArabic300('كِتَابُهُ، فِي قُلُوبِهِمْ مَرَضٌ', this)">🔊</button></td></tr>
        <tr><td>3</td><td><b>Isim Isyaroh</b> (Kata Penunjuk)</td><td class="k300-arab">هَذَا، هَذِهِ، ذَلِكَ، تِلْكَ، أُولَئِكَ</td><td><span class="k300-arab-inline">هَذَا كِتَابٌ</span> (Rumus I: م+ن) vs <span class="k300-arab-inline">ذَلِكَ الْكِتَابُ</span> (Rumus III: م+م) <button class="k300-voice" onclick="window.speakArabic300('ذَلِكَ الْكِتَابُ، كِتَابُ هَذَا الرَّجُلِ', this)">🔊</button></td></tr>
        <tr><td>4</td><td><b>Isim Alam</b> (Nama Orang/Kota)</td><td class="k300-arab">مُحَمَّدٌ، إِبْرَاهِيمُ، مَكَّةُ</td><td><span class="k300-arab-inline">مُحَمَّدٌ رَسُولٌ</span> (م+ن) vs <span class="k300-arab-inline">حَدِيثُ مُحَمَّدٍ</span> (ن+م) <button class="k300-voice" onclick="window.speakArabic300('مُحَمَّدٌ رَسُولٌ، حَدِيثُ مُحَمَّدٍ', this)">🔊</button></td></tr>
        <tr><td>5</td><td><b>Isim Maushul</b> (Kata Sambung)</td><td class="k300-arab">الَّذِي، الَّتِي، الَّذِينَ، مَنْ، مَا</td><td>Tetap seperti tulisannya; status mengikuti Amil</td></tr>
        <tr><td>6</td><td><b>Isim Mudhof</b> (Kata Majemuk)</td><td class="k300-arab">كِتَابُ الْحَدِيثِ، رَسُولُ اللَّهِ</td><td>Berubah menjadi Ma'rifat karena disandarkan ke Ma'rifat</td></tr>
      </table>
    `,
    questions: [
      {
        no: 26,
        stem: 'Pada kalimat <span class="k300-arab-inline">فِي قُلُوبِهِمْ مَرَضٌ</span>, mengapa kata <span class="k300-arab-inline">مَرَضٌ</span> dibaca Rofa\' (Dhommahtain)?',
        arabAudio: 'فِي قُلُوبِهِمْ مَرَضٌ',
        options: {
          A: 'Karena merupakan Isim Ma\'rifat yang didahului Huruf Jer.',
          B: 'Karena Dhomir هِمْ adalah Ma\'rifat Non-AL bertemu Nakiroh مَرَضٌ (Rumus I: م + ن → Nakiroh dibaca Rofa\').',
          C: 'Karena مَرَضٌ adalah Nakiroh Sifat dari قُلُوبِ.',
          D: 'Karena مَرَضٌ terletak di tengah kalimat setelah Huruf Nashob.',
          E: 'Karena Isim Dhomir selalu membuat kata setelahnya dibaca Jer.'
        },
        correct: 'B',
        analysis: 'قُلُوبِهِمْ menjadi Ma\'rifat karena bersambung dengan Dhomir Muttashil هِمْ (م), lalu bertemu Nakiroh مَرَضٌ (ن). Berlaku Rumus I (م + ن) sehingga مَرَضٌ dibaca <b>Rofa\'</b>.'
      },
      {
        no: 27,
        stem: 'Perhatikan <span class="k300-arab-inline">إِنَّ ذَلِكَ الْكِتَابَ</span>. Mengapa <span class="k300-arab-inline">الْكِتَابَ</span> dibaca Fathah (Nashob)?',
        arabAudio: 'إِنَّ ذَلِكَ الْكِتَابَ',
        options: {
          A: 'Karena ذَلِكَ (Isim Isyaroh = Ma\'rifat Non-AL) berstatus Nashob setelah إِنَّ, dan الْكِتَابَ mengikuti SAMA (Rumus III: م + م).',
          B: 'Karena ذَلِكَ termasuk Huruf Jer yang menashobkan isim.',
          C: 'Karena berlaku Rumus II (ن + م) yang mewajibkan fathah.',
          D: 'Karena semua kata setelah Isim Isyaroh selalu dibaca Fathah.',
          E: 'Karena الْكِتَابَ merupakan Isim Nakiroh yang tidak boleh tanwin.'
        },
        correct: 'A',
        analysis: 'ذَلِكَ adalah Ma\'rifat Non-AL yang berstatus Nashob karena إِنَّ; bertemu Ma\'rifat الْكِتَابَ berlaku Rumus III (م + م), maka الْكِتَابَ ikut Nashob (Fathah).'
      },
      {
        no: 28,
        stem: 'Perbedaan status <b>Isim Dhomir Muttashil</b> ketika menempel pada Isim dibanding ketika menempel pada Fi\'il adalah...',
        arabAudio: 'كِتَابُهُ',
        options: {
          A: 'Pada Isim berstatus Rofa\', pada Fi\'il berstatus Jer.',
          B: 'Pada Isim berstatus Jer, pada Fi\'il berstatus Nashob.',
          C: 'Pada Isim berstatus Nashob, pada Fi\'il berstatus Rofa\'.',
          D: 'Pada keduanya selalu berstatus Rofa\'.',
          E: 'Pada keduanya selalu berstatus Sukun.'
        },
        correct: 'B',
        analysis: 'Sesuai kaidah Bab 6: apabila Dhomir Muttashil menempel pada Isim statusnya adalah <b>Jer</b> (contoh: كِتَابُهُ), sedangkan jika menempel pada Fi\'il statusnya adalah <b>Nashob</b>.'
      },
      {
        no: 29,
        stem: 'Bagaimana bacaan yang tepat untuk tulisan gundul <span class="k300-arab-inline">في كتاب هذا الرجل</span> ?',
        arabAudio: 'فِي كِتَابِ هَذَا الرَّجُلِ',
        options: {
          A: 'Fii kitaabi haadzaa ar-rajulu',
          B: 'Fii kitaabu haadzaa ar-rajuli',
          C: 'Fii kitaabi haadzaa ar-rajuli',
          D: 'Fii kitaaba haadzaa ar-rajula',
          E: 'Fii kitaabin haadzaa ar-rajuli'
        },
        correct: 'C',
        analysis: 'كِتَابِ dibaca Jer tanpa tanwin karena فِي; هَذَا (Ma\'rifat Non-AL) berstatus Jer setelah Nakiroh (Rumus II), lalu الرَّجُلِ mengikuti هَذَا menjadi Jer (Rumus III): <b>فِي كِتَابِ هَذَا الرَّجُلِ</b>.'
      },
      {
        no: 30,
        stem: 'Pada kalimat <span class="k300-arab-inline">إِنَّ تِلْكَ رِسَالَةٌ</span>, harakat akhir kata <span class="k300-arab-inline">رِسَالَةٌ</span> adalah...',
        arabAudio: 'إِنَّ تِلْكَ رِسَالَةٌ',
        options: {
          A: 'Fathatain (رِسَالَةً) karena didahului إِنَّ.',
          B: 'Kasrotain (رِسَالَةٍ) karena setelah Isim Isyaroh.',
          C: 'Dhommahtain / Rofa\' (رِسَالَةٌ) karena تِلْكَ adalah Ma\'rifat Non-AL bertemu Nakiroh (Rumus I: م + ن).',
          D: 'Dhommah tanpa tanwin (رِسَالَةُ).',
          E: 'Sukun karena terletak di akhir kalimat.'
        },
        correct: 'C',
        analysis: 'تِلْكَ (Ma\'rifat Non-AL) mengambil status Nashob dari إِنَّ, lalu bertemu Nakiroh رِسَالَةٌ. Berlaku Rumus I (م + ن), sehingga Nakiroh setelahnya dibaca <b>Rofa\'</b> (رِسَالَةٌ).'
      }
    ]
  }
];

window.stateKitab300 = {
    activeBabId: 'k300_bab1',
    mode: 'materi', // 'materi' | 'focus30'
    gundulMode: false,
    answers: {},
    showAllAnalysis: false,
    darkMode: false
};

try {
    const sv = localStorage.getItem('protama_kitab300_v1');
    if (sv) {
        const p = JSON.parse(sv);
        if (p.answers) window.stateKitab300.answers = p.answers;
        if (p.activeBabId) window.stateKitab300.activeBabId = p.activeBabId;
    }
} catch (e) {}

window.saveKitab300 = function() {
    try {
        localStorage.setItem('protama_kitab300_v1', JSON.stringify({
            answers: window.stateKitab300.answers,
            activeBabId: window.stateKitab300.activeBabId
        }));
    } catch (e) {}
};

window.speakArabic300 = function(text, btnEl) {
    if (!('speechSynthesis' in window)) {
        return alert('Browser Anda belum mendukung fitur suara (SpeechSynthesis).');
    }
    window.stopKitab300Audio && window.stopKitab300Audio();
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'ar-SA';
    u.rate = 0.82;
    const voices = window.speechSynthesis.getVoices();
    const arVoice = voices.find(v => v.lang && v.lang.toLowerCase().startsWith('ar'));
    if (arVoice) u.voice = arVoice;
    if (window.applyProtamaVoicePref) window.applyProtamaVoicePref(u, 'ar-SA');
    window._protamaTabIsSpeaking = true;

    if (btnEl) {
        const orig = btnEl.innerHTML;
        btnEl.innerHTML = '🔊 Memutar...';
        btnEl.disabled = true;
        u.onend = u.onerror = () => {
            window._protamaTabIsSpeaking = false;
            btnEl.innerHTML = orig;
            btnEl.disabled = false;
        };
    } else {
        u.onend = u.onerror = () => { window._protamaTabIsSpeaking = false; };
    }
    window.speechSynthesis.speak(u);
};

window._k300AudioState = {
    playing: false,
    token: 0,
    timerId: null
};

window.stopKitab300Audio = function() {
    window._k300AudioState.playing = false;
    window._k300AudioState.token++;
    if (window._k300AudioState.timerId) {
        clearTimeout(window._k300AudioState.timerId);
        window._k300AudioState.timerId = null;
    }
    if (window.cancelTabSpeechOnly) window.cancelTabSpeechOnly();
    else if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    const btn = document.getElementById('btnK300AutoPlay');
    if (btn) {
        btn.innerHTML = '🎧 Audio Bab Ini (Per Poin)';
        btn.style.background = '#10b981';
    }
    const banner = document.getElementById('k300AudioBanner');
    if (banner) banner.style.display = 'none';
};

window._k300ExtractPoints = function(bab) {
    const tmp = document.createElement('div');
    tmp.innerHTML = bab.materi || '';
    tmp.querySelectorAll('button.k300-voice').forEach(el => el.remove());

    const points = [{ title: `${bab.badge}: ${bab.title}`, text: `${bab.badge}. ${bab.title}` }];
    const nodes = tmp.querySelectorAll('.k300-callout, h3, h4, li, p, .k300-box-arab, tbody tr');
    const seen = new Set();
    nodes.forEach(node => {
        if (node.closest('.k300-callout') && !node.classList.contains('k300-callout')) return;
        let raw = '';
        if (node.tagName === 'TR') {
            const cells = Array.from(node.querySelectorAll('td')).map(td => (td.textContent || '').replace(/\s+/g, ' ').trim()).filter(Boolean);
            raw = cells.join(' — ');
        } else {
            raw = (node.textContent || '').replace(/\s+/g, ' ').trim();
        }
        if (raw && raw.length >= 4 && !seen.has(raw)) {
            seen.add(raw);
            points.push({ title: raw.slice(0, 72) + (raw.length > 72 ? '...' : ''), text: raw });
        }
    });
    return points;
};

window._k300SplitLangSegments = function(text) {
    const segs = [];
    const re = /([\u0600-\u06FF][\u0600-\u06FF\s،؛؟.\-ـ]*[\u0600-\u06FF]|[\u0600-\u06FF])/g;
    let lastIdx = 0;
    let m;
    while ((m = re.exec(text)) !== null) {
        const before = text.slice(lastIdx, m.index).replace(/[()\[\]]/g, ' ').replace(/\s+/g, ' ').trim();
        if (before) segs.push({ lang: 'id-ID', text: before });
        const ar = m[0].trim();
        if (ar) segs.push({ lang: 'ar-SA', text: ar });
        lastIdx = re.lastIndex;
    }
    const tail = text.slice(lastIdx).replace(/[()\[\]]/g, ' ').replace(/\s+/g, ' ').trim();
    if (tail) segs.push({ lang: 'id-ID', text: tail });
    return segs;
};

window.toggleAutoPlayKitab300 = function() {
    if (!('speechSynthesis' in window)) {
        return alert('Browser Anda belum mendukung fitur suara (SpeechSynthesis).');
    }
    if (window._k300AudioState.playing) {
        window.stopKitab300Audio();
        return;
    }
    const babs = window.DATA_KITAB_300_MENIT || [];
    if (!babs.length) return;
    if (window.stateKitab300.mode !== 'materi') {
        window.stateKitab300.mode = 'materi';
        const modeBtn = document.getElementById('btnK300Mode');
        if (modeBtn) modeBtn.innerHTML = '🔥 Fokus 30 Soal PG';
        window.renderKitab300();
    }

    let startBabIdx = babs.findIndex(b => b.id === window.stateKitab300.activeBabId);
    if (startBabIdx < 0) startBabIdx = 0;

    const playlist = [];
    for (let bi = startBabIdx; bi < babs.length; bi++) {
        const bab = babs[bi];
        const pts = window._k300ExtractPoints(bab);
        pts.forEach((pt, pi) => {
            playlist.push({
                babId: bab.id,
                label: `🎧 ${bab.badge} • Poin ${pi + 1}/${pts.length}: ${pt.title}`,
                segments: window._k300SplitLangSegments(pt.text)
            });
        });
    }

    const token = ++window._k300AudioState.token;
    window._k300AudioState.playing = true;
    const btn = document.getElementById('btnK300AutoPlay');
    if (btn) {
        btn.innerHTML = '⏹️ Stop Audio';
        btn.style.background = '#f59e0b';
    }
    const voices = window.speechSynthesis.getVoices();
    const arVoice = voices.find(v => v.lang && v.lang.toLowerCase().startsWith('ar'));

    const speakSegs = (segs, idx, onDone) => {
        if (!window._k300AudioState.playing || window._k300AudioState.token !== token) return;
        if (idx >= segs.length) {
            onDone();
            return;
        }
        const seg = segs[idx];
        const u = new SpeechSynthesisUtterance(seg.text);
        u.lang = seg.lang;
        u.rate = seg.lang === 'ar-SA' ? 0.84 : 1.02;
        if (seg.lang === 'ar-SA' && arVoice) u.voice = arVoice;
        if (window.applyProtamaVoicePref) window.applyProtamaVoicePref(u, seg.lang);
        window._protamaTabIsSpeaking = true;
        u.onend = () => {
            window._protamaTabIsSpeaking = false;
            if (!window._k300AudioState.playing || window._k300AudioState.token !== token) return;
            speakSegs(segs, idx + 1, onDone);
        };
        u.onerror = () => {
            window._protamaTabIsSpeaking = false;
            if (!window._k300AudioState.playing || window._k300AudioState.token !== token) return;
            speakSegs(segs, idx + 1, onDone);
        };
        window.speechSynthesis.speak(u);
    };

    const playPoint = (pIdx) => {
        if (!window._k300AudioState.playing || window._k300AudioState.token !== token) return;
        if (pIdx >= playlist.length) {
            window.stopKitab300Audio();
            return;
        }
        const item = playlist[pIdx];
        if (window.stateKitab300.activeBabId !== item.babId) {
            window.stateKitab300.activeBabId = item.babId;
            window.saveKitab300();
            window.renderKitab300();
        }
        const banner = document.getElementById('k300AudioBanner');
        const bannerTxt = document.getElementById('k300AudioText');
        if (banner && bannerTxt) {
            banner.style.display = 'flex';
            bannerTxt.textContent = item.label;
        }
        window.speechSynthesis.cancel();
        speakSegs(item.segments, 0, () => {
            window._k300AudioState.timerId = setTimeout(() => playPoint(pIdx + 1), 700);
        });
    };

    playPoint(0);
};

window.bukaKitab300Menit = function() {
    if ('speechSynthesis' in window) window.speechSynthesis.getVoices();
    let ov = document.getElementById('kitab300Overlay');
    if (!ov) {
        ov = document.createElement('div');
        ov.id = 'kitab300Overlay';
        ov.style.cssText = 'display:none; position:fixed; inset:0; z-index:999990; background:#f8fafc; color:#0f172a; flex-direction:column; font-family:Poppins,system-ui,sans-serif; overflow:hidden;';
        ov.innerHTML = `
            <style>
                .k300-callout{background:rgba(13,148,136,0.08); border-left:4px solid #0d9488; padding:14px 18px; border-radius:10px; margin-bottom:16px; line-height:1.7;}
                .k300-table{width:100%; border-collapse:collapse; margin:12px 0 18px 0; font-size:0.9rem;}
                .k300-table th,.k300-table td{border:1px solid rgba(148,163,184,0.35); padding:10px 12px; text-align:left; vertical-align:middle;}
                .k300-table th{background:rgba(13,148,136,0.12); font-weight:800;}
                .k300-arab{font-family:'Amiri','Traditional Arabic','Scheherazade New',serif; font-size:1.35rem; direction:rtl; text-align:right; line-height:1.9;}
                .k300-arab-inline{font-family:'Amiri','Traditional Arabic',serif; font-size:1.25rem; font-weight:700; padding:0 4px;}
                .k300-box-arab{display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap; background:rgba(15,23,42,0.04); padding:12px 16px; border-radius:12px; margin:10px 0; font-family:'Amiri','Traditional Arabic',serif; font-size:1.4rem; font-weight:700;}
                .k300-voice{background:#0d9488; color:#fff; border:none; padding:5px 11px; border-radius:8px; font-size:0.75rem; font-weight:700; cursor:pointer; font-family:Poppins,sans-serif;}
                .k300-voice:hover{background:#0f766e;}
                .k300-gundul .k300-arab, .k300-gundul .k300-arab-inline{color:inherit;}
            </style>
            <div style="background:linear-gradient(135deg,#134e4a 0%,#0d9488 100%); color:#fff; padding:14px 22px; display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
                <div style="display:flex; align-items:center; gap:12px;">
                    <i class="fas fa-book-reader" style="font-size:1.35rem; color:#99f6e4;"></i>
                    <div>
                        <div style="font-weight:800; font-size:1.05rem;">300 Menit Belajar Membaca Kitab Gundul</div>
                        <div style="font-size:0.74rem; opacity:0.88;">Metode As-Shaff &amp; Al-Mahir • 6 Bab Materi + Audio Pelafalan + 30 Soal Pilihan Ganda</div>
                    </div>
                </div>
                <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                    <button id="btnK300AutoPlay" onclick="window.toggleAutoPlayKitab300()" style="background:#10b981; color:#fff; border:none; padding:7px 14px; border-radius:8px; font-weight:800; cursor:pointer; font-size:0.8rem;">🎧 Audio Bab Ini (Per Poin)</button>
                    <button id="btnK300Mode" onclick="window.toggleModeKitab300()" style="background:#f59e0b; color:#fff; border:none; padding:7px 14px; border-radius:8px; font-weight:800; cursor:pointer; font-size:0.8rem;">🔥 Fokus 30 Soal PG</button>
                    <button id="btnK300Dark" onclick="window.toggleDarkKitab300()" style="background:rgba(255,255,255,0.16); color:#fff; border:1px solid rgba(255,255,255,0.28); padding:7px 14px; border-radius:8px; font-weight:700; cursor:pointer; font-size:0.8rem;">🌙 Gelap</button>
                    <button onclick="window.resetKitab300()" style="background:rgba(255,255,255,0.16); color:#fff; border:1px solid rgba(255,255,255,0.28); padding:7px 12px; border-radius:8px; font-weight:700; cursor:pointer; font-size:0.8rem;">Reset Skor</button>
                    <button onclick="window.stopKitab300Audio && window.stopKitab300Audio(); document.getElementById('kitab300Overlay').style.display='none';" style="background:#ef4444; color:#fff; border:none; padding:7px 14px; border-radius:8px; font-weight:800; cursor:pointer; font-size:0.85rem;">✕ Tutup</button>
                </div>
            </div>
            <div id="k300AudioBanner" style="display:none; background:#065f46; color:#ecfdf5; padding:8px 22px; font-size:0.8rem; font-weight:700; align-items:center; justify-content:space-between; gap:10px;">
                <span id="k300AudioText">🎧 Memutar audio materi kitab...</span>
                <button onclick="window.stopKitab300Audio()" style="background:#ef4444; color:#fff; border:none; padding:4px 10px; border-radius:6px; font-size:0.74rem; font-weight:800; cursor:pointer;">⏹️ Stop</button>
            </div>
            <div style="flex:1; display:flex; overflow:hidden;">
                <div id="k300Sidebar" style="width:270px; border-right:1px solid rgba(148,163,184,0.25); padding:14px; overflow-y:auto; flex-shrink:0;"></div>
                <div id="k300Stage" style="flex:1; overflow-y:auto; padding:24px;"></div>
            </div>
        `;
        document.body.appendChild(ov);
    }
    ov.style.display = 'flex';
    window.renderKitab300();
};

window.toggleModeKitab300 = function() {
    window.stateKitab300.mode = window.stateKitab300.mode === 'materi' ? 'focus30' : 'materi';
    const btn = document.getElementById('btnK300Mode');
    if (btn) btn.innerHTML = window.stateKitab300.mode === 'focus30' ? '📖 Kembali ke Materi Bab' : '🔥 Fokus 30 Soal PG';
    window.renderKitab300();
};

window.toggleDarkKitab300 = function() {
    window.stateKitab300.darkMode = !window.stateKitab300.darkMode;
    const ov = document.getElementById('kitab300Overlay');
    const isD = window.stateKitab300.darkMode;
    if (ov) {
        ov.style.background = isD ? '#0f172a' : '#f8fafc';
        ov.style.color = isD ? '#e2e8f0' : '#0f172a';
    }
    const btn = document.getElementById('btnK300Dark');
    if (btn) btn.innerHTML = isD ? '☀️ Terang' : '🌙 Gelap';
    window.renderKitab300();
};

window.selectAnsKitab300 = function(qNo, opt) {
    window.stateKitab300.answers[qNo] = opt;
    window.saveKitab300();
    window.renderKitab300();
};

window.resetKitab300 = function() {
    if (confirm('Reset seluruh jawaban kuis 300 Menit Kitab Gundul?')) {
        window.stateKitab300.answers = {};
        window.saveKitab300();
        window.renderKitab300();
    }
};

window.renderKitab300 = function() {
    const sb = document.getElementById('k300Sidebar');
    const stg = document.getElementById('k300Stage');
    if (!sb || !stg) return;

    const st = window.stateKitab300;
    const isD = st.darkMode;
    const cardBg = isD ? '#1e293b' : '#ffffff';
    const borderCol = isD ? '#334155' : '#e2e8f0';

    let totalQ = 0, correctQ = 0;
    window.DATA_KITAB_300_MENIT.forEach(b => b.questions.forEach(q => {
        totalQ++;
        if (st.answers[q.no] === q.correct) correctQ++;
    }));

    sb.innerHTML = `
        <div style="background:rgba(13,148,136,0.12); border-radius:12px; padding:12px; margin-bottom:14px;">
            <div style="font-size:0.74rem; font-weight:800; color:#0d9488;">SKOR LATIHAN PG</div>
            <div style="font-size:1.35rem; font-weight:900; margin-top:2px;">${correctQ} / ${totalQ} (${Math.round((correctQ / totalQ) * 100)}%)</div>
        </div>
        ${window.DATA_KITAB_300_MENIT.map(b => {
            const active = st.mode === 'materi' && st.activeBabId === b.id;
            const bCorr = b.questions.filter(q => st.answers[q.no] === q.correct).length;
            return `
                <button onclick="window.stateKitab300.mode='materi'; window.stateKitab300.activeBabId='${b.id}'; window.saveKitab300(); window.renderKitab300();"
                    style="width:100%; text-align:left; padding:11px 12px; border-radius:10px; border:1px solid ${active ? '#0d9488' : borderCol}; background:${active ? '#0d9488' : cardBg}; color:${active ? '#fff' : (isD ? '#e2e8f0' : '#0f172a')}; margin-bottom:8px; cursor:pointer;">
                    <div style="font-size:0.74rem; font-weight:800; opacity:0.85;">BAB ${b.urutan} • ${bCorr}/${b.questions.length} Benar</div>
                    <div style="font-size:0.84rem; font-weight:700; line-height:1.35; margin-top:2px;">${b.title.replace(/^Bab \d+\.\s*/, '')}</div>
                </button>
            `;
        }).join('')}
    `;

    const renderQCard = (q) => {
        const ua = st.answers[q.no];
        const isDone = !!ua;
        const isOk = ua === q.correct;
        return `
            <div style="background:${cardBg}; border:1px solid ${borderCol}; border-left:4px solid ${isDone ? (isOk ? '#16a34a' : '#dc2626') : '#0d9488'}; border-radius:14px; padding:18px; margin-bottom:14px;">
                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
                    <span style="font-weight:800; font-size:0.82rem; color:#0d9488;">SOAL #${q.no}</span>
                    ${q.arabAudio ? `<button class="k300-voice" onclick="window.speakArabic300('${q.arabAudio.replace(/'/g, "\\'")}', this)">🔊 Dengarkan Pelafalan</button>` : ''}
                </div>
                <div style="font-weight:600; line-height:1.65; margin-bottom:12px;">${q.stem}</div>
                <div style="display:grid; gap:8px;">
                    ${['A', 'B', 'C', 'D', 'E'].map(k => {
                        const sel = ua === k;
                        const right = k === q.correct;
                        let bg = cardBg, brd = borderCol;
                        if (isDone) {
                            if (right) { bg = 'rgba(22,163,74,0.14)'; brd = '#16a34a'; }
                            else if (sel) { bg = 'rgba(220,38,38,0.14)'; brd = '#dc2626'; }
                        }
                        return `
                            <button onclick="window.selectAnsKitab300(${q.no}, '${k}')" style="display:flex; align-items:flex-start; gap:10px; text-align:left; padding:10px 14px; border-radius:10px; border:1.5px solid ${brd}; background:${bg}; color:${isD ? '#f8fafc' : '#0f172a'}; cursor:pointer; font-size:0.9rem;">
                                <span style="font-weight:800; color:#0d9488;">${k}.</span>
                                <span>${q.options[k]}</span>
                            </button>
                        `;
                    }).join('')}
                </div>
                ${isDone ? `
                    <div style="margin-top:12px; padding:12px 14px; border-radius:10px; background:rgba(13,148,136,0.08); font-size:0.86rem; line-height:1.6;">
                        <b>${isOk ? '✓ Benar!' : '✗ Keliru (Kunci: ' + q.correct + ')'}</b> — ${q.analysis}
                    </div>
                ` : ''}
            </div>
        `;
    };

    if (st.mode === 'focus30') {
        const allQ = [];
        window.DATA_KITAB_300_MENIT.forEach(b => b.questions.forEach(q => allQ.push(q)));
        stg.innerHTML = `
            <div style="max-width:900px; margin:0 auto;">
                <h2 style="margin:0 0 16px 0; font-size:1.3rem; font-weight:800;">Latihan Fokus 30 Soal Pilihan Ganda (Bab 1–6)</h2>
                ${allQ.map(renderQCard).join('')}
            </div>
        `;
        return;
    }

    const bab = window.DATA_KITAB_300_MENIT.find(b => b.id === st.activeBabId) || window.DATA_KITAB_300_MENIT[0];
    stg.innerHTML = `
        <div style="max-width:900px; margin:0 auto;">
            <div style="background:linear-gradient(135deg,#134e4a 0%,#0d9488 100%); color:#fff; border-radius:16px; padding:20px 24px; margin-bottom:18px;">
                <div style="font-size:0.74rem; font-weight:800; opacity:0.85;">${bab.badge}</div>
                <h2 style="margin:4px 0 0 0; font-size:1.35rem; font-weight:800;">${bab.title}</h2>
            </div>
            <div style="background:${cardBg}; border:1px solid ${borderCol}; border-radius:16px; padding:22px 24px; margin-bottom:22px; line-height:1.7;">
                ${bab.materi}
            </div>
            <h3 style="margin:0 0 12px 0; font-size:1.05rem; font-weight:800; color:#0d9488;">📝 Uji Pemahaman Bab ${bab.urutan} (5 Soal Pilihan Ganda)</h3>
            ${bab.questions.map(renderQCard).join('')}
        </div>
    `;
};
