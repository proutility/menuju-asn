// =========================================================================
// MODUL 12: LAB SIMULASI ESSAY YUDISIAL (12 SOAL HOTS BERCABANG - KETIK LANGSUNG)
// Paket A (Simulasi Senin Malam) & Paket B (Simulasi Selasa Malam)
// =========================================================================

window.DATA_ESSAY_CAKIM = [
  {
    paketId: 'paketA',
    paketLabel: 'PAKET A — Simulasi Senin Malam (16 Nov)',
    soal: [
      {
        id: 'A1',
        kode: 'Soal A1',
        judul: 'Kewenangan Absolut, e-Litigasi & Gugatan Sederhana',
        badge: 'Hukum Acara & Eksyar',
        kasus: 'PT Bank Syariah Amanah dan Nasabah X menandatangani akad pembiayaan murabahah senilai Rp 420.000.000,- dengan klausula tertulis bahwa apabila terjadi sengketa, para pihak sepakat memilih domisili hukum pada Pengadilan Negeri Jakarta Selatan. Ketika terjadi sengketa wanprestasi, Nasabah X justru menggugat Bank Syariah ke Pengadilan Agama melalui e-Court dengan mekanisme Gugatan Sederhana. Pada sidang pertama, Bank Syariah hadir lalu mengajukan eksepsi kompetensi absolut berdasarkan klausula akad dan menyatakan menolak keras persidangan secara elektronik (e-Litigasi).',
        cabang: [
          { key: 'a', tanya: 'Bagaimana sikap hukum Majelis Hakim atas eksepsi kompetensi absolut Bank Syariah ditinjau dari Pasal 49 UU Peradilan Agama, Putusan MK No. 93/PUU-X/2012, dan asas kebebasan berkontrak (choice of forum)?' },
          { key: 'b', tanya: 'Apakah gugatan senilai Rp 420 juta tersebut sah diperiksa melalui acara Gugatan Sederhana menurut PERMA 14/2016 jo. PERMA 4/2019 (uraikan syarat nilai, komposisi hakim, batas hari kerja), serta bagaimana sikap Hakim terhadap penolakan e-Litigasi oleh Bank menurut PERMA 7/2022?' },
          { key: 'c', tanya: 'Apabila putusan telah dijatuhkan dan pihak yang kalah tidak puas, upaya hukum apa yang tersedia, berapa tenggang waktunya, dan siapa yang berwenang memutusnya?' }
        ],
        rambu: `
          <ul>
            <li><b>Poin a:</b> Eksepsi absolut Bank <b>wajib ditolak</b>. Pasal 49 huruf i UU No. 3/2006 jo. UU 50/2009 menetapkan sengketa ekonomi syariah (termasuk perbankan syariah) sebagai kewenangan absolut Pengadilan Agama. Berdasarkan <b>Putusan MK No. 93/PUU-X/2012</b>, Penjelasan Pasal 55 ayat (2) UU Perbankan Syariah yang dulu membuka <i>choice of forum</i> ke Pengadilan Negeri telah dibatalkan karena bertentangan dengan UUD 1945. Asas kebebasan berkontrak tidak boleh menyimpangi kompetensi absolut yang bersifat memaksa (<i>dwingend recht</i>).</li>
            <li><b>Poin b:</b> Sah diperiksa dengan <b>Gugatan Sederhana</b> karena nilai gugatan Rp 420 juta masih di bawah plafon maksimal <b>Rp 500.000.000,-</b> (PERMA 4/2019 jo. PERMA 14/2016), diperiksa oleh <b>Hakim Tunggal</b> dengan batas waktu penyelesaian maksimal <b>25 hari kerja</b> sejak sidang pertama (sepanjang pihak hanya 1 vs 1 atau kepentingan hukum sama serta berdomisili di wilayah hukum sama). Terhadap penolakan e-Litigasi oleh Bank, berdasarkan <b>PERMA No. 7 Tahun 2022</b>, persidangan secara elektronik untuk perkara yang didaftarkan melalui e-Court <b>tetap dilanjutkan secara elektronik</b> tanpa bergantung pada veto penolakan Tergugat.</li>
            <li><b>Poin c:</b> Putusan Gugatan Sederhana tidak dapat diajukan Banding, Kasasi, maupun PK. Satu-satunya upaya hukum adalah <b>Keberatan</b> yang diajukan paling lambat <b>7 hari kerja</b> setelah putusan diucapkan atau diberitahukan, dan diperiksa/diputus secara final oleh <b>Majelis Hakim</b> pada pengadilan tingkat pertama yang sama dalam waktu maksimal 7 hari kerja.</li>
          </ul>
        `
      },
      {
        id: 'A2',
        kode: 'Soal A2',
        judul: 'Hukum Perkawinan, Ex-Officio Nafkah & Harta Bersama KPR',
        badge: 'Perkawinan & Harta',
        kasus: 'Seorang istri mengajukan cerai gugat dengan dalil perselisihan terus-menerus disertai bukti visum KDRT psikis/fisik, namun mereka baru berpisah rumah selama 3 bulan. Dalam petitum gugatannya, penggugat hanya memohon agar perkawinan putus dan hak asuh (hadhanah) atas anak berusia 4 tahun ditetapkan kepadanya tanpa menuntut nafkah iddah maupun mut\'ah. Di samping itu, penggugat juga menggugat pembagian harta bersama berupa 1 unit rumah KPR yang baru dicicil 5 tahun dari tenor 15 tahun di Bank BTN tanpa menarik pihak Bank BTN sebagai pihak dalam gugatan.',
        cabang: [
          { key: 'a', tanya: 'Apakah gugatan cerai dapat dikabulkan meski pasangan baru berpisah tempat tinggal selama 3 bulan menurut SEMA 1/2022 jo. SEMA 3/2023? Jelaskan dasar hukum pengecualian dan pembuktiannya!' },
          { key: 'b', tanya: 'Bolehkah Majelis Hakim secara ex-officio membebankan nafkah iddah, mut\'ah, dan nafkah anak dengan kenaikan tahunan kepada tergugat meskipun tidak dimohonkan dalam petitum? Jelaskan berdasarkan PERMA 3/2017, SEMA 3/2018, SEMA 2/2019, dan SEMA 3/2015 jo. SEMA 3/2023!' },
          { key: 'c', tanya: 'Bagaimana kedudukan gugatan pembagian harta bersama atas rumah KPR yang masih diagunkan di Bank tanpa melibatkan kreditur menurut SEMA 3/2018, dan amar putusan apa yang tepat dijatuhkan?' }
        ],
        rambu: `
          <ul>
            <li><b>Poin a:</b> <b>Dapat dikabulkan.</b> Meskipun secara umum <b>SEMA No. 1 Tahun 2022 jo. SEMA No. 3 Tahun 2023</b> mensyaratkan pasangan telah berpisah tempat tinggal minimal 6 bulan pada perkara perselisihan terus-menerus, namun SEMA tersebut memberi <b>pengecualian tegas apabila ditemukan fakta hukum adanya KDRT</b>. Dengan adanya bukti visum KDRT yang sah dan keterangan saksi, syarat pisah 6 bulan dikecualikan.</li>
            <li><b>Poin b:</b> <b>Boleh dan dibenarkan.</b> Berdasarkan <b>SEMA 3/2018 jo. SEMA 2/2019</b> dalam rangka implementasi <b>PERMA 3/2017</b> (Perlindungan Perempuan Berhadapan Hukum), Hakim secara <b>ex-officio</b> berwenang membebankan nafkah iddah dan mut'ah dalam perkara cerai gugat sepanjang istri <b>tidak terbukti nusyuz</b> (bukan dianggap ultra petita terlarang). Untuk nafkah anak, berdasarkan <b>SEMA 3/2015 jo. SEMA 3/2023</b>, amar wajib mencantumkan kenaikan sebesar <b>10% hingga 20% setiap tahun</b> di luar biaya pendidikan dan kesehatan hingga anak dewasa/mandiri (21 tahun).</li>
            <li><b>Poin c:</b> Berdasarkan Rumusan Kamar Agama <b>SEMA No. 3 Tahun 2018</b>, gugatan harta bersama yang objeknya masih terikat agunan kredit/KPR yang belum lunas di Bank harus dinyatakan <b>tidak dapat diterima (Niet Ontvankelijke Verklaard / NO)</b> karena menyangkut hak pihak ketiga (kreditur pemegang hak tanggungan) yang tidak dilibatkan dan belum lunasnya status kepemilikan objek.</li>
          </ul>
        `
      },
      {
        id: 'A3',
        kode: 'Soal A3',
        judul: 'Waris Islam, Wasiat Wajibah, Anak Luar Kawin & Itsbat Poligami',
        badge: 'Waris & MK 46/2010',
        kasus: 'Almarhum H. Ahmad (Muslim) wafat meninggalkan: (1) seorang istri sah, (2) 1 anak laki-laki Muslim, (3) 1 anak perempuan yang telah pindah agama (non-Muslim), serta (4) 1 anak perempuan dari hasil pernikahan siri kedua H. Ahmad yang dilangsungkan tanpa izin poligami pengadilan. Istri siri kedua mengajukan permohonan itsbat nikah guna mengesahkan pernikahan mereka sekaligus menuntut bagian waris untuk anaknya yang secara medis/DNA terbukti merupakan anak biologis H. Ahmad.',
        cabang: [
          { key: 'a', tanya: 'Bagaimana penetapan Hakim terhadap permohonan itsbat nikah poligami siri tersebut ditinjau dari UU No. 1 Tahun 1974 dan SEMA No. 3 Tahun 2018?' },
          { key: 'b', tanya: 'Bagaimana status hubungan keperdataan anak hasil pernikahan siri tersebut dengan ayah biologisnya menurut Putusan MK No. 46/PUU-VIII/2010 dan konstruksi hukum Islam di PA, serta upaya formil apa yang tepat untuk melindungi hak anak tersebut?' },
          { key: 'c', tanya: 'Bagaimana pembagian harta peninggalan H. Ahmad terhadap istri sah, anak laki-laki Muslim, dan anak perempuan non-Muslim berdasarkan KHI dan Yurisprudensi Tetap MA No. 16 K/AG/2010 (faraidh vs wasiat wajibah dan batas maksimalnya)?' }
        ],
        rambu: `
          <ul>
            <li><b>Poin a:</b> Permohonan itsbat nikah poligami siri tanpa izin pengadilan sebelumnya wajib dinyatakan <b>tidak dapat diterima (NO)</b> berdasarkan <b>SEMA No. 3 Tahun 2018</b> (huruf A angka 8) dan Pasal 3–5 UU 1/1974 guna mencegah penyelundupan hukum atas kewajiban izin poligami pengadilan, sekalipun diajukan dengan alasan kepentingan anak.</li>
            <li><b>Poin b:</b> Berdasarkan <b>Putusan MK No. 46/PUU-VIII/2010</b>, anak yang dilahirkan di luar perkawinan tercatat tetap mempunyai hubungan keperdataan dengan ayah biologisnya apabila dapat dibuktikan melalui ilmu pengetahuan/teknologi (tes DNA). Dalam konstruksi PA (Fatwa MUI 11/2012 & KHI), hal ini melahirkan hak keperdataan berupa nafkah/penghidupan dan wasiat wajibah (tanpa mengubah status nasab wali nikah/waris faraidh murni). Upaya formil yang tepat adalah mengajukan permohonan <b>Asal-Usul Anak</b> (bukan itsbat poligami).</li>
            <li><b>Poin c:</b> Istri sah mendapat <b>1/8 bagian</b> karena pewaris memiliki anak (Pasal 180 KHI). Anak laki-laki Muslim memperoleh sisa harta sebagai <b>ashabah</b> (Pasal 176 KHI). Anak perempuan non-Muslim terhalang menjadi ahli waris faraidh karena beda agama (Pasal 171 huruf c KHI), namun sesuai <b>Yurisprudensi Tetap MA No. 16 K/AG/2010</b>, ia berhak memperoleh bagian harta peninggalan melalui lembaga <b>Wasiat Wajibah</b> dengan batas maksimal <b>1/3 (sepertiga) bagian</b> (dan tidak melebihi bagian ahli waris sederajat).</li>
          </ul>
        `
      },
      {
        id: 'A4',
        kode: 'Soal A4',
        judul: 'Sita Jaminan, Putusan Serta Merta, Non-Executable & Eksekusi Hadhanah',
        badge: 'Sita & Eksekusi',
        kasus: 'Dalam suatu sengketa harta bersama, Penggugat mendalilkan kekhawatiran aset akan dijual sehingga memohon Sita Jaminan (Conservatoir Beslag) sekaligus Putusan Serta Merta (Uitvoerbaar bij Voorraad) dengan hanya melampirkan kuitansi jual beli di bawah tangan. Pada perkara terpisah yang sudah berkekuatan hukum tetap (inkracht), saat Jurusita melakukan constatering eksekusi riil atas tanah sawah, diketahui objek tanah telah hilang terabrasi menjadi sungai. Sementara pada perkara eksekusi hadhanah, pemegang hak asuh sebelumnya berupaya menghalangi akses temu orang tua lain namun si anak juga menolak keras ikut pemohon eksekusi.',
        cabang: [
          { key: 'a', tanya: 'Uraikan syarat sah pengabulan Sita Jaminan (Pasal 227 HIR) dan Putusan Serta Merta (SEMA 3/2000 jo. SEMA 4/2001), serta jelaskan apakah kuitansi di bawah tangan cukup untuk mengabulkan tuntutan serta merta dan syarat jaminan apa yang mutlak sebelum eksekusi dijalankan!' },
          { key: 'b', tanya: 'Tindakan administratif dan penetapan hukum apa yang wajib diambil Ketua Pengadilan atas objek tanah yang hilang terabrasi saat constatering menurut Buku II MA 2026?' },
          { key: 'c', tanya: 'Bagaimana pendekatan eksekusi putusan hadhanah menurut SEMA Pleno Kamar Agama apabila anak menolak, serta langkah hukum apa yang tersedia bagi orang tua jika pemegang hak asuh sengaja menghalangi akses temu anak (SEMA 1/2017)?' }
        ],
        rambu: `
          <ul>
            <li><b>Poin a:</b> Sita Jaminan (Pasal 227 HIR / 261 RBg) mensyaratkan adanya dugaan beralasan (<i>periculum in mora</i>) bahwa tergugat akan menggelapkan/mengalihkan aset, objek harus jelas batas/identitasnya. Sedangkan Putusan Serta Merta (<b>SEMA 3/2000</b>) bersifat sangat limitatif (misal gugatan berdasar akta otentik atau putusan inkracht terkait), sehingga <b>kuitansi di bawah tangan tidak memenuhi syarat</b> untuk dikabulkan serta merta. Kalaupun putusan serta merta dikabulkan, <b>SEMA 4/2001</b> mewajibkan adanya <b>pemberian jaminan senilai objek eksekusi</b> dari pemohon sebelum eksekusi dilaksanakan.</li>
            <li><b>Poin b:</b> Berdasarkan pedoman eksekusi dalam <b>Buku II MA 2026</b>, apabila saat <i>constatering</i> objek sengketa terbukti telah musnah/hilang secara fisik, Ketua Pengadilan wajib membuat berita acara dan menerbitkan <b>Penetapan Non-Executable</b> setelah mendengar para pihak (pihak pemenang dapat menempuh gugatan ganti rugi secara perdata jika relevan).</li>
            <li><b>Poin c:</b> Sesuai <b>SEMA Pleno Kamar Agama</b>, eksekusi putusan <i>hadhanah</i> wajib dilakukan secara <b>persuasif, edukatif, dan humanis tanpa kekerasan</b> (dilarang memaksa fisik yang menimbulkan trauma psikologis anak). Apabila pemegang hak asuh sengaja menghalangi akses temu orang tua lainnya, sesuai <b>SEMA 1/2017</b> pihak yang dirugikan berhak mengajukan <b>gugatan pencabutan hak hadhanah</b> ke Pengadilan Agama.</li>
          </ul>
        `
      },
      {
        id: 'A5',
        kode: 'Soal A5',
        judul: 'Manajemen Satker, PTSP, Bindalmin, Surat Tercatat & Informasi Publik',
        badge: 'Satker, PTSP & SK KMA',
        kasus: 'Pada sebuah Satuan Kerja (Satker) Pengadilan Agama berpredikat Zona Integritas, muncul tiga persoalan teknis layanan: (1) Tergugat tidak hadir pada sidang pertama, dan dalam pelacakan resi Surat Tercatat PT Pos Indonesia ternyata surat panggilan baru diterima Tergugat 1 hari kerja sebelum hari sidang; (2) Seorang peneliti meminta salinan lengkap putusan cerai gugat beserta risalah catatan musyawarah majelis hakim tanpa pengaburan nama para pihak melalui meja PPID; (3) Terdapat sisa panjar biaya perkara sebesar Rp 450.000,- yang tidak diambil oleh pihak Penggugat setelah melewati 7 bulan sejak putusan berkekuatan hukum tetap (BHT).',
        cabang: [
          { key: 'a', tanya: 'Bagaimana penilaian Majelis Hakim atas keabsahan panggilan Surat Tercatat pada poin (1) ditinjau dari SEMA 2/2023 jo. Pasal 122 HIR?' },
          { key: 'b', tanya: 'Bagaimana keputusan PPID Satker atas dua permintaan dokumen peneliti pada poin (2) ditinjau dari SK KMA No. 2-144/KMA/SK/VIII/2022 (prinsip anonimisasi vs informasi dikecualikan)?' },
          { key: 'c', tanya: 'Bagaimana prosedur pertanggungjawaban keuangan Bindalmin terhadap sisa panjar yang melewati 6 bulan pada poin (3) menurut Buku II MA 2026 (SK KMA 159/2026), serta jelaskan hubungan standar layanan PTSP dengan target penyelesaian perkara SEMA 2/2014 dan e-AC!' }
        ],
        rambu: `
          <ul>
            <li><b>Poin a:</b> Panggilan dinyatakan <b>tidak sah / tidak patut</b>. Berdasarkan <b>SEMA No. 2 Tahun 2023</b> jo. Pasal 122 HIR, panggilan melalui Surat Tercatat PT Pos Indonesia harus sudah diterima oleh pihak paling lambat <b>3 (tiga) hari kerja</b> sebelum hari sidang. Karena hanya berselang 1 hari kerja, Hakim wajib memerintahkan pemanggilan ulang secara sah dan tidak boleh memutus verstek.</li>
            <li><b>Poin b:</b> Berdasarkan <b>SK KMA No. 2-144/KMA/SK/VIII/2022</b>, PPID hanya dapat memberikan salinan putusan cerai gugat yang telah <b>dianonimisasi (dikaburkan identitas pribadi pihak/saksi/anaknya)</b>. Sedangkan permintaan risalah/catatan musyawarah majelis hakim <b>wajib ditolak</b> karena termasuk informasi yang dikecualikan (rahasia majelis hakim).</li>
            <li><b>Poin c:</b> Menurut Pola Bindalmin dalam <b>Buku II MA 2026 (SK KMA 159/2026)</b>, sisa panjar biaya perkara yang tidak diambil dalam tenggang waktu <b>6 bulan</b> setelah pemberitahuan/BHT wajib disetorkan ke Kas Negara sebagai <b>PNBP</b> (Penerimaan Negara Bukan Pajak) melalui Bendahara Penerima. Standar layanan PTSP (SK KMA 026/2012) menjamin transparansi <i>e-Skum</i> dan target penyelesaian perkara tingkat pertama maksimal <b>5 bulan (SEMA 2/2014)</b> hingga penerbitan Akta Cerai Elektronik (<b>e-AC</b> ber-TTE BSrE) yang otentik tanpa stempel basah.</li>
          </ul>
        `
      },
      {
        id: 'A6',
        kode: 'Soal A6',
        judul: 'KEPPH, Pengawasan Atasan Langsung, SIWAS/MKH & Peran IKAHI',
        badge: 'Etik, MKH & IKAHI',
        kasus: 'Hakim X pada Pengadilan Agama memeriksa sengketa waris di mana kuasa hukum Penggugat ternyata adalah adik ipar sepupunya, namun Hakim X tidak mengundurkan diri dan justru sempat mengunggah foto bersama kuasa hukum tersebut serta mengomentari putusan pengadilan lain di media sosial. Di Satker yang sama, seorang petugas PTSP tertangkap melakukan pungli percepatan penerbitan akta cerai dan Ketua PA berdalih tidak pernah tahu karena tidak pernah melakukan pembinaan/pemeriksaan berkala. Pihak yang kalah kemudian melaporkan Hakim X melalui aplikasi SIWAS MA-RI dengan dua aduan: (i) Hakim X keliru menilai bobot keterangan saksi dalam putusannya, dan (ii) Hakim X melanggar etik karena benturan kepentingan dan bertemu pihak.',
        cabang: [
          { key: 'a', tanya: 'Prinsip-prinsip apa saja dalam 10 Prinsip KEPPH (SKB MA & KY 2009) dan Pasal 17 UU Kekuasaan Kehakiman yang dilanggar oleh Hakim X, serta bagaimana sikap seharusnya sejak awal menerima penetapan majelis?' },
          { key: 'b', tanya: 'Bagaimana pertanggungjawaban Ketua PA selaku atasan langsung atas pungli pegawai tersebut berdasarkan PERMA No. 8 Tahun 2016 (kaitkan pula dengan PERMA 7/2016 tentang Disiplin Kerja dan PERMA 9/2016 tentang Penanganan Pengaduan)?' },
          { key: 'c', tanya: 'Jelaskan perbedaan penanganan atas dua laporan di SIWAS MA-RI (teknis yudisial vs pelanggaran etik), sebutkan komposisi Majelis Kehormatan Hakim (MKH) bila diusulkan sanksi pemberhentian, serta jelaskan peran strategis IKAHI (Ikatan Hakim Indonesia) dalam membina integritas, solidaritas profesi, dan menjaga kemandirian kekuasaan kehakiman!' }
        ],
        rambu: `
          <ul>
            <li><b>Poin a:</b> Hakim X melanggar prinsip <b>Berperilaku Adil, Mandiri, Berintegritas Tinggi, Arif dan Bijaksana, serta Menjunjung Tinggi Harga Diri</b> dalam <b>10 Prinsip KEPPH (SKB MA & KY 2009)</b> dan Pasal 17 UU No. 48/2009. Sejak awal menerima penetapan majelis, Hakim X wajib menerapkan <b>hak ingkar sukarela (mengundurkan diri)</b> guna menghindari benturan kepentingan (<i>conflict of interest</i>), serta dilarang berpose dengan pihak berperkara dan mengomentari putusan pengadilan lain di ruang publik/media sosial.</li>
            <li><b>Poin b:</b> Berdasarkan <b>PERMA No. 8 Tahun 2016</b> tentang Pengawasan dan Pembinaan Atasan Langsung (<i>Waskat</i>), Ketua PA <b>tetap turut dimintai pertanggungjawaban dan dijatuhi sanksi</b> karena terbukti lalai tidak pernah melaksanakan pembinaan maupun pengawasan berkala. Hal ini bersinergi dengan <b>PERMA 7/2016</b> (penegakan disiplin jam kerja & tunjangan kinerja) dan <b>PERMA 9/2016</b> (mekanisme pengaduan SIWAS).</li>
            <li><b>Poin c:</b> Aduan (i) mengenai bobot penilaian saksi merupakan ranah <b>teknis yudisial</b> yang tidak dapat diintervensi Bawas/SIWAS dan harus ditempuh lewat upaya hukum (Banding/Kasasi/PK). Aduan (ii) merupakan dugaan <b>pelanggaran kode etik</b> yang diperiksa oleh Bawas MA dan/atau KY. Jika diusulkan pemberhentian tetap, hakim disidangkan di hadapan <b>Majelis Kehormatan Hakim (MKH) beranggotakan 7 orang (3 Hakim Agung MA + 4 Anggota KY)</b>. Sementara <b>IKAHI</b> berperan sebagai organisasi profesi resmi hakim Indonesia dalam membina solidaritas korps, advokasi perlindungan kemandirian/keamanan hakim, serta penguatan kesadaran etik KEPPH di tiap cabang satker.</li>
          </ul>
        `
      }
    ]
  },
  {
    paketId: 'paketB',
    paketLabel: 'PAKET B — Simulasi Selasa Malam (17 Nov)',
    soal: [
      {
        id: 'B1',
        kode: 'Soal B1',
        judul: 'Dispensasi Kawin & Perjanjian Perkawinan Pascamenikah',
        badge: 'PERMA 5/2019 & MK 69/2015',
        kasus: 'Pasangan muda (pria 20 tahun, wanita 17 tahun) mengajukan permohonan Dispensasi Kawin karena alasan mendesak, namun orang tua tidak menghadirkan si anak di persidangan dan Hakim memeriksa memakai toga lengkap. Sementara di perkara lain, sepasang suami-istri yang telah menikah 6 tahun membuat Akta Notaris Pisah Harta (Perjanjian Kawin) dan mencatatkannya di KUA untuk melindungi usaha istri.',
        cabang: [
          { key: 'a', tanya: 'Bagaimana prosedur pemeriksaan Dispensasi Kawin wajib mendengar anak dan tanpa atribut toga menurut PERMA No. 5 Tahun 2019 jo. UU No. 16 Tahun 2019?' },
          { key: 'b', tanya: 'Bagaimana keabsahan perjanjian kawin yang dibuat selama ikatan perkawinan berlangsung menurut Putusan MK No. 69/PUU-XIII/2015?' },
          { key: 'c', tanya: 'Apa syarat agar perjanjian perkawinan pascamenikah tersebut berlaku mengikat terhadap pihak ketiga yang beriktikad baik?' }
        ],
        rambu: `
          <ul>
            <li><b>Poin a:</b> Berdasarkan <b>UU No. 16 Tahun 2019</b>, batas usia minimal kawin adalah 19 tahun bagi pria dan wanita. Menurut Pasal 10–13 <b>PERMA No. 5 Tahun 2019</b>, permohonan Dispensasi Kawin diperiksa oleh <b>Hakim Tunggal</b> dan hakim <b>wajib menunda sidang apabila anak tidak hadir</b> karena wajib mendengar langsung keterangan anak, calon mempelai, dan kedua orang tua/wali. Saat memeriksa anak, hakim dan PP wajib <b>melepaskan atribut persidangan (tanpa toga)</b> demi suasana ramah anak.</li>
            <li><b>Poin b:</b> Akta Pisah Harta tersebut <b>sah secara konstitusional</b>. Berdasarkan <b>Putusan MK No. 69/PUU-XIII/2015</b> yang memperluas makna Pasal 29 UU No. 1 Tahun 1974, perjanjian perkawinan dapat dibuat <b>sebelum, pada saat, maupun selama dalam ikatan perkawinan berlangsung</b> melalui perjanjian tertulis yang disahkan pegawai pencatat nikah atau notaris.</li>
            <li><b>Poin c:</b> Perjanjian perkawinan tersebut wajib <b>dicatatkan pada Pegawai Pencatat Perkawinan (KUA/Dukcapil)</b> guna memenuhi asas publisitas serta berlaku sejak perkawinan dilangsungkan atau tanggal yang ditentukan, sepanjang <b>tidak merugikan kepentingan pihak ketiga yang beriktikad baik</b> (tidak berlaku surut menghapus utang bersama yang timbul sebelum akta dibuat/dicatatkan).</li>
          </ul>
        `
      },
      {
        id: 'B2',
        kode: 'Soal B2',
        judul: 'Mediasi Iktikad Tidak Baik, Verstek, Verzet & Rekonvensi',
        badge: 'PERMA 1/2016 & HIR/RBg',
        kasus: 'Dalam gugatan cerai + harta bersama, pada sidang pertama Penggugat dan Tergugat hadir lalu diperintahkan mediasi. Selama mediasi, Tergugat tidak pernah hadir 2x berturut-turut tanpa alasan sah, sehingga Mediator menyatakan Tergugat beriktikad tidak baik. Di perkara lain yang terpisah, Tergugat tidak pernah hadir sejak sidang pertama hingga diputus Verstek; 10 hari setelah diberitahu isi putusan Verstek, Tergugat mengajukan Verzet sekaligus menyisipkan gugatan Rekonvensi pada jawaban pertamanya.',
        cabang: [
          { key: 'a', tanya: 'Apa akibat hukum jika Tergugat beriktikad tidak baik saat mediasi menurut PERMA No. 1 Tahun 2016, dan bagaimana perbandingannya jika Penggugat yang beriktikad tidak baik?' },
          { key: 'b', tanya: 'Jelaskan syarat dikabulkannya putusan Verstek (Pasal 125 HIR — pembuktian tidak otomatis dikabulkan) serta tenggang waktu pengajuan Verzet (Pasal 129 HIR)!' },
          { key: 'c', tanya: 'Jelaskan syarat formil pengajuan gugatan Rekonvensi (Pasal 132a–b HIR) pada saat jawaban pertama!' }
        ],
        rambu: `
          <ul>
            <li><b>Poin a:</b> Berdasarkan Pasal 23 <b>PERMA No. 1 Tahun 2016</b>, jika <b>Tergugat</b> beriktikad tidak baik dalam mediasi, pemeriksaan perkara <b>tetap dilanjutkan</b>, namun Tergugat dikenai sanksi membayar <b>biaya mediasi</b> (dibebankan dalam putusan akhir/sela). Sebaliknya, jika <b>Penggugat</b> yang beriktikad tidak baik (Pasal 22), gugatan dinyatakan <b>tidak dapat diterima (NO)</b> dan Penggugat dihukum membayar biaya mediasi.</li>
            <li><b>Poin b:</b> Putusan <b>Verstek</b> (Pasal 125 HIR / 149 RBg) hanya dapat mengabulkan gugatan apabila Tergugat telah dipanggil patut tidak hadir tanpa alasan sah, DAN gugatan <b>tidak melawan hak serta beralasan hukum</b> (khusus perkara perceraian/PA tetap wajib pembuktian minimum). Tenggang waktu <b>Verzet</b> (Pasal 129 HIR) adalah <b>14 hari</b> sejak putusan verstek diberitahukan langsung kepada tergugat, atau <b>8 hari</b> setelah teguran (aanmaning) jika tidak diberitahukan langsung. Karena baru 10 hari sejak pemberitahuan langsung, Verzet memenuhi tenggang waktu.</li>
            <li><b>Poin c:</b> Berdasarkan Pasal 132a–132b HIR / 157–158 RBg, gugatan <b>Rekonvensi</b> (gugat balik) wajib diajukan <b>bersama-sama dengan jawaban pertama</b> Tergugat (termasuk pada kesempatan jawaban pertama dalam proses Verzet), dengan memperhatikan kompetensi absolut PA dan keterkaitan objek/pihak. Jika diajukan setelah tahap duplik/pembuktian, rekonvensi tidak dapat diterima.</li>
          </ul>
        `
      },
      {
        id: 'B3',
        kode: 'Soal B3',
        judul: 'Ekonomi Syariah Acara Biasa, Force Majeure, Basyarnas & Hak Tanggungan',
        badge: 'KHES, Arbitrase & UUHT',
        kasus: 'Sebuah PT menggugat Bank Syariah atas pembiayaan Musyarakah senilai Rp 2,5 Miliar dengan agunan Hak Tanggungan (APHT/SHT). Dalam akad terdapat klausula penyelesaian sengketa melalui BASYARNAS, namun PT langsung menggugat ke PA karena mengklaim mengalami force majeure (bencana banjir) sehingga tak sanggup membayar bagi hasil. Bank mengajukan eksepsi kompetensi absolut karena ada klausula arbitrase, dan bersiap melakukan lelang jaminan melalui parate eksekusi.',
        cabang: [
          { key: 'a', tanya: 'Bagaimana sikap Hakim PA atas adanya klausula arbitrase BASYARNAS (UU 30/1999 jo. PERMA 14/2016) serta di mana kewenangan pendaftaran dan fiat eksekusi putusan BASYARNAS?' },
          { key: 'b', tanya: 'Jelaskan perbedaan parameter Wanprestasi (ingkar janji) vs Force Majeure (Keadaan Memaksa) dalam KHES (PERMA No. 2 Tahun 2008)!' },
          { key: 'c', tanya: 'Jelaskan perbedaan mekanisme Parate Eksekusi (Pasal 6 UUHT) vs Titel Eksekutorial SHT (Pasal 14 UUHT) menurut UU No. 4 Tahun 1996!' }
        ],
        rambu: `
          <ul>
            <li><b>Poin a:</b> Berdasarkan Pasal 3 dan Pasal 11 <b>UU No. 30 Tahun 1999</b> tentang Arbitrase & APS, adanya perjanjian/klausula arbitrase yang sah meniadakan hak para pihak untuk mengajukan penyelesaian sengketa ke pengadilan, sehingga Hakim PA <b>wajib menyatakan tidak berwenang mengadili</b> (mengabulkan eksepsi kompetensi absolut arbitrase). Namun untuk <b>pendaftaran (maks 30 hari) dan fiat eksekusi</b> putusan arbitrase syariah (BASYARNAS), kewenangan mutlaknya berada pada <b>Ketua Pengadilan Agama</b> (bukan PN, pasca UU 3/2006 jo. Putusan MK 93/2012 & PERMA 14/2016).</li>
            <li><b>Poin b:</b> Dalam <b>KHES (Pasal 36–41)</b>, <b>Wanprestasi</b> terjadi apabila pihak lalai/sengaja tidak memenuhi prestasi, terlambat, berprestasi tak sesuai akad, atau melakukan hal yang dilarang akad. Sedangkan <b>Keadaan Memaksa (Force Majeure)</b> adalah keadaan di luar kemampuan/kesalahan pihak (bencana alam tak terduga) yang membuat pemenuhan prestasi terhalang secara mutlak/sementara, dengan syarat pihak wajib membuktikan ketiadaan kesalahan serta itikad baik memberitahu pihak lain.</li>
            <li><b>Poin c:</b> <b>Parate Eksekusi (Pasal 6 UUHT)</b> adalah hak pemegang Hak Tanggungan pertama untuk menjual objek hak tanggungan atas kekuasaan sendiri melalui pelelangan umum (KPKNL) apabila debitor wanprestasi tanpa memerlukan fiat Ketua Pengadilan. Sedangkan <b>Titel Eksekutorial (Pasal 14 UUHT)</b> menggunakan kekuatan irah-irah <i>"Demi Keadilan Berdasarkan Ketuhanan Yang Maha Esa"</i> pada Sertifikat Hak Tanggungan (SHT) melalui permohonan fiat eksekusi kepada <b>Ketua Pengadilan Agama</b> (untuk akad syariah) dengan prosedur aanmaning dan sita/lelang eksekusi.</li>
          </ul>
        `
      },
      {
        id: 'B4',
        kode: 'Soal B4',
        judul: 'Wakaf (Ruislag), Hibah Orang Tua & Ahli Waris Pengganti / Aul-Radd',
        badge: 'Wakaf & Faraidh KHI',
        kasus: 'Seorang wakif mewakafkan tanah kepada Nazhir dengan Akta Ikrar Wakaf (AIW). Lima tahun kemudian tanah wakaf terkena proyek jalan tol negara sehingga ahli waris wakif menuntut tanah pengganti dikembalikan menjadi milik keluarga. Di perkara terpisah, pewaris wafat meninggalkan seorang istri, ibu, dua anak perempuan kandung, serta 1 cucu laki-laki dari anak laki-laki yang lebih dahulu meninggal dunia; semasa hidup pewaris juga pernah menghibahkan hampir seluruh kebunnya kepada salah satu anak tanpa persetujuan anak lain.',
        cabang: [
          { key: 'a', tanya: 'Jelaskan larangan pengalihan aset wakaf dan syarat Tukar Guling (Ruislag) menurut UU 41/2004 jo. PP 42/2006 serta status hukum tuntutan ahli waris wakif!' },
          { key: 'b', tanya: 'Jelaskan kedudukan Ahli Waris Pengganti (Pasal 185 KHI — batas maksimalnya) dan identifikasi apakah komposisi ahli waris Istri (1/8), Ibu (1/6), dan 2 Anak Perempuan (2/3) mengalami Aul atau Radd!' },
          { key: 'c', tanya: 'Bagaimana kedudukan hibah orang tua kepada anak yang merugikan bagian ahli waris lain menurut Pasal 211 KHI?' }
        ],
        rambu: `
          <ul>
            <li><b>Poin a:</b> Berdasarkan Pasal 40–41 <b>UU No. 41 Tahun 2004</b> jo. PP 42/2006, harta benda wakaf dilarang dijual, dihibahkan, diwariskan, atau dialihkan, <b>kecuali</b> untuk kepentingan umum sesuai RUTR dengan izin tertulis Menteri Agama atas persetujuan <b>BWI (Badan Wakaf Indonesia)</b> melalui mekanisme <b>Tukar Guling (Ruislag)</b> dengan nilai/manfaat minimal sama atau lebih tinggi. Tuntutan ahli waris wakif <b>harus ditolak</b> karena ikrar wakaf memutus kepemilikan pribadi wakif untuk selamanya (menjadi milik umat/Allah).</li>
            <li><b>Poin b:</b> Cucu laki-laki dari anak laki-laki yang wafat lebih dulu dapat berkedudukan sebagai <b>Ahli Waris Pengganti (Pasal 185 KHI)</b> menggantikan kedudukan orang tuanya, dengan syarat bagiannya <b>tidak boleh melebihi bagian ahli waris yang sederajat</b> dengan yang diganti. Pada komposisi Istri (1/8 = 3/24), Ibu (1/6 = 4/24), dan 2 Anak Perempuan (2/3 = 16/24): total pembilang adalah 3 + 4 + 16 = <b>23/24</b> (kurang dari 1, tersisa 1/24), sehingga bukan <i>Aul</i> melainkan terdapat sisa harta (bila tanpa ashabah mengalami <i>Radd</i>; jika ada cucu laki-laki pengganti anak laki-laki / ashabah, sisa 1/24 tersebut atau porsi sesuai penyesuaian menjadi perhatian dalam perhitungan majelis).</li>
            <li><b>Poin c:</b> Berdasarkan <b>Pasal 211 KHI</b>, <b>hibah dari orang tua kepada anaknya dapat diperhitungkan sebagai warisan</b> (<i>inkorting/perhitungan kompensasi</i>). Hal ini melindungi keadilan proporsional antarahli waris agar hibah semasa hidup tidak menzalimi hak anak/ahli waris lainnya (juga berkaitan dengan batas maksimal 1/3 harta pada hibah Pasal 210 KHI jika kepada pihak lain/melebihi kewajaran).</li>
          </ul>
        `
      },
      {
        id: 'B5',
        kode: 'Soal B5',
        judul: 'Upaya Hukum Kasasi, Pembatasan Ps 45A UU MA, PK 1x & Derden Verzet',
        badge: 'Upaya Hukum & UU MA',
        kasus: 'Perkara gugatan perdata putus di PTA. Pihak yang kalah mengajukan Kasasi pada hari ke-12 namun baru menyerahkan Memori Kasasi pada hari ke-20 setelah pernyataan kasasi. Sementara pada perkara waris lain yang sudah inkracht dan pernah diajukan PK pertama (ditolak MA), pihak yang kalah kembali mendaftarkan PK kedua dengan alasan menemukan novum baru; di sisi lain, seorang pihak ketiga (pembeli beriktikad baik) yang tanahnya ikut disita eksekusi mengajukan perlawanan sebelum lelang dilaksanakan.',
        cabang: [
          { key: 'a', tanya: 'Jelaskan akibat hukum keterlambatan penyerahan Memori Kasasi (batas 14 hari) serta sebutkan perkara apa saja yang dibatasi kasasinya oleh Pasal 45A UU Mahkamah Agung!' },
          { key: 'b', tanya: 'Bagaimana keabsahan PK kedua dalam perkara perdata/PA menurut SEMA 7/2014 jo. SEMA 10/2009 serta satu-satunya pengecualiannya?' },
          { key: 'c', tanya: 'Jelaskan mekanisme dan syarat formal Derden Verzet (Pasal 195 ayat 6 HIR) sebelum eksekusi lelang selesai!' }
        ],
        rambu: `
          <ul>
            <li><b>Poin a:</b> Berdasarkan Pasal 47 <b>UU No. 14 Tahun 1985 jo. UU 5/2004 jo. UU 3/2009</b>, Memori Kasasi wajib diserahkan paling lambat <b>14 hari</b> setelah permohonan kasasi dicatat. Penyerahan di hari ke-20 menyebabkan permohonan kasasi dinyatakan <b>tidak memenuhi syarat formal (tidak dapat diterima / gugur oleh Ketua Pengadilan)</b> karena memori kasasi adalah syarat mutlak. Menurut <b>Pasal 45A UU MA</b>, perkara yang dikecualikan dari upaya kasasi meliputi: (1) putusan praperadilan, (2) perkara pidana dengan ancaman penjara paling lama 1 tahun dan/atau denda, dan (3) perkara TUN yang objek gugatannya berupa keputusan pejabat daerah berlingkup wilayah daerah tersebut (serta perkara khusus seperti Gugatan Sederhana dalam PERMA).</li>
            <li><b>Poin b:</b> Berdasarkan <b>SEMA No. 7 Tahun 2014</b>, PK kedua tidak dibenarkan karena PK dalam perkara perdata/agama hanya boleh diajukan <b>1 (satu) kali</b> (Putusan MK tentang PK berulang hanya berlaku untuk pidana). Satu-satunya pengecualian menurut <b>SEMA No. 10 Tahun 2009</b> adalah apabila terdapat <b>dua putusan pengadilan inkracht yang saling bertentangan</b> mengenai objek sengketa dan pihak yang sama.</li>
            <li><b>Poin c:</b> <b>Derden Verzet</b> (Pasal 195 ayat 6 HIR / 206 ayat 6 RBg) adalah perlawanan pihak ketiga yang hak miliknya ikut disita. Syarat formalnya: pelawan adalah pihak ketiga di luar perkara asal yang memiliki bukti alas hak kepemilikan sah (bukan pemegang gadai/sewa biasa), dan diajukan <b>sebelum eksekusi lelang selesai dilaksanakan</b> (jika sudah terlanjur dilelang, jalannya adalah gugatan perdata biasa).</li>
          </ul>
        `
      },
      {
        id: 'B6',
        kode: 'Soal B6',
        judul: 'Hukum Jinayat Aceh, Prodeo Non-DIPA, Batas 5 Bulan & SMAP',
        badge: 'Qanun, PERMA 1/2014 & SMAP',
        kasus: 'Di Mahkamah Syar\'iyah Aceh, seorang terdakwa tertangkap melakukan jarimah maisir (judi online) dan didampingi penasihat hukum, namun ia mengajukan permohonan pembebasan biaya perkara karena tidak mampu; di wilayah yang sama terjadi perkara ikhtilath di mana pelakunya di bawah umur. Sementara pada tingkat PA lain, sebuah perkara waris dengan 15 tergugat belum putus hingga bulan ke-5 karena proses panggilan antarprovinsi dan pemeriksaan setempat (descente), sedangkan pihak menuding hakim lamban dan melanggar Zona Integritas/SMAP.',
        cabang: [
          { key: 'a', tanya: 'Jelaskan kewenangan Mahkamah Syar\'iyah mengadili jarimah, jenis uqubat pada maisir, serta perlakuan hukum bagi pelaku jarimah di bawah umur menurut Qanun Aceh No. 7/2013 jo. Qanun No. 6/2014!' },
          { key: 'b', tanya: 'Bagaimana mekanisme layanan hukum tidak mampu (Prodeo & Posbakum — PERMA 1/2014) apabila kuota anggaran DIPA pengadilan telah habis terpakai?' },
          { key: 'c', tanya: 'Bagaimana prosedur pelaporan perkara melewati 5 bulan menurut SEMA 2/2014 dan jelaskan implementasi prinsip SMAP (Sistem Manajemen Anti Penyuapan) & Zona Integritas di lingkungan MA!' }
        ],
        rambu: `
          <ul>
            <li><b>Poin a:</b> Berdasarkan <b>Qanun Aceh No. 6/2014 & Qanun No. 7/2013</b> (jo. UU 11/2006), Mahkamah Syar'iyah berwenang mengadili tindak pidana syariat Islam (<i>jarimah</i>), antara lain khamar, maisir, khalwat, ikhtilath, zina, pelecehan seksual, pemerkosaan, qadzaf, liwath, dan musahaqah. Pada jarimah <b>maisir</b>, uqubat ta'zir berupa <b>cambuk, denda emas murni, atau penjara</b> sesuai nilai taruhan/kualifikasi. Untuk pelaku <b>anak di bawah umur</b> (belum 18 tahun / belum menikah), diterapkan perlakuan khusus sistem peradilan pidana anak/Qanun (bimbingan, pengembalian ke orang tua, atau uqubat maksimal 1/3 dari uqubat dewasa serta mengutamakan pembinaan bukan cambuk fisik berat).</li>
            <li><b>Poin b:</b> Berdasarkan Pasal 11 <b>PERMA No. 1 Tahun 2014</b>, apabila anggaran DIPA pembebasan biaya perkara pengadilan telah habis, pencari keadilan yang tidak mampu (dengan SKTM/bukti bansos) tetap <b>wajib dilayani secara cuma-cuma (prodeo murni/biaya nihil)</b> berdasarkan penetapan Ketua Pengadilan, serta berhak atas konsultasi & pembuatan dokumen gratis di <b>Posbakum</b>.</li>
            <li><b>Poin c:</b> Berdasarkan <b>SEMA No. 2 Tahun 2014</b>, batas waktu penyelesaian perkara tingkat pertama adalah <b>5 bulan</b>; apabila melewati 5 bulan karena alasan objektif (15 tergugat antarprovinsi & descente), Majelis Hakim wajib melaporkan keterlambatan beserta alasannya secara tertulis kepada <b>Ketua Pengadilan</b> dengan tembusan KPTA & Dirjen Badilag. Keterbukaan progres SIPP dan pelaporan berkala tersebut sejalan dengan standar <b>Zona Integritas (WBK/WBBM)</b> dan <b>SMAP (ISO 37001)</b> yang mencegah suap, gratifikasi, serta menjamin layanan transparan bebas pungli.</li>
          </ul>
        `
      }
    ]
  }
];

window.stateEssayCakim = {
    activePaketId: 'paketA',
    activeSoalId: 'A1',
    showRambu: {}, // { A1: true/false }
    showNilai: {}, // { A1: true/false }
    answers: {},   // { A1: { a: '...', b: '...', c: '...' } }
    fontSize: 15,
    timerSeconds: 0,
    timerRunning: false,
    timerInterval: null
};

try {
    const savedEssay = localStorage.getItem('protama_essay_cakim_v1');
    if (savedEssay) {
        const parsed = JSON.parse(savedEssay);
        window.stateEssayCakim.answers = parsed.answers || {};
        window.stateEssayCakim.showNilai = parsed.showNilai || {};
        if (parsed.activePaketId) window.stateEssayCakim.activePaketId = parsed.activePaketId;
        if (parsed.activeSoalId) window.stateEssayCakim.activeSoalId = parsed.activeSoalId;
    }
} catch(e) {}

window.saveStateEssayCakim = function() {
    try {
        localStorage.setItem('protama_essay_cakim_v1', JSON.stringify({
            answers: window.stateEssayCakim.answers,
            showNilai: window.stateEssayCakim.showNilai,
            activePaketId: window.stateEssayCakim.activePaketId,
            activeSoalId: window.stateEssayCakim.activeSoalId
        }));
    } catch(e) {}
};

window.getEssayWordCount = function(str) {
    if (!str || !str.trim()) return 0;
    return str.trim().split(/\s+/).length;
};

// =========================================================================
// RUBRIK AUTO-SCORER YUDISIAL (12 SOAL x 3 CABANG = 36 INDIKATOR SET)
// =========================================================================
window.ESSAY_RUBRIK_CAKIM = {
    A1: {
        a: [
            { label: 'Eksepsi absolut Bank wajib ditolak', patterns: ['ditolak', 'tolak eksepsi', 'menolak eksepsi'] },
            { label: 'Pasal 49 UU Peradilan Agama (kewenangan absolut Eksyar PA)', patterns: ['pasal 49', 'uu no.? 3', 'uu 3/2006', 'uu 50/2009', 'kewenangan absolut', 'kompetensi absolut'] },
            { label: 'Putusan MK No. 93/PUU-X/2012 (hapus choice of forum)', patterns: ['93/puu', 'putusan mk', 'hak opsi', 'choice of forum'] },
            { label: 'Asas kebebasan berkontrak tidak boleh menyimpangi kompetensi absolut', patterns: ['kebebasan berkontrak', 'dwingend', 'memaksa', 'tidak dapat menyimpangi', 'tidak boleh menyimpangi'] }
        ],
        b: [
            { label: 'Sah melalui Gugatan Sederhana (plafon maks Rp 500 juta)', patterns: ['500', 'sah', 'memenuhi syarat', 'di bawah'] },
            { label: 'PERMA 14/2016 jo. PERMA 4/2019 (Hakim Tunggal & maks 25 hari kerja)', patterns: ['hakim tunggal', '25 hari', 'perma 14', 'perma 4'] },
            { label: 'PERMA 7/2022: e-Litigasi tetap dilanjutkan tanpa veto Tergugat', patterns: ['perma 7', 'tetap dilanjutkan', 'dilanjutkan secara elektronik', 'tanpa persetujuan', 'veto'] }
        ],
        c: [
            { label: 'Upaya hukumnya hanya Keberatan (tidak ada Banding/Kasasi/PK)', patterns: ['keberatan', 'tidak ada banding', 'bukan banding'] },
            { label: 'Tenggang waktu maksimal 7 hari kerja', patterns: ['7 hari', 'tujuh hari'] },
            { label: 'Diputus final oleh Majelis Hakim pengadilan tingkat pertama yang sama', patterns: ['majelis hakim', 'tingkat pertama', 'final'] }
        ]
    },
    A2: {
        a: [
            { label: 'Gugatan cerai dapat dikabulkan', patterns: ['dapat dikabulkan', 'dikabulkan'] },
            { label: 'SEMA 1/2022 jo. SEMA 3/2023 (syarat pisah 6 bulan)', patterns: ['sema 1/2022', 'sema no.? 1', 'sema 3/2023', 'sema no.? 3', '6 bulan', 'enam bulan'] },
            { label: 'Pengecualian tegas karena adanya fakta KDRT & bukti visum', patterns: ['kdrt', 'kekerasan dalam rumah tangga', 'visum', 'pengecualian', 'dikecualikan'] }
        ],
        b: [
            { label: 'Boleh / berwenang secara ex-officio (bukan ultra petita terlarang)', patterns: ['boleh', 'berwenang', 'dibenarkan', 'ex-officio', 'ex officio', 'ultra petita'] },
            { label: 'PERMA 3/2017 jo. SEMA 3/2018 & SEMA 2/2019 (syarat istri tidak nusyuz)', patterns: ['perma 3/2017', 'sema 3/2018', 'sema 2/2019', 'nusyuz', 'iddah', 'mut\'ah', 'mutah'] },
            { label: 'Nafkah anak: kenaikan 10%–20% per tahun di luar pendidikan & kesehatan (SEMA 3/2015 jo. 3/2023)', patterns: ['10%', '20%', '10-20', 'kenaikan', 'sema 3/2015', '21 tahun', 'dewasa'] }
        ],
        c: [
            { label: 'Gugatan harta bersama objek KPR dinyatakan Tidak Dapat Diterima (NO)', patterns: ['tidak dapat diterima', 'niet ontvankelijke', '\\bno\\b'] },
            { label: 'SEMA No. 3 Tahun 2018 (objek masih agunan / kredit belum lunas)', patterns: ['sema 3/2018', 'sema no.? 3', 'agunan', 'hak tanggungan', 'belum lunas', 'pihak ketiga', 'kreditur', 'bank'] }
        ]
    },
    A3: {
        a: [
            { label: 'Permohonan itsbat nikah poligami siri dinyatakan Tidak Dapat Diterima (NO)', patterns: ['tidak dapat diterima', 'niet ontvankelijke', '\\bno\\b', 'ditolak'] },
            { label: 'SEMA No. 3 Tahun 2018 & Pasal 3–5 UU 1/1974 (cegah penyelundupan hukum)', patterns: ['sema 3/2018', 'sema no.? 3', 'uu 1/1974', 'uu no.? 1', 'izin poligami', 'penyelundupan hukum'] }
        ],
        b: [
            { label: 'Putusan MK No. 46/PUU-VIII/2010 (hubungan keperdataan via bukti ilmiah/DNA)', patterns: ['46/puu', 'putusan mk', 'keperdataan', 'dna', 'ilmu pengetahuan'] },
            { label: 'Hak nafkah/penghidupan & wasiat wajibah (bukan nasab/waris faraidh murni)', patterns: ['wasiat wajibah', 'nafkah', 'fatwa mui', 'nasab'] },
            { label: 'Upaya formil yang tepat: Permohonan Asal-Usul Anak', patterns: ['asal-usul anak', 'asal usul anak'] }
        ],
        c: [
            { label: 'Istri sah mendapat 1/8 bagian (Pasal 180 KHI)', patterns: ['1/8', 'seperdelapan', '180'] },
            { label: 'Anak laki-laki Muslim menjadi ashabah (Pasal 176 KHI)', patterns: ['ashabah', 'asabah', 'sisa', '176'] },
            { label: 'Anak perempuan non-Muslim terhalang faraidh (Pasal 171 KHI) → dapat Wasiat Wajibah', patterns: ['non-muslim', 'beda agama', 'wasiat wajibah', '16 k/ag/2010', 'yurisprudensi'] },
            { label: 'Batas maksimal Wasiat Wajibah 1/3 bagian', patterns: ['1/3', 'sepertiga'] }
        ]
    },
    A4: {
        a: [
            { label: 'Syarat Sita Jaminan (Pasal 227 HIR / 261 RBg): dugaan penggelapan & objek jelas', patterns: ['227', '261', 'menggelapkan', 'mengalihkan', 'periculum', 'khawatir'] },
            { label: 'Putusan Serta Merta (SEMA 3/2000) limitatif; kuitansi bawah tangan tidak cukup', patterns: ['sema 3/2000', 'sema no.? 3', 'tidak memenuhi', 'tidak cukup', 'akta otentik', 'bawah tangan'] },
            { label: 'SEMA 4/2001: wajib jaminan senilai objek sebelum eksekusi dijalankan', patterns: ['sema 4/2001', 'sema no.? 4', 'jaminan', 'senilai'] }
        ],
        b: [
            { label: 'Ketua Pengadilan menerbitkan Penetapan Non-Executable (setelah berita acara constatering)', patterns: ['non-executable', 'non executable', 'tidak dapat dieksekusi', 'berita acara', 'constatering'] },
            { label: 'Dasar Buku II MA 2026 & mendengar para pihak', patterns: ['buku ii', 'ketua pengadilan', 'mendengar', 'ganti rugi'] }
        ],
        c: [
            { label: 'Eksekusi hadhanah wajib persuasif, edukatif, humanis tanpa kekerasan (SEMA Pleno)', patterns: ['persuasif', 'edukatif', 'humanis', 'tanpa kekerasan', 'trauma', 'paksaan'] },
            { label: 'SEMA 1/2017: gugatan pencabutan hak hadhanah jika halangi akses temu', patterns: ['sema 1/2017', 'sema no.? 1', 'pencabutan', 'mencabut', 'akses'] }
        ]
    },
    A5: {
        a: [
            { label: 'Panggilan dinyatakan tidak sah / tidak patut', patterns: ['tidak sah', 'tidak patut', 'batal'] },
            { label: 'SEMA 2/2023 jo. Pasal 122 HIR: minimal 3 hari kerja sebelum sidang', patterns: ['sema 2/2023', 'sema no.? 2', '122 hir', '3 hari', 'tiga hari'] },
            { label: 'Wajib panggil ulang & dilarang memutus verstek', patterns: ['panggil ulang', 'pemanggilan ulang', 'verstek'] }
        ],
        b: [
            { label: 'SK KMA No. 2-144/KMA/SK/VIII/2022', patterns: ['2-144', '144', 'sk kma'] },
            { label: 'Salinan putusan diberikan dengan anonimisasi (pengaburan identitas)', patterns: ['anonimisasi', 'dikaburkan', 'pengaburan'] },
            { label: 'Risalah musyawarah majelis hakim wajib ditolak (informasi dikecualikan / rahasia)', patterns: ['ditolak', 'dikecualikan', 'rahasia'] }
        ],
        c: [
            { label: 'Sisa panjar lewat 6 bulan disetor ke Kas Negara sebagai PNBP (Buku II MA / SK KMA 159/2026)', patterns: ['6 bulan', 'enam bulan', 'pnbp', 'kas negara', '159/2026', 'buku ii'] },
            { label: 'PTSP (SK KMA 026/2012), target 5 bulan (SEMA 2/2014), & e-AC ber-TTE BSrE', patterns: ['ptsp', '5 bulan', 'lima bulan', 'sema 2/2014', 'e-ac', 'tte', 'bsre'] }
        ]
    },
    A6: {
        a: [
            { label: 'Pelanggaran prinsip KEPPH (Adil, Mandiri, Berintegritas, Arif Bijaksana, Harga Diri)', patterns: ['kepph', 'adil', 'mandiri', 'berintegritas', 'arif', 'harga diri', 'skb'] },
            { label: 'Pasal 17 UU 48/2009: wajib hak ingkar / mengundurkan diri (conflict of interest)', patterns: ['pasal 17', 'hak ingkar', 'mengundurkan diri', 'benturan kepentingan', 'conflict of interest'] },
            { label: 'Larangan berfoto dengan pihak & mengomentari putusan lain di medsos', patterns: ['foto', 'medsos', 'media sosial', 'mengomentari'] }
        ],
        b: [
            { label: 'PERMA 8/2016 (Waskat): Ketua PA turut dimintai pertanggungjawaban & dijatuhi sanksi karena lalai', patterns: ['perma 8', 'waskat', 'atasan langsung', 'turut', 'lalai', 'sanksi'] },
            { label: 'Sinergi PERMA 7/2016 (disiplin kerja) & PERMA 9/2016 (pengaduan/SIWAS)', patterns: ['perma 7', 'perma 9', 'siwas', 'disiplin'] }
        ],
        c: [
            { label: 'Aduan (i) ranah teknis yudisial → upaya hukum (Banding/Kasasi/PK); Aduan (ii) etik → Bawas/KY', patterns: ['teknis yudisial', 'upaya hukum', 'kode etik', 'bawas', 'ky', 'komisi yudisial'] },
            { label: 'Komposisi MKH: 7 orang (3 Hakim Agung MA + 4 Anggota KY)', patterns: ['7 orang', 'tujuh orang', '3 hakim agung', '4 anggota ky', 'mkh'] },
            { label: 'Peran strategis IKAHI (solidaritas korps, advokasi kemandirian, penguatan etik)', patterns: ['ikahi', 'solidaritas', 'advokasi', 'kemandirian'] }
        ]
    },
    B1: {
        a: [
            { label: 'UU 16/2019 (batas usia kawin 19 tahun) & Hakim Tunggal (PERMA 5/2019)', patterns: ['uu 16/2019', '19 tahun', 'perma 5/2019', 'hakim tunggal'] },
            { label: 'Wajib tunda sidang jika anak tidak hadir & mendengar langsung keterangan anak', patterns: ['tunda', 'menunda', 'mendengar langsung', 'anak hadir'] },
            { label: 'Melepaskan atribut persidangan / tanpa toga (suasana ramah anak)', patterns: ['tanpa toga', 'melepaskan atribut', 'melepas toga', 'ramah anak'] }
        ],
        b: [
            { label: 'Sah secara konstitusional', patterns: ['sah', 'konstitusional'] },
            { label: 'Putusan MK No. 69/PUU-XIII/2015 (perluas Pasal 29 UU 1/1974)', patterns: ['69/puu', 'putusan mk', 'pasal 29'] },
            { label: 'Dapat dibuat sebelum, pada saat, atau selama ikatan perkawinan berlangsung', patterns: ['sebelum', 'selama', 'ikatan perkawinan', 'pascamenikah'] }
        ],
        c: [
            { label: 'Wajib dicatatkan di Pegawai Pencatat Perkawinan (KUA / Dukcapil) — asas publisitas', patterns: ['dicatatkan', 'pencatatan', 'kua', 'dukcapil', 'publisitas'] },
            { label: 'Tidak merugikan kepentingan pihak ketiga beriktikad baik (tidak hapus utang sebelumnya)', patterns: ['pihak ketiga', 'iktikad baik', 'tidak merugikan', 'utang'] }
        ]
    },
    B2: {
        a: [
            { label: 'PERMA 1/2016: Tergugat iktikad tidak baik → pemeriksaan lanjut & bayar biaya mediasi', patterns: ['perma 1/2016', 'pasal 23', 'tetap dilanjutkan', 'dilanjutkan', 'biaya mediasi'] },
            { label: 'Perbandingan Penggugat iktikad tidak baik (Pasal 22) → gugatan Tidak Dapat Diterima (NO) + biaya mediasi', patterns: ['pasal 22', 'tidak dapat diterima', '\\bno\\b'] }
        ],
        b: [
            { label: 'Verstek (Pasal 125 HIR / 149 RBg): gugatan tidak melawan hak & beralasan hukum (wajib pembuktian di PA)', patterns: ['125 hir', '149 rbg', 'tidak melawan hak', 'beralasan', 'pembuktian'] },
            { label: 'Tenggang waktu Verzet (Pasal 129 HIR): 14 hari (diberitahu langsung) atau 8 hari setelah aanmaning', patterns: ['129 hir', '14 hari', '8 hari', 'aanmaning', 'memenuhi'] }
        ],
        c: [
            { label: 'Pasal 132a–132b HIR / 157–158 RBg', patterns: ['132a', '132b', '157', '158'] },
            { label: 'Wajib diajukan bersama jawaban pertama (termasuk dalam Verzet)', patterns: ['jawaban pertama', 'bersama-sama', 'bersama jawaban'] },
            { label: 'Memperhatikan kompetensi absolut PA & lewat tahap duplik tidak dapat diterima', patterns: ['kompetensi absolut', 'keterkaitan', 'duplik', 'tidak dapat diterima'] }
        ]
    },
    B3: {
        a: [
            { label: 'UU 30/1999 (Pasal 3 & 11): Hakim PA wajib menyatakan tidak berwenang mengadili', patterns: ['uu 30/1999', 'pasal 3', 'pasal 11', 'tidak berwenang', 'mengabulkan eksepsi'] },
            { label: 'Pendaftaran (maks 30 hari) & fiat eksekusi putusan BASYARNAS di Ketua Pengadilan Agama', patterns: ['ketua pengadilan agama', 'ketua pa', '30 hari', 'fiat eksekusi', 'basyarnas'] }
        ],
        b: [
            { label: 'Wanprestasi (KHES Ps 36–41): lalai/sengaja tidak berprestasi, terlambat, atau melanggar akad', patterns: ['khes', 'lalai', 'terlambat', 'tidak sesuai', 'pasal 36'] },
            { label: 'Force Majeure: di luar kemampuan/kesalahan (bencana), wajib buktikan ketiadaan salah & itikad baik memberitahu', patterns: ['di luar kemampuan', 'bencana', 'membuktikan', 'memberitahu', 'iktikad baik'] }
        ],
        c: [
            { label: 'Parate Eksekusi (Pasal 6 UUHT): jual sendiri via lelang KPKNL tanpa fiat Ketua Pengadilan', patterns: ['pasal 6', 'kekuasaan sendiri', 'tanpa fiat', 'kpknl', 'lelang'] },
            { label: 'Titel Eksekutorial (Pasal 14 UUHT): berdasar irah-irah SHT lewat permohonan fiat Ketua PA (aanmaning & sita)', patterns: ['pasal 14', 'irah-irah', 'demi keadilan', 'fiat', 'aanmaning', 'sht'] }
        ]
    },
    B4: {
        a: [
            { label: 'Pasal 40–41 UU 41/2004 jo. PP 42/2006: harta wakaf dilarang dialihkan kecuali kepentingan umum (RUTR)', patterns: ['uu 41/2004', 'pp 42/2006', 'dilarang', 'kepentingan umum', 'rutr'] },
            { label: 'Syarat Ruislag (Tukar Guling): izin Menteri Agama atas persetujuan BWI, nilai minimal sama/lebih tinggi', patterns: ['ruislag', 'tukar guling', 'menteri agama', 'bwi', 'badan wakaf'] },
            { label: 'Tuntutan ahli waris wakif ditolak (kepemilikan pribadi terputus sejak ikrar wakaf)', patterns: ['ditolak', 'putus', 'terputus', 'ikrar wakaf'] }
        ],
        b: [
            { label: 'Ahli Waris Pengganti (Pasal 185 KHI): bagian cucu tidak melebihi ahli waris sederajat', patterns: ['185', 'ahli waris pengganti', 'tidak boleh melebihi', 'sederajat'] },
            { label: 'Perhitungan Istri 3/24 + Ibu 4/24 + 2 Anak Pr 16/24 = 23/24 (bukan Aul, tersisa 1/24)', patterns: ['23/24', '1/24', 'bukan aul', 'radd', 'sisa'] }
        ],
        c: [
            { label: 'Pasal 211 KHI: hibah orang tua kepada anak dapat diperhitungkan sebagai warisan', patterns: ['211', 'diperhitungkan sebagai warisan', 'warisan', 'inkorting'] },
            { label: 'Melindungi keadilan proporsional antarahli waris (kaitkan batas 1/3 Pasal 210 KHI)', patterns: ['keadilan', 'proporsional', '210', '1/3', 'sepertiga'] }
        ]
    },
    B5: {
        a: [
            { label: 'Pasal 47 UU MA: batas Memori Kasasi 14 hari → hari ke-20 tidak dapat diterima / gugur', patterns: ['14 hari', 'empat belas', 'pasal 47', 'tidak dapat diterima', 'gugur', 'tidak memenuhi syarat'] },
            { label: 'Pasal 45A UU MA: praperadilan, pidana maks 1 tahun/denda, TUN pejabat daerah (& Gugatan Sederhana)', patterns: ['45a', 'praperadilan', '1 tahun', 'tun', 'gugatan sederhana'] }
        ],
        b: [
            { label: 'SEMA 7/2014: PK perdata/agama hanya boleh diajukan 1 kali (PK kedua tidak dibenarkan)', patterns: ['sema 7/2014', 'sema no.? 7', '1 kali', 'satu kali', 'tidak dibenarkan'] },
            { label: 'Pengecualian SEMA 10/2009: terdapat dua putusan inkracht yang saling bertentangan', patterns: ['sema 10/2009', 'sema no.? 10', 'dua putusan', 'saling bertentangan', 'inkracht'] }
        ],
        c: [
            { label: 'Derden Verzet (Pasal 195 ayat 6 HIR / 206 ayat 6 RBg): pelawan pihak ketiga di luar perkara asal', patterns: ['195', '206', 'pihak ketiga', 'di luar perkara'] },
            { label: 'Memiliki alas hak kepemilikan sah & diajukan sebelum eksekusi lelang selesai', patterns: ['alas hak', 'kepemilikan', 'sebelum lelang', 'sebelum eksekusi'] }
        ]
    },
    B6: {
        a: [
            { label: 'Qanun 6/2014 & 7/2013: kewenangan jarimah (khamar, maisir, khalwat, ikhtilath, zina, dll.)', patterns: ['qanun', '6/2014', '7/2013', 'jarimah'] },
            { label: 'Uqubat maisir: cambuk, denda emas murni, atau penjara', patterns: ['cambuk', 'emas', 'penjara'] },
            { label: 'Pelaku anak (<18 th): sistem peradilan anak & uqubat maks 1/3 dewasa / pembinaan', patterns: ['1/3', 'sepertiga', '18 tahun', 'pembinaan', 'orang tua', 'peradilan pidana anak'] }
        ],
        b: [
            { label: 'PERMA 1/2014 (Pasal 11): meski anggaran DIPA habis, wajib dilayani cuma-cuma (prodeo murni)', patterns: ['perma 1/2014', 'pasal 11', 'cuma-cuma', 'prodeo murni', 'biaya nihil', 'tetap dilayani'] },
            { label: 'Syarat SKTM/bansos, penetapan Ketua Pengadilan, & layanan konsultasi Posbakum gratis', patterns: ['sktm', 'ketua pengadilan', 'posbakum'] }
        ],
        c: [
            { label: 'SEMA 2/2014 (batas 5 bulan): wajib lapor tertulis ke Ketua PA tembusan KPTA & Dirjen Badilag', patterns: ['sema 2/2014', '5 bulan', 'lima bulan', 'melaporkan', 'kpta', 'badilag'] },
            { label: 'Sejalan Zona Integritas (WBK/WBBM) & SMAP ISO 37001 (cegah suap/pungli, transparansi SIPP)', patterns: ['zona integritas', 'wbk', 'smap', '37001', 'sipp', 'suap', 'pungli'] }
        ]
    }
};

window.evaluateEssayCabang = function(soalId, cabangKey, textVal) {
    const rubrikSoal = window.ESSAY_RUBRIK_CAKIM[soalId];
    const criteria = (rubrikSoal && rubrikSoal[cabangKey]) || [];
    const raw = (textVal || '').trim();
    const wc = window.getEssayWordCount(raw);
    if (!raw || wc === 0) {
        return { score: 0, wc: 0, matched: [], missed: criteria.map(c => c.label) };
    }
    const norm = raw.toLowerCase();
    const matched = [];
    const missed = [];
    criteria.forEach(item => {
        const hit = item.patterns.some(pat => new RegExp(pat, 'i').test(norm));
        if (hit) matched.push(item.label);
        else missed.push(item.label);
    });
    const substansiScore = criteria.length > 0 ? Math.round((matched.length / criteria.length) * 80) : 80;
    const strukturScore = wc >= 35 ? 20 : (wc >= 20 ? 15 : (wc >= 10 ? 10 : 5));
    return {
        score: Math.min(100, substansiScore + strukturScore),
        wc: wc,
        matched: matched,
        missed: missed
    };
};

window.evaluateEssaySoal = function(soalId) {
    const ans = window.stateEssayCakim.answers[soalId] || { a: '', b: '', c: '' };
    const a = window.evaluateEssayCabang(soalId, 'a', ans.a);
    const b = window.evaluateEssayCabang(soalId, 'b', ans.b);
    const c = window.evaluateEssayCabang(soalId, 'c', ans.c);
    const total = Math.round((a.score + b.score + c.score) / 3);
    return { total: total, cabang: { a: a, b: b, c: c } };
};

window.getEssayGradeBadge = function(score) {
    if (score >= 85) return { label: 'Sangat Memuaskan (Lulus Terbaik)', color: '#047857', bg: 'rgba(16,185,129,0.14)' };
    if (score >= 75) return { label: 'Memuaskan (Memenuhi Standar Hakim)', color: '#0369a1', bg: 'rgba(14,165,233,0.14)' };
    if (score >= 60) return { label: 'Cukup (Lengkapi Dasar Hukum)', color: '#b45309', bg: 'rgba(245,158,11,0.16)' };
    return { label: 'Perlu Pendalaman', color: '#b91c1c', bg: 'rgba(239,68,68,0.14)' };
};

window.nilaiEssayCakim = function(soalId) {
    window.stateEssayCakim.showNilai[soalId] = true;
    window.saveStateEssayCakim();
    window.renderSidebarEssayCakim();
    window.renderStageEssayCakim();
};

window.isEssaySoalAnswered = function(soalId) {
    const ans = window.stateEssayCakim.answers[soalId];
    if (!ans) return false;
    return (ans.a && ans.a.trim().length > 10) ||
           (ans.b && ans.b.trim().length > 10) ||
           (ans.c && ans.c.trim().length > 10);
};

window.updateStatsEssayCakim = function() {
    let totalSoal = 0;
    let totalTerjawab = 0;
    let totalKata = 0;

    window.DATA_ESSAY_CAKIM.forEach(pkt => {
        pkt.soal.forEach(s => {
            totalSoal++;
            if (window.isEssaySoalAnswered(s.id)) totalTerjawab++;
            const ans = window.stateEssayCakim.answers[s.id];
            if (ans) {
                totalKata += window.getEssayWordCount(ans.a) + window.getEssayWordCount(ans.b) + window.getEssayWordCount(ans.c);
            }
        });
    });

    const elDone = document.getElementById('essayStatDone');
    const elWords = document.getElementById('essayStatWords');
    if (elDone) elDone.textContent = totalTerjawab + ' / ' + totalSoal;
    if (elWords) elWords.textContent = totalKata + ' Kata';
};

window.renderSidebarEssayCakim = function() {
    const nav = document.getElementById('essayNavList');
    if (!nav) return;
    let html = '';

    window.DATA_ESSAY_CAKIM.forEach(pkt => {
        html += `<div style="font-size:0.72rem; font-weight:800; color:#64748b; text-transform:uppercase; letter-spacing:0.6px; margin:12px 4px 6px 4px;">${pkt.paketLabel}</div>`;
        pkt.soal.forEach(s => {
            const isActive = window.stateEssayCakim.activeSoalId === s.id;
            const isDone = window.isEssaySoalAnswered(s.id);
            const isGraded = !!(window.stateEssayCakim.showNilai && window.stateEssayCakim.showNilai[s.id]);
            const scoreVal = isGraded ? window.evaluateEssaySoal(s.id).total : null;
            const pillText = isGraded ? (`★ ${scoreVal}/100`) : (isDone ? '✓ Terisi' : 'Kosong');
            html += `
                <div class="essay-nav-item ${isActive ? 'active' : ''} ${isDone ? 'done' : ''}"
                     onclick="window.selectSoalEssayCakim('${pkt.paketId}', '${s.id}')">
                    <div style="flex:1;">
                        <div style="font-size:0.72rem; font-weight:800; opacity:0.85;">${s.kode}</div>
                        <div style="font-size:0.84rem; font-weight:700; line-height:1.3;">${s.judul}</div>
                    </div>
                    <span class="essay-nav-pill">${pillText}</span>
                </div>
            `;
        });
    });

    nav.innerHTML = html;
    window.updateStatsEssayCakim();
};

window.selectSoalEssayCakim = function(paketId, soalId) {
    window.stateEssayCakim.activePaketId = paketId;
    window.stateEssayCakim.activeSoalId = soalId;
    window.saveStateEssayCakim();
    const ov = document.getElementById('essayCakimOverlay');
    if (ov) ov.classList.remove('essay-sidebar-open');
    window.renderSidebarEssayCakim();
    window.renderStageEssayCakim();
    const ws = document.getElementById('essayWorkspace');
    if (ws) ws.scrollTop = 0;
};

window.onInputEssayCakim = function(soalId, cabangKey, val) {
    if (!window.stateEssayCakim.answers[soalId]) {
        window.stateEssayCakim.answers[soalId] = { a: '', b: '', c: '' };
    }
    window.stateEssayCakim.answers[soalId][cabangKey] = val;
    window.saveStateEssayCakim();
    const wcEl = document.getElementById('essayWc_' + soalId + '_' + cabangKey);
    if (wcEl) wcEl.textContent = window.getEssayWordCount(val) + ' kata';
    window.updateStatsEssayCakim();
    // Update pill status without full re-render
    const navItems = document.querySelectorAll('#essayNavList .essay-nav-item.active .essay-nav-pill');
    if (navItems.length > 0) {
        navItems[0].textContent = window.isEssaySoalAnswered(soalId) ? '✓ Terisi' : 'Kosong';
    }
};

window.toggleRambuEssayCakim = function(soalId) {
    window.stateEssayCakim.showRambu[soalId] = !window.stateEssayCakim.showRambu[soalId];
    window.renderStageEssayCakim();
};

window.salinJawabanPaketEssay = function() {
    const pkt = window.DATA_ESSAY_CAKIM.find(p => p.paketId === window.stateEssayCakim.activePaketId);
    if (!pkt) return;
    let textOut = '=== ' + pkt.paketLabel + ' ===\n\n';
    pkt.soal.forEach(s => {
        const ans = window.stateEssayCakim.answers[s.id] || { a: '', b: '', c: '' };
        textOut += s.kode + ' — ' + s.judul + '\n';
        textOut += 'a) ' + (ans.a || '(belum diisi)') + '\n';
        textOut += 'b) ' + (ans.b || '(belum diisi)') + '\n';
        textOut += 'c) ' + (ans.c || '(belum diisi)') + '\n\n';
    });
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(textOut).then(() => {
            if (typeof PROTAMA !== 'undefined' && PROTAMA.alert) {
                PROTAMA.alert('Berhasil Disalin!', 'Seluruh jawaban ' + pkt.paketLabel + ' telah disalin ke clipboard. Tinggal paste ke chat untuk dikoreksi!', 'success');
            } else {
                alert('Seluruh jawaban ' + pkt.paketLabel + ' berhasil disalin ke clipboard!');
            }
        });
    } else {
        alert('Salin manual dari kotak teks atau gunakan tombol Cetak PDF.');
    }
};

window.toggleTimerEssayCakim = function() {
    const btn = document.getElementById('btnEssayTimer');
    if (window.stateEssayCakim.timerRunning) {
        clearInterval(window.stateEssayCakim.timerInterval);
        window.stateEssayCakim.timerRunning = false;
        if (btn) btn.innerHTML = '<i class="fas fa-play"></i> Lanjut Timer';
    } else {
        window.stateEssayCakim.timerRunning = true;
        if (btn) btn.innerHTML = '<i class="fas fa-pause"></i> Jeda Timer';
        window.stateEssayCakim.timerInterval = setInterval(() => {
            window.stateEssayCakim.timerSeconds++;
            const mins = String(Math.floor(window.stateEssayCakim.timerSeconds / 60)).padStart(2, '0');
            const secs = String(window.stateEssayCakim.timerSeconds % 60).padStart(2, '0');
            const disp = document.getElementById('essayTimerDisplay');
            if (disp) disp.textContent = mins + ':' + secs;
        }, 1000);
    }
};

window.resetTimerEssayCakim = function() {
    clearInterval(window.stateEssayCakim.timerInterval);
    window.stateEssayCakim.timerRunning = false;
    window.stateEssayCakim.timerSeconds = 0;
    const disp = document.getElementById('essayTimerDisplay');
    const btn = document.getElementById('btnEssayTimer');
    if (disp) disp.textContent = '00:00';
    if (btn) btn.innerHTML = '<i class="fas fa-play"></i> Mulai Timer';
};

window.toggleDarkEssayCakim = function() {
    const ov = document.getElementById('essayCakimOverlay');
    if (!ov) return;
    ov.classList.toggle('essay-dark');
    const isDark = ov.classList.contains('essay-dark');
    const btn = document.getElementById('btnEssayDark');
    if (btn) btn.innerHTML = isDark ? '<i class="fas fa-sun"></i> Terang' : '<i class="fas fa-moon"></i> Gelap';
};

window.changeFontEssayCakim = function(delta) {
    window.stateEssayCakim.fontSize = Math.max(13, Math.min(20, window.stateEssayCakim.fontSize + delta));
    window.renderStageEssayCakim();
};

window.renderStageEssayCakim = function() {
    const stage = document.getElementById('essayStage');
    if (!stage) return;

    const pkt = window.DATA_ESSAY_CAKIM.find(p => p.paketId === window.stateEssayCakim.activePaketId) || window.DATA_ESSAY_CAKIM[0];
    const soal = pkt.soal.find(s => s.id === window.stateEssayCakim.activeSoalId) || pkt.soal[0];
    const ans = window.stateEssayCakim.answers[soal.id] || { a: '', b: '', c: '' };
    const isRambuOpen = !!window.stateEssayCakim.showRambu[soal.id];
    const isNilaiOpen = !!(window.stateEssayCakim.showNilai && window.stateEssayCakim.showNilai[soal.id]);
    const evalSoal = isNilaiOpen ? window.evaluateEssaySoal(soal.id) : null;
    const gradeMeta = evalSoal ? window.getEssayGradeBadge(evalSoal.total) : null;
    const paketAvg = isNilaiOpen ? Math.round(pkt.soal.reduce((acc, item) => acc + window.evaluateEssaySoal(item.id).total, 0) / pkt.soal.length) : 0;

    let html = `
        <div style="font-size:${window.stateEssayCakim.fontSize}px;">
            <div style="background:linear-gradient(135deg, #7c2d12 0%, #c2410c 100%); color:#fff; padding:22px 26px; border-radius:16px; margin-bottom:20px; box-shadow:0 8px 24px rgba(194,65,12,0.18);">
                <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:10px; margin-bottom:8px;">
                    <span style="background:rgba(255,255,255,0.2); padding:4px 12px; border-radius:999px; font-size:0.76rem; font-weight:800;">${pkt.paketLabel}</span>
                    <span style="background:#fef3c7; color:#9a3412; padding:4px 12px; border-radius:999px; font-size:0.76rem; font-weight:800;">${soal.badge}</span>
                </div>
                <h2 style="margin:0; font-size:1.4rem; font-weight:800; color:#fff;">${soal.kode}: ${soal.judul}</h2>
            </div>

            <div class="essay-card" style="background:var(--essay-card-bg, #fff); border:1px solid var(--essay-border, #e2e8f0); border-radius:16px; padding:24px; margin-bottom:20px; box-shadow:0 4px 14px rgba(15,23,42,0.04);">
                <div style="font-size:0.78rem; font-weight:800; color:#c2410c; text-transform:uppercase; letter-spacing:0.6px; margin-bottom:8px;">
                    <i class="fas fa-gavel"></i> Kasus Posisi (Duduk Perkara)
                </div>
                <p style="margin:0; line-height:1.75; font-weight:500;">${soal.kasus}</p>
            </div>
    `;

    soal.cabang.forEach(c => {
        const val = ans[c.key] || '';
        const wc = window.getEssayWordCount(val);
        html += `
            <div class="essay-card" style="background:var(--essay-card-bg, #fff); border:1px solid var(--essay-border, #e2e8f0); border-left:4px solid #c2410c; border-radius:14px; padding:20px; margin-bottom:18px;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                    <span style="font-weight:800; color:#c2410c; font-size:0.88rem;">Pertanyaan (${c.key})</span>
                    <span id="essayWc_${soal.id}_${c.key}" style="font-size:0.78rem; color:#64748b; font-weight:700;">${wc} kata • Auto-Saved</span>
                </div>
                <p style="margin:0 0 12px 0; font-weight:600; line-height:1.6;">${c.tanya}</p>
                <textarea class="essay-textarea" rows="6"
                    placeholder="Ketik langsung jawaban yuridis Anda untuk poin (${c.key}) di sini...&#10;Gunakan alur: Isu Hukum -> Pasal/PERMA/SEMA/MK -> Analisis -> Simpulan/Amar."
                    oninput="window.onInputEssayCakim('${soal.id}', '${c.key}', this.value)">${val}</textarea>
            </div>
        `;
    });

    html += `
            <div style="display:flex; flex-wrap:wrap; gap:10px; justify-content:space-between; align-items:center; margin-top:20px; margin-bottom:20px;">
                <div style="display:flex; flex-wrap:wrap; gap:10px;">
                    <button onclick="window.nilaiEssayCakim('${soal.id}')" style="background:#b45309; color:#fff; border:none; padding:11px 20px; border-radius:10px; font-weight:800; cursor:pointer; display:flex; align-items:center; gap:8px; font-size:0.9rem; box-shadow:0 4px 12px rgba(180,83,9,0.25);">
                        <i class="fas fa-star"></i>
                        ${isNilaiOpen ? 'Hitung Ulang Nilai Saya' : 'Nilai Jawaban Saya (Auto-Scorer)'}
                    </button>
                    <button onclick="window.toggleRambuEssayCakim('${soal.id}')" style="background:${isRambuOpen ? '#334155' : '#059669'}; color:#fff; border:none; padding:11px 20px; border-radius:10px; font-weight:800; cursor:pointer; display:flex; align-items:center; gap:8px; font-size:0.9rem;">
                        <i class="fas ${isRambuOpen ? 'fa-eye-slash' : 'fa-check-double'}"></i>
                        ${isRambuOpen ? 'Sembunyikan Rambu Penguji' : 'Buka Rambu Koreksi Hakim Agung'}
                    </button>
                </div>
                <button onclick="window.salinJawabanPaketEssay()" style="background:#4338ca; color:#fff; border:none; padding:11px 20px; border-radius:10px; font-weight:800; cursor:pointer; display:flex; align-items:center; gap:8px; font-size:0.9rem;">
                    <i class="fas fa-copy"></i> Salin Semua Jawaban Paket Ini
                </button>
            </div>

            ${isNilaiOpen && evalSoal ? `
                <div style="background:${gradeMeta.bg}; border:2px solid ${gradeMeta.color}; border-radius:16px; padding:20px 24px; margin-bottom:20px; line-height:1.65;">
                    <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:12px; margin-bottom:14px; padding-bottom:12px; border-bottom:1px solid rgba(15,23,42,0.12);">
                        <div>
                            <div style="font-size:0.78rem; font-weight:800; text-transform:uppercase; letter-spacing:0.6px; color:${gradeMeta.color};">
                                <i class="fas fa-award"></i> Hasil Auto-Scorer Rubrik Yuridis (${soal.kode})
                            </div>
                            <div style="font-size:1.1rem; font-weight:800; color:${gradeMeta.color}; margin-top:2px;">
                                ${gradeMeta.label}
                            </div>
                        </div>
                        <div style="display:flex; align-items:center; gap:12px;">
                            <div style="text-align:right;">
                                <div style="font-size:0.72rem; font-weight:700; opacity:0.8;">Rata-rata ${pkt.paketId === 'paketA' ? 'Paket A' : 'Paket B'}</div>
                                <div style="font-size:1rem; font-weight:800;">${paketAvg} / 100</div>
                            </div>
                            <div style="background:${gradeMeta.color}; color:#fff; padding:10px 18px; border-radius:12px; font-size:1.5rem; font-weight:900; min-width:84px; text-align:center;">
                                ${evalSoal.total}
                            </div>
                        </div>
                    </div>
                    ${['a', 'b', 'c'].map(k => {
                        const res = evalSoal.cabang[k];
                        return `
                            <div style="background:rgba(255,255,255,0.72); border-radius:12px; padding:14px 16px; margin-bottom:10px; color:#0f172a;">
                                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                                    <span style="font-weight:800; font-size:0.9rem;">Poin (${k}) • ${res.wc} kata</span>
                                    <span style="font-weight:900; font-size:0.95rem; color:${res.score >= 75 ? '#047857' : (res.score >= 50 ? '#b45309' : '#b91c1c')};">Skor: ${res.score}/100</span>
                                </div>
                                ${res.matched.length ? `<div style="font-size:0.84rem; color:#065f46; margin-bottom:4px;"><b>✓ Unsur Terpenuhi (${res.matched.length}):</b> ${res.matched.join(' • ')}</div>` : ''}
                                ${res.missed.length ? `<div style="font-size:0.84rem; color:#991b1b;"><b>✗ Perlu Ditambahkan (${res.missed.length}):</b> ${res.missed.join(' • ')}</div>` : '<div style="font-size:0.84rem; color:#065f46;"><b>✓ Seluruh indikator yuridis utama pada poin ini telah tercakup!</b></div>'}
                            </div>
                        `;
                    }).join('')}
                    <div style="font-size:0.78rem; opacity:0.82; margin-top:6px;">
                        <i class="fas fa-info-circle"></i> Bobot: 80% ketepatan unsur &amp; dasar hukum wajib + 20% kedalaman uraian. Setelah merevisi ketikan, klik <b>Hitung Ulang Nilai Saya</b> untuk melihat kenaikan skor.
                    </div>
                </div>
            ` : ''}

            ${isRambuOpen ? `
                <div style="background:rgba(5,150,105,0.08); border:1px solid rgba(5,150,105,0.3); border-radius:14px; padding:20px 24px; line-height:1.7;">
                    <div style="font-weight:800; color:#047857; margin-bottom:10px; font-size:0.98rem;">
                        <i class="fas fa-award"></i> Rambu-Rambu Penilaian Majelis Penguji Hakim Agung (${soal.kode})
                    </div>
                    ${soal.rambu}
                </div>
            ` : ''}
        </div>
    `;

    stage.innerHTML = html;
    window.updateStatsEssayCakim();
};
