// =========================================================================
// MODUL KHUSUS: ASESMEN CALON PIMPINAN & HAKIM MA (270 SOAL • 6 PAKET • HOMOGEN v2)
// Seluruh opsi A–E telah dihomogenisasi (panjang kata, struktur tata bahasa,
// kualitas pengecoh setara standar CAT MA/BKN, serta distribusi kunci A–E merata).
// =========================================================================
(function() {
  if (!Array.isArray(window.PRO_TAMA_PSIKOTES_META)) window.PRO_TAMA_PSIKOTES_META = [];
  if (!window.PRO_TAMA_PSIKOTES_BANKS) window.PRO_TAMA_PSIKOTES_BANKS = {};

  const META_ITEMS = [
  {
    "id": "modul_asesmen_pimpinan_1",
    "no": "07.1",
    "nama": "Asesmen Pimpinan & Hakim MA: Verbal, Logis (2–3 Premis) & Analitis (50 Soal)",
    "count": 50,
    "cat": "Psikotes & TPA"
  },
  {
    "id": "modul_asesmen_pimpinan_2",
    "no": "07.2",
    "nama": "Asesmen Pimpinan & Hakim MA: SJT Integritas, Verbal & Numerik (50 Soal)",
    "count": 50,
    "cat": "Psikotes & TPA"
  },
  {
    "id": "modul_asesmen_pimpinan_3",
    "no": "07.3",
    "nama": "Asesmen Pimpinan & Hakim MA: Paket Variasi 3 (Logis, Analitis, SJT, Verbal, Numerik)",
    "count": 50,
    "cat": "Psikotes & TPA"
  },
  {
    "id": "modul_asesmen_pimpinan_4",
    "no": "07.4",
    "nama": "Asesmen Pimpinan & Hakim MA: Paket Variasi 4 (Logis, Analitis, SJT, Verbal, Numerik)",
    "count": 50,
    "cat": "Psikotes & TPA"
  },
  {
    "id": "modul_asesmen_pimpinan_5",
    "no": "07.5",
    "nama": "Asesmen Pimpinan & Hakim MA: Figural Matriks 3×3 Visual SVG (40 Soal)",
    "count": 40,
    "cat": "Psikotes & TPA"
  },
  {
    "id": "modul_asesmen_pimpinan_6",
    "no": "07.6",
    "nama": "Asesmen Cakim MA: KEPPH, LGD, HTP, TWT & Pembekalan Wawancara (30 Soal)",
    "count": 30,
    "cat": "Psikotes & TPA"
  }
];
  META_ITEMS.forEach(item => {
    const idx = window.PRO_TAMA_PSIKOTES_META.findIndex(m => m.id === item.id);
    if (idx >= 0) window.PRO_TAMA_PSIKOTES_META[idx] = item;
    else window.PRO_TAMA_PSIKOTES_META.push(item);
  });

  const BANKS_DATA = {
  "modul_asesmen_pimpinan_1": [
    {
      "id": "aph1_01",
      "q": "<span style=\"display:inline-block;background:#ecfdf5;color:#047857;border:1px solid #a7f3d0;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Logis • 2–3 Premis</span><br>Semua hakim tingkat pertama wajib menjunjung tinggi Kode Etik dan Pedoman Perilaku Hakim (KEPPH).<br>Sebagian peserta seleksi CPNS Mahkamah Agung adalah calon hakim tingkat pertama.<br><br>Kesimpulan yang paling tepat adalah...",
      "options": [
        "Semua peserta seleksi CPNS MA wajib menjunjung tinggi KEPPH sejak mendaftar pada seleksi awal.",
        "Tidak ada peserta seleksi CPNS MA yang kelak terikat pada kewajiban menjunjung tinggi KEPPH.",
        "Semua calon hakim tingkat pertama pada seleksi CPNS MA dikecualikan dari keberlakuan KEPPH.",
        "Sebagian peserta seleksi CPNS MA dibebaskan dari kewajiban menjunjung tinggi ketentuan KEPPH.",
        "Sebagian peserta seleksi CPNS MA wajib menjunjung tinggi KEPPH saat menjabat hakim tingkat pertama."
      ],
      "answer": 4,
      "jawabanBenarTeks": "Sebagian peserta seleksi CPNS MA wajib menjunjung tinggi KEPPH saat menjabat hakim tingkat pertama.",
      "explanation": "Kewajiban KEPPH melekat pada jabatan hakim tingkat pertama. Karena sebagian peserta adalah calon hakim tingkat pertama, merekalah yang wajib menjunjung tinggi KEPPH saat menjabat.",
      "cite": "Asesmen Hakim • Silogisme 2 Premis",
      "_homogenVer": 2,
      "_oldAnsHash": "1x6wuuu"
    },
    {
      "id": "aph1_02",
      "q": "<span style=\"display:inline-block;background:#ecfdf5;color:#047857;border:1px solid #a7f3d0;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Logis • 2–3 Premis</span><br>Semua putusan pengadilan agama yang berkekuatan hukum tetap wajib diminutasi tepat waktu.<br>Sebagian perkara perdata agama berakhir dengan akta perdamaian (akta van dading).<br>Semua akta perdamaian berkekuatan hukum tetap.<br><br>Kesimpulan yang paling tepat adalah...",
      "options": [
        "Sebagian perkara perdata agama wajib diminutasi tepat waktu.",
        "Sebagian akta perdamaian tidak berkekuatan hukum tetap.",
        "Tidak ada akta perdamaian yang diminutasi tepat waktu.",
        "Semua putusan yang diminutasi adalah akta perdamaian.",
        "Semua perkara perdata agama berakhir dengan akta perdamaian."
      ],
      "answer": 0,
      "jawabanBenarTeks": "Sebagian perkara perdata agama wajib diminutasi tepat waktu.",
      "explanation": "Premis 3 & 2: Sebagian perkara perdata agama = akta perdamaian -> berkekuatan hukum tetap. Premis 1: Semua yang BHT wajib diminutasi tepat waktu. Jadi sebagian perkara perdata agama wajib diminutasi tepat waktu.",
      "cite": "Asesmen Hakim • Silogisme 3 Premis",
      "_homogenVer": 2,
      "_oldAnsHash": "1wyzv7d"
    },
    {
      "id": "aph1_03",
      "q": "<span style=\"display:inline-block;background:#ecfdf5;color:#047857;border:1px solid #a7f3d0;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Logis • 2–3 Premis</span><br>Jika hakim memiliki hubungan kekerabatan derajat kedua dengan salah satu pihak, maka hakim wajib mengundurkan diri dari majelis.<br>Jika hakim mengundurkan diri dari majelis, maka Ketua Pengadilan menunjuk hakim pengganti.<br>Pada perkara nomor 12/Pdt.G/2026, Ketua Pengadilan tidak menunjuk hakim pengganti.<br><br>Kesimpulan yang paling tepat adalah...",
      "options": [
        "Perkara nomor 12/Pdt.G/2026 dinyatakan gugur demi hukum tanpa pemeriksaan pokok perkara lanjut.",
        "Hakim pada perkara tersebut memiliki hubungan kekerabatan derajat kedua dengan salah satu pihak.",
        "Hakim perkara tersebut telah mengundurkan diri meskipun tidak memiliki hubungan kekerabatan dekat.",
        "Hakim perkara tersebut tidak mengundurkan diri dan tidak berkerabat derajat kedua dengan pihak.",
        "Ketua Pengadilan melanggar prosedur hukum acara karena tidak menunjuk majelis hakim pengganti."
      ],
      "answer": 3,
      "jawabanBenarTeks": "Hakim perkara tersebut tidak mengundurkan diri dan tidak berkerabat derajat kedua dengan pihak.",
      "explanation": "Modus Tollens berantai (3 premis): P -> Q, Q -> R. Diketahui ¬R (Ketua tidak menunjuk pengganti), maka ¬Q (hakim tidak mengundurkan diri) dan ¬P (tidak memiliki hubungan kekerabatan derajat kedua).",
      "cite": "SKD/Asesmen Terbaru • 3 Premis Modus Tollens",
      "_homogenVer": 2,
      "_oldAnsHash": "eakrpu"
    },
    {
      "id": "aph1_04",
      "q": "<span style=\"display:inline-block;background:#ecfdf5;color:#047857;border:1px solid #a7f3d0;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Logis • 2–3 Premis</span><br>Tidak ada hakim yang boleh menerima gratifikasi dalam bentuk apa pun.<br>Semua anggota tim pemeriksa perkara X adalah hakim.<br>Budi adalah anggota tim pemeriksa perkara X.<br><br>Kesimpulan yang paling tepat adalah...",
      "options": [
        "Budi tidak boleh menerima gratifikasi dalam bentuk apa pun.",
        "Budi hanya dilarang menerima pemberian sebelum putusan diucapkan.",
        "Tidak ada pejabat hakim yang menjadi anggota pemeriksa perkara X.",
        "Budi boleh menerima bingkisan apresiasi setelah pembacaan putusan.",
        "Sebagian anggota tim pemeriksa perkara X bukan berstatus hakim."
      ],
      "answer": 0,
      "jawabanBenarTeks": "Budi tidak boleh menerima gratifikasi dalam bentuk apa pun.",
      "explanation": "Premis 2 & 3: Budi adalah anggota tim -> Budi adalah hakim. Premis 1: Tidak ada hakim yang boleh menerima gratifikasi. Maka Budi tidak boleh menerima gratifikasi dalam bentuk apa pun.",
      "cite": "Asesmen Hakim • Silogisme 3 Premis",
      "_homogenVer": 2,
      "_oldAnsHash": "1ihsj3r"
    },
    {
      "id": "aph1_05",
      "q": "<span style=\"display:inline-block;background:#ecfdf5;color:#047857;border:1px solid #a7f3d0;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Logis • 2–3 Premis</span><br>Jika suatu gugatan masuk kategori gugatan sederhana, maka diperiksa oleh hakim tunggal dan diselesaikan maksimal 25 hari kerja.<br>Perkara sengketa ekonomi syariah A diperiksa oleh majelis hakim atau diselesaikan lebih dari 25 hari kerja.<br><br>Kesimpulan yang paling tepat adalah...",
      "options": [
        "Perkara ekonomi syariah A wajib dilimpahkan ke pengadilan negeri.",
        "Perkara sengketa ekonomi syariah A bukan gugatan sederhana.",
        "Semua perkara sengketa ekonomi syariah diperiksa hakim tunggal.",
        "Hakim tunggal tidak berwenang memeriksa perkara gugatan sederhana.",
        "Perkara ekonomi syariah A termasuk kategori gugatan sederhana."
      ],
      "answer": 1,
      "jawabanBenarTeks": "Perkara sengketa ekonomi syariah A bukan gugatan sederhana.",
      "explanation": "P -> (Q ∧ R). Diketahui ¬Q ∨ ¬R, yang menurut Hukum De Morgan ekuivalen dengan ¬(Q ∧ R). Dengan Modus Tollens, disimpulkan ¬P (bukan gugatan sederhana).",
      "cite": "SKD/Asesmen Terbaru • Hukum De Morgan",
      "_homogenVer": 2,
      "_oldAnsHash": "3hprgy"
    },
    {
      "id": "aph1_06",
      "q": "<span style=\"display:inline-block;background:#ecfdf5;color:#047857;border:1px solid #a7f3d0;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Logis • 2–3 Premis</span><br>Semua pimpinan pengadilan mengikuti asesmen kompetensi manajerial.<br>Sebagian hakim madya adalah pimpinan pengadilan.<br>Semua peserta asesmen kompetensi manajerial telah menyelesaikan tes PAPI Kostick.<br><br>Kesimpulan yang paling tepat adalah...",
      "options": [
        "Sebagian hakim madya telah menyelesaikan tes PAPI Kostick.",
        "Sebagian hakim madya tidak mengikuti asesmen kompetensi manajerial.",
        "Semua yang menyelesaikan tes PAPI Kostick adalah pimpinan pengadilan.",
        "Semua hakim madya telah menyelesaikan tes PAPI Kostick.",
        "Tidak ada pimpinan pengadilan yang merupakan hakim madya."
      ],
      "answer": 0,
      "jawabanBenarTeks": "Sebagian hakim madya telah menyelesaikan tes PAPI Kostick.",
      "explanation": "Sebagian hakim madya -> pimpinan pengadilan -> ikut asesmen -> selesai tes PAPI Kostick. Jadi sebagian hakim madya telah menyelesaikan tes PAPI Kostick.",
      "cite": "Asesmen Pimpinan • Silogisme 3 Premis",
      "_homogenVer": 2,
      "_oldAnsHash": "1hj7wmd"
    },
    {
      "id": "aph1_07",
      "q": "<span style=\"display:inline-block;background:#ecfdf5;color:#047857;border:1px solid #a7f3d0;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Logis • 2–3 Premis</span><br>Setiap sidang cerai gugat wajib didahului upaya mediasi apabila kedua pihak hadir.<br>Pada sidang perdana perkara Y, penggugat dan tergugat hadir lengkap, namun mediator belum ditunjuk.<br><br>Kesimpulan yang paling tepat adalah...",
      "options": [
        "Perkara Y dikecualikan dari kewajiban mediasi karena para pihak hadir.",
        "Upaya mediasi tetap wajib dilaksanakan sebelum pemeriksaan pokok perkara.",
        "Pemeriksaan saksi pokok perkara dapat dimulai sambil menunggu penunjukan.",
        "Tergugat dinyatakan tidak beritikad baik dalam proses persidangan perdana.",
        "Majelis hakim langsung melanjutkan sidang ke tahap pembacaan surat gugatan."
      ],
      "answer": 1,
      "jawabanBenarTeks": "Upaya mediasi tetap wajib dilaksanakan sebelum pemeriksaan pokok perkara.",
      "explanation": "Syarat wajib mediasi terpenuhi karena kedua pihak hadir. Jadi sebelum masuk pemeriksaan pokok perkara, upaya mediasi tetap wajib dilaksanakan.",
      "cite": "Asesmen Hakim • Penalaran Logis",
      "_homogenVer": 2,
      "_oldAnsHash": "5317n"
    },
    {
      "id": "aph1_08",
      "q": "<span style=\"display:inline-block;background:#ecfdf5;color:#047857;border:1px solid #a7f3d0;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Logis • 2–3 Premis</span><br>Semua calon hakim yang lulus seleksi akhir menguasai baca kitab kuning dan hukum acara peradilan agama.<br>Sebagian lulusan fakultas syariah menguasai baca kitab kuning, tetapi tidak menguasai hukum acara peradilan agama.<br>Rizal adalah lulusan fakultas syariah tersebut.<br><br>Kesimpulan yang paling tepat adalah...",
      "options": [
        "Apabila Rizal tidak menguasai hukum acara peradilan agama, ia belum memenuhi syarat kelulusan.",
        "Rizal pasti dinyatakan lulus seleksi akhir calon hakim karena telah menguasai kitab kuning.",
        "Rizal pasti menguasai hukum acara peradilan agama meskipun belum menguasai bacaan kitab kuning.",
        "Seluruh lulusan fakultas syariah otomatis gugur pada tahap seleksi akhir calon hakim peradilan.",
        "Penguasaan hukum acara peradilan agama tidak menjadi syarat kelulusan lulusan fakultas syariah."
      ],
      "answer": 0,
      "jawabanBenarTeks": "Apabila Rizal tidak menguasai hukum acara peradilan agama, ia belum memenuhi syarat kelulusan.",
      "explanation": "Syarat lulus adalah konjungsi (Kitab Kuning ∧ Hukum Acara). Jika salah satu syarat tidak dikuasai, syarat konjungsi gagal sehingga belum memenuhi syarat lulus.",
      "cite": "SKD/Asesmen Terbaru • Silogisme 3 Premis",
      "_homogenVer": 2,
      "_oldAnsHash": "1yxrfg"
    },
    {
      "id": "aph1_09",
      "q": "<span style=\"display:inline-block;background:#ecfdf5;color:#047857;border:1px solid #a7f3d0;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Logis • 2–3 Premis</span><br>Semua pegawai negeri yang berintegritas tidak pernah menyalahgunakan wewenang.<br>Sebagian panitera pengganti adalah pegawai negeri yang berintegritas.<br><br>Kesimpulan yang paling tepat adalah...",
      "options": [
        "Semua panitera pengganti tidak pernah menyalahgunakan wewenang.",
        "Tidak ada pejabat panitera pengganti yang menjaga integritas.",
        "Semua aparatur yang tidak menyalahgunakan wewenang adalah panitera.",
        "Tidak satu pun pegawai negeri berintegritas menjabat panitera.",
        "Sebagian panitera pengganti tidak pernah menyalahgunakan wewenang."
      ],
      "answer": 4,
      "jawabanBenarTeks": "Sebagian panitera pengganti tidak pernah menyalahgunakan wewenang.",
      "explanation": "Sebagian panitera pengganti ⊂ pegawai berintegritas, dan semua pegawai berintegritas tidak menyalahgunakan wewenang. Maka sebagian panitera pengganti tidak pernah menyalahgunakan wewenang.",
      "cite": "Asesmen Pimpinan • Silogisme 2 Premis",
      "_homogenVer": 2,
      "_oldAnsHash": "l8675l"
    },
    {
      "id": "aph1_10",
      "q": "<span style=\"display:inline-block;background:#ecfdf5;color:#047857;border:1px solid #a7f3d0;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Logis • 2–3 Premis</span><br>Jika e-Court mengalami gangguan sistem nasional, maka persidangan elektronik ditunda atau dialihkan ke persidangan tatap muka.<br>Hari ini persidangan elektronik tidak ditunda dan tidak dialihkan ke persidangan tatap muka.<br><br>Kesimpulan yang paling tepat adalah...",
      "options": [
        "Hari ini layanan e-Court tidak mengalami gangguan sistem nasional.",
        "Gangguan sistem nasional hanya berdampak pada pendaftaran perkara baru.",
        "Majelis hakim memutus pokok perkara tanpa melalui jadwal persidangan.",
        "Hari ini layanan e-Court sedang mengalami gangguan sistem nasional.",
        "Persidangan tatap muka telah dihapuskan dari seluruh satuan kerja."
      ],
      "answer": 0,
      "jawabanBenarTeks": "Hari ini layanan e-Court tidak mengalami gangguan sistem nasional.",
      "explanation": "P -> (Q ∨ R). Diketahui ¬Q ∧ ¬R, yaitu ¬(Q ∨ R). Dengan Modus Tollens, disimpulkan ¬P (e-Court tidak mengalami gangguan sistem nasional).",
      "cite": "SKD/Asesmen Terbaru • Modus Tollens Disjungsi",
      "_homogenVer": 2,
      "_oldAnsHash": "1itzlkw"
    },
    {
      "id": "aph1_11",
      "q": "<span style=\"display:inline-block;background:#ecfdf5;color:#047857;border:1px solid #a7f3d0;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Logis • 2–3 Premis</span><br>Tidak satu pun pelanggar kode etik berat dapat diusulkan menjadi Ketua Pengadilan.<br>Semua kandidat promosi jabatan X telah lolos verifikasi tidak pernah melanggar kode etik berat.<br>Pak Rahman termasuk kandidat promosi jabatan X.<br><br>Kesimpulan yang paling tepat adalah...",
      "options": [
        "Semua kandidat yang lolos verifikasi kode etik otomatis diangkat menjadi Ketua.",
        "Pak Rahman bukan pelanggar kode etik berat sehingga tidak terhalang diusulkan.",
        "Pak Rahman pasti ditetapkan menjadi Ketua Pengadilan pada periode promosi tahun ini.",
        "Pak Rahman tercatat pernah dijatuhi sanksi pelanggaran kode etik kategori ringan.",
        "Tidak ada kandidat promosi jabatan X yang memenuhi persyaratan pengusulan pimpinan."
      ],
      "answer": 1,
      "jawabanBenarTeks": "Pak Rahman bukan pelanggar kode etik berat sehingga tidak terhalang diusulkan.",
      "explanation": "Pak Rahman lolos verifikasi tidak pernah melanggar kode etik berat. Ia memenuhi syarat bebas pelanggaran etik berat, meski untuk \"pasti terpilih\" masih bergantung syarat lain.",
      "cite": "Asesmen Pimpinan • 3 Premis",
      "_homogenVer": 2,
      "_oldAnsHash": "10d3e3z"
    },
    {
      "id": "aph1_12",
      "q": "<span style=\"display:inline-block;background:#ecfdf5;color:#047857;border:1px solid #a7f3d0;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Logis • 2–3 Premis</span><br>Jika pernyataan \"Semua berkas perkara bulan ini telah selesai diminutasi\" bernilai SALAH, maka pernyataan yang pasti BENAR adalah...",
      "options": [
        "Sebagian berkas perkara bulan ini belum selesai diminutasi.",
        "Hanya satu berkas perkara bulan ini yang selesai diminutasi.",
        "Tidak ada berkas perkara bulan ini yang selesai diminutasi.",
        "Semua berkas perkara bulan lalu belum selesai diminutasi.",
        "Seluruh berkas perkara bulan ini ditunda proses minutasinya."
      ],
      "answer": 0,
      "jawabanBenarTeks": "Sebagian berkas perkara bulan ini belum selesai diminutasi.",
      "explanation": "Negasi dari kuantor universal \"Semua A adalah B\" adalah \"Ada/Sebagian A yang bukan B\" (sebagian berkas bulan ini belum selesai diminutasi).",
      "cite": "Asesmen Pimpinan MA • Negasi Kuantor",
      "_homogenVer": 2,
      "_oldAnsHash": "1jx9mjz"
    },
    {
      "id": "aph1_13",
      "q": "<span style=\"display:inline-block;background:#ecfdf5;color:#047857;border:1px solid #a7f3d0;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Logis • 2–3 Premis</span><br>Semua saksi ahli wajib disumpah menurut agamanya sebelum memberi keterangan.<br>Dr. Hendra memberi keterangan di persidangan tanpa disumpah terlebih dahulu.<br><br>Kesimpulan yang paling tepat adalah...",
      "options": [
        "Penyumpahan menurut agama tidak diwajibkan bagi akademisi bergelar doktor hukum.",
        "Keterangan Dr. Hendra tidak memenuhi syarat formil sebagai saksi ahli tersumpah.",
        "Semua orang yang disumpah sebelum sidang pasti berstatus sebagai saksi ahli.",
        "Keterangan Dr. Hendra di persidangan telah memenuhi syarat sebagai saksi ahli.",
        "Majelis hakim wajib mengabulkan seluruh gugatan berdasarkan keterangan Dr. Hendra."
      ],
      "answer": 1,
      "jawabanBenarTeks": "Keterangan Dr. Hendra tidak memenuhi syarat formil sebagai saksi ahli tersumpah.",
      "explanation": "Modus Tollens: Saksi ahli -> wajib disumpah. Dr. Hendra tidak disumpah -> bukan saksi ahli tersumpah.",
      "cite": "Asesmen Hakim • Modus Tollens",
      "_homogenVer": 2,
      "_oldAnsHash": "1muc0gt"
    },
    {
      "id": "aph1_14",
      "q": "<span style=\"display:inline-block;background:#ecfdf5;color:#047857;border:1px solid #a7f3d0;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Logis • 2–3 Premis</span><br>Setiap hakim harus bersifat independen.<br>Sebagian pejabat publik bersifat independen.<br>Semua pejabat publik wajib melaporkan LHKPN.<br><br>Kesimpulan yang paling tepat adalah...",
      "options": [
        "Tidak ada seorang pun hakim yang termasuk kategori pejabat publik.",
        "Semua hakim wajib melaporkan LHKPN semata-mata berdasarkan ketiga premis.",
        "Pejabat publik yang bersifat independen dibebaskan dari pelaporan LHKPN.",
        "Semua penyelenggara yang wajib melaporkan LHKPN berprofesi sebagai hakim.",
        "Sebagian pejabat publik yang bersifat independen wajib melaporkan LHKPN."
      ],
      "answer": 4,
      "jawabanBenarTeks": "Sebagian pejabat publik yang bersifat independen wajib melaporkan LHKPN.",
      "explanation": "Hati-hati jebakan! Dari 3 premis di atas tidak disebutkan apakah hakim ⊂ pejabat publik, sehingga A tidak sah dari premis. Yang pasti sah: sebagian pejabat publik yang independen wajib melaporkan LHKPN (dari Premis 2 & 3).",
      "cite": "SKD/Asesmen Terbaru • Jebakan 3 Premis",
      "_homogenVer": 2,
      "_oldAnsHash": "jbu75k"
    },
    {
      "id": "aph1_15",
      "q": "<span style=\"display:inline-block;background:#ecfdf5;color:#047857;border:1px solid #a7f3d0;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Logis • 2–3 Premis</span><br>Apabila bukti tertulis dan dua orang saksi saling bersesuaian, maka dalil gugatan terbukti.<br>Pada perkara Z, dalil gugatan dinyatakan tidak terbukti.<br>Diketahui bukti tertulis telah diajukan secara sah.<br><br>Kesimpulan yang paling tepat adalah...",
      "options": [
        "Bukti tertulis yang diajukan pada perkara Z dinyatakan cacat hukum formil.",
        "Seluruh saksi yang dihadirkan pada perkara Z memberikan keterangan palsu.",
        "Dalil gugatan pada perkara Z tetap dikabulkan sebagian oleh majelis hakim.",
        "Tidak terdapat dua orang saksi yang saling bersesuaian dengan bukti tertulis.",
        "Terdapat dua orang saksi yang keterangannya bersesuaian dengan bukti tertulis."
      ],
      "answer": 3,
      "jawabanBenarTeks": "Tidak terdapat dua orang saksi yang saling bersesuaian dengan bukti tertulis.",
      "explanation": "(Bukti tertulis ∧ 2 saksi bersesuaian) -> terbukti. Karena tidak terbukti dan bukti tertulis ada, maka syarat \"2 saksi bersesuaian\" tidak terpenuhi.",
      "cite": "SKD/Asesmen Terbaru • 3 Premis",
      "_homogenVer": 2,
      "_oldAnsHash": "ns2awm"
    },
    {
      "id": "aph1_16",
      "q": "<span style=\"display:inline-block;background:#ecfdf5;color:#047857;border:1px solid #a7f3d0;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Logis • 2–3 Premis</span><br>Semua pengadilan agama tingkat pertama berada di bawah pembinaan teknis yudisial Mahkamah Agung.<br>Pengadilan Agama X adalah pengadilan agama tingkat pertama.<br>Setiap instansi di bawah pembinaan teknis yudisial Mahkamah Agung wajib menerapkan SIPP.<br><br>Kesimpulan yang paling tepat adalah...",
      "options": [
        "Sebagian pengadilan agama tingkat pertama dikecualikan dari SIPP.",
        "Pengadilan Agama X wajib menerapkan sistem informasi perkara SIPP.",
        "Mahkamah Agung tidak melakukan pembinaan teknis pada Pengadilan X.",
        "Hanya Pengadilan Agama X yang diwajibkan menerapkan aplikasi SIPP.",
        "Penerapan aplikasi SIPP hanya diwajibkan bagi pengadilan banding."
      ],
      "answer": 1,
      "jawabanBenarTeks": "Pengadilan Agama X wajib menerapkan sistem informasi perkara SIPP.",
      "explanation": "Rantai 3 premis: PA X -> PA tingkat pertama -> di bawah pembinaan MA -> wajib menerapkan SIPP.",
      "cite": "Asesmen Pimpinan • Silogisme 3 Premis",
      "_homogenVer": 2,
      "_oldAnsHash": "117i6sg"
    },
    {
      "id": "aph1_17",
      "q": "<span style=\"display:inline-block;background:#ecfdf5;color:#047857;border:1px solid #a7f3d0;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Logis • 2–3 Premis</span><br>Jika pemohon kasasi tidak menyerahkan memori kasasi dalam 14 hari setelah pernyataan kasasi, maka permohonan kasasi dinyatakan tidak memenuhi syarat formil.<br>Pemohon A menyerahkan memori kasasi pada hari ke-10 setelah pernyataan kasasi.<br><br>Kesimpulan yang paling tepat adalah...",
      "options": [
        "Permohonan kasasi yang diajukan oleh Pemohon A pasti dinyatakan ditolak Mahkamah Agung.",
        "Permohonan kasasi yang diajukan oleh Pemohon A pasti dikabulkan pada pokok perkaranya.",
        "Pemohon A wajib mencabut pernyataan kasasi dan menggantinya dengan peninjauan kembali.",
        "Gugurnya syarat formil akibat keterlambatan memori kasasi tidak berlaku bagi Pemohon A.",
        "Kepaniteraan pengadilan pengaju wajib menolak penerimaan berkas memori kasasi Pemohon A."
      ],
      "answer": 3,
      "jawabanBenarTeks": "Gugurnya syarat formil akibat keterlambatan memori kasasi tidak berlaku bagi Pemohon A.",
      "explanation": "Hati-hati fallacy denying the antecedent! ¬P tidak otomatis membuat ¬Q secara umum untuk syarat lain, yang pasti adalah klausul ketidaklengkapan karena terlambat (>14 hari) tidak terjadi pada Pemohon A.",
      "cite": "Asesmen Hakim • Logika Hukum Acara",
      "_homogenVer": 2,
      "_oldAnsHash": "1gv0337"
    },
    {
      "id": "aph1_18",
      "q": "<span style=\"display:inline-block;background:#ecfdf5;color:#047857;border:1px solid #a7f3d0;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Logis • 2–3 Premis</span><br>Sebagian hakim tinggi pernah menjabat sebagai Ketua Pengadilan tingkat pertama.<br>Semua hakim tinggi memiliki masa kerja minimal tertentu sebagai hakim.<br>Pak Darmawan belum pernah menjabat sebagai Ketua Pengadilan tingkat pertama.<br><br>Kesimpulan yang paling tepat adalah...",
      "options": [
        "Pak Darmawan belum memenuhi ketentuan masa kerja minimal sebagai pejabat hakim karier.",
        "Pak Darmawan pasti tidak dapat diangkat menjadi hakim tinggi pada pengadilan banding.",
        "Semua Ketua Pengadilan tingkat pertama otomatis berstatus sebagai pejabat hakim tinggi.",
        "Pak Darmawan pasti sedang menjabat sebagai hakim tinggi pada pengadilan tingkat banding.",
        "Pak Darmawan tetap berpeluang menjadi hakim tinggi apabila memenuhi syarat masa kerja."
      ],
      "answer": 4,
      "jawabanBenarTeks": "Pak Darmawan tetap berpeluang menjadi hakim tinggi apabila memenuhi syarat masa kerja.",
      "explanation": "Premis 1 hanya menyebut \"Sebagian\", bukan \"Semua\". Jadi belum pernah jadi Ketua PN/PA tingkat pertama tidak memustahilkan menjadi hakim tinggi.",
      "cite": "SKD/Asesmen Terbaru • 3 Premis Kuantor Sebagian",
      "_homogenVer": 2,
      "_oldAnsHash": "1d5ser9"
    },
    {
      "id": "aph1_19",
      "q": "<span style=\"display:inline-block;background:#ecfdf5;color:#047857;border:1px solid #a7f3d0;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Logis • 2–3 Premis</span><br>Semua berkas perkara prodeo dibebaskan dari biaya perkara.<br>Berkas perkara nomor 55 bukan berkas perkara prodeo.<br><br>Kesimpulan yang paling tepat adalah...",
      "options": [
        "Seluruh berkas perkara selain layanan prodeo dinyatakan tidak dapat diterima.",
        "Kepaniteraan wajib mengembalikan berkas perkara nomor 55 kepada pihak penggugat.",
        "Berkas perkara nomor 55 tetap pasti memperoleh pembebasan seluruh biaya perkara.",
        "Belum dapat dipastikan apakah berkas perkara nomor 55 dikenai atau bebas biaya.",
        "Berkas perkara nomor 55 pasti dikenai kewajiban membayar panjar biaya perkara penuh."
      ],
      "answer": 3,
      "jawabanBenarTeks": "Belum dapat dipastikan apakah berkas perkara nomor 55 dikenai atau bebas biaya.",
      "explanation": "Dari \"Semua A -> B\" dan \"X bukan A\", tidak sah menyimpulkan \"X bukan B\" (fallacy of denying the antecedent), karena bisa saja ada pembebasan biaya karena alasan lain atau tetap berbiaya.",
      "cite": "Asesmen Pimpinan • Logika Validitas",
      "_homogenVer": 2,
      "_oldAnsHash": "1p9ak6l"
    },
    {
      "id": "aph1_20",
      "q": "<span style=\"display:inline-block;background:#ecfdf5;color:#047857;border:1px solid #a7f3d0;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Logis • 2–3 Premis</span><br>Jika ruang sidang utama sedang direnovasi, maka sidang digelar di ruang sidang dua atau ditunda ke minggu berikutnya.<br>Saat ini ruang sidang utama sedang direnovasi dan jadwal sidang tidak ditunda ke minggu berikutnya.<br><br>Kesimpulan yang paling tepat adalah...",
      "options": [
        "Jadwal persidangan tetap dilaksanakan di ruang sidang utama.",
        "Pelaksanaan renovasi ruang sidang utama resmi dihentikan.",
        "Persidangan perkara tersebut digelar di ruang sidang dua.",
        "Persidangan perkara tersebut dipindahkan ke ruang mediasi.",
        "Persidangan perkara tersebut dibatalkan tanpa jadwal pengganti."
      ],
      "answer": 2,
      "jawabanBenarTeks": "Persidangan perkara tersebut digelar di ruang sidang dua.",
      "explanation": "P -> (Q ∨ R). Diketahui P benar -> (Q ∨ R) benar. Karena ¬R (tidak ditunda), maka dengan silogisme disjungtif harus Q (digelar di ruang sidang dua).",
      "cite": "SKD/Asesmen Terbaru • Silogisme Disjungtif",
      "_homogenVer": 2,
      "_oldAnsHash": "1vcvkyj"
    },
    {
      "id": "aph1_21",
      "q": "<span style=\"display:inline-block;background:#ecfdf5;color:#047857;border:1px solid #a7f3d0;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Logis • 2–3 Premis</span><br>Semua majelis hakim yang bermusyawarah secara tertutup wajib menjaga rahasia hasil permusyawaratan.<br>Hakim A, Hakim B, dan Hakim C sedang bermusyawarah secara tertutup untuk perkara waris.<br>Hasil permusyawaratan belum diucapkan dalam sidang terbuka untuk umum.<br><br>Kesimpulan yang paling tepat adalah...",
      "options": [
        "Hakim A diperbolehkan menyampaikan amar putusan lebih awal kepada kuasa hukum penggugat.",
        "Kewajiban menjaga rahasia permusyawaratan hanya melekat pada diri ketua majelis saja.",
        "Putusan perkara waris tersebut dianggap telah sah berlaku begitu musyawarah selesai.",
        "Hakim A, Hakim B, serta Hakim C wajib menjaga kerahasiaan hasil musyawarah.",
        "Pengucapan amar putusan dalam sidang terbuka untuk umum tidak lagi diperlukan."
      ],
      "answer": 3,
      "jawabanBenarTeks": "Hakim A, Hakim B, serta Hakim C wajib menjaga kerahasiaan hasil musyawarah.",
      "explanation": "Premis 1 & 2 langsung menurunkan kewajiban menjaga kerahasiaan musyawarah majelis bagi ketiga hakim tersebut.",
      "cite": "Asesmen Hakim • Silogisme 3 Premis",
      "_homogenVer": 2,
      "_oldAnsHash": "ma7ie6"
    },
    {
      "id": "aph1_22",
      "q": "<span style=\"display:inline-block;background:#ecfdf5;color:#047857;border:1px solid #a7f3d0;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Logis • 2–3 Premis</span><br>Beberapa aparatur pengadilan adalah mediator bersertifikat.<br>Semua mediator bersertifikat menguasai teknik komunikasi resolusi konflik.<br>Tidak ada orang yang menguasai teknik komunikasi resolusi konflik yang bersikap arogan saat mediasi.<br><br>Kesimpulan yang paling tepat adalah...",
      "options": [
        "Tidak ada aparatur pengadilan yang berstatus mediator bersertifikat.",
        "Beberapa aparatur pengadilan tidak bersikap arogan saat mediasi.",
        "Semua pihak yang tidak bersikap arogan adalah aparatur pengadilan.",
        "Sebagian mediator bersertifikat masih bersikap arogan saat mediasi.",
        "Semua aparatur pengadilan menguasai teknik komunikasi saat mediasi."
      ],
      "answer": 1,
      "jawabanBenarTeks": "Beberapa aparatur pengadilan tidak bersikap arogan saat mediasi.",
      "explanation": "Beberapa aparatur -> mediator bersertifikat -> menguasai teknik komunikasi -> tidak bersikap arogan saat mediasi.",
      "cite": "SKD/Asesmen Terbaru • 3 Premis",
      "_homogenVer": 2,
      "_oldAnsHash": "pdr977"
    },
    {
      "id": "aph1_23",
      "q": "<span style=\"display:inline-block;background:#ecfdf5;color:#047857;border:1px solid #a7f3d0;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Logis • 2–3 Premis</span><br>Jika pengawasan internal berjalan efektif, maka tingkat kepatuhan minutasi meningkat.<br>Jika tingkat kepatuhan minutasi meningkat, maka indeks kepuasan masyarakat naik.<br>Tahun ini indeks kepuasan masyarakat tidak naik.<br><br>Kesimpulan yang paling tepat adalah...",
      "options": [
        "Pengawasan internal telah melampaui target kinerja.",
        "Pengawasan internal berjalan efektif sepanjang tahun ini.",
        "Kepatuhan minutasi tetap meningkat tanpa pengawasan.",
        "Pengawasan internal tidak berjalan secara efektif.",
        "Tingkat kepatuhan minutasi berkas meningkat tahun ini."
      ],
      "answer": 3,
      "jawabanBenarTeks": "Pengawasan internal tidak berjalan secara efektif.",
      "explanation": "P -> Q -> R. Karena ¬R (indeks kepuasan tidak naik), maka ¬Q dan ¬P (pengawasan internal tidak berjalan efektif).",
      "cite": "Asesmen Pimpinan • 3 Premis Modus Tollens",
      "_homogenVer": 2,
      "_oldAnsHash": "bszccf"
    },
    {
      "id": "aph1_24",
      "q": "<span style=\"display:inline-block;background:#ecfdf5;color:#047857;border:1px solid #a7f3d0;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Logis • 2–3 Premis</span><br>Semua surat panggilan (relaas) yang sah disampaikan oleh jurusita kepada pihak di alamat resminya.<br>Sebagian surat panggilan dikirim melalui surat tercatat sesuai PERMA.<br>Pengiriman melalui surat tercatat sesuai PERMA diakui sebagai penyampaian yang sah.<br><br>Kesimpulan yang paling tepat adalah...",
      "options": [
        "Panggilan melalui surat tercatat hanya berlaku bagi perkara pidana.",
        "Seluruh surat panggilan sidang wajib disampaikan secara tatap muka.",
        "Sebagian surat panggilan yang dikirim melalui surat tercatat adalah sah.",
        "Jabatan jurusita tidak lagi berwenang menyampaikan relaas panggilan.",
        "Tidak ada surat panggilan melalui layanan surat tercatat yang sah."
      ],
      "answer": 2,
      "jawabanBenarTeks": "Sebagian surat panggilan yang dikirim melalui surat tercatat adalah sah.",
      "explanation": "Sebagian surat panggilan dikirim lewat surat tercatat sesuai PERMA, dan cara tersebut diakui sah.",
      "cite": "Asesmen Hakim • 3 Premis",
      "_homogenVer": 2,
      "_oldAnsHash": "1pawyh8"
    },
    {
      "id": "aph1_25",
      "q": "<span style=\"display:inline-block;background:#ecfdf5;color:#047857;border:1px solid #a7f3d0;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Logis • 2–3 Premis</span><br>Tidak ada putusan hakim yang boleh didasarkan pada tekanan opini media sosial.<br>Putusan X adalah putusan hakim yang adil.<br>Semua putusan hakim yang adil hanya berlandaskan hukum dan keyakinan hakim yang objektif.<br><br>Kesimpulan yang paling tepat adalah...",
      "options": [
        "Seluruh aspirasi masyarakat di media sosial bertentangan dengan kaidah hukum.",
        "Putusan hakim yang berbeda dari opini media sosial pasti tidak mencerminkan keadilan.",
        "Putusan X disusun mengikuti kecenderungan tekanan opini publik di media sosial.",
        "Putusan X bebas tekanan media sosial serta berlandaskan hukum dan keyakinan objektif.",
        "Majelis hakim dilarang mengakses pemberitaan media selama memeriksa perkara X."
      ],
      "answer": 3,
      "jawabanBenarTeks": "Putusan X bebas tekanan media sosial serta berlandaskan hukum dan keyakinan objektif.",
      "explanation": "Putusan X adalah putusan hakim yang adil -> tidak didasarkan tekanan media sosial & berlandaskan hukum serta keyakinan objektif.",
      "cite": "Asesmen Hakim • Integritas 3 Premis",
      "_homogenVer": 2,
      "_oldAnsHash": "7354br"
    },
    {
      "id": "aph1_26",
      "q": "<span style=\"display:inline-block;background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Analitis • Peradilan</span><br>Lima berkas perkara (P, Q, R, S, dan T) disidangkan berurutan dari urutan ke-1 sampai ke-5:<br>• Berkas P disidangkan sebelum R, tetapi sesudah T.<br>• Berkas S disidangkan tepat setelah R.<br>• Berkas Q disidangkan di urutan pertama.<br><br>Berkas perkara manakah yang disidangkan di urutan terakhir (ke-5)?",
      "options": [
        "S",
        "Q",
        "T",
        "P",
        "R"
      ],
      "answer": 0,
      "jawabanBenarTeks": "S",
      "explanation": "Q di urutan 1. P sesudah T dan sebelum R -> T < P < R. S tepat setelah R -> R, S. Jadi urutan lengkap: Q (1), T (2), P (3), R (4), S (5).",
      "cite": "Asesmen Hakim • Penalaran Analitis",
      "_homogenVer": 2,
      "_oldAnsHash": "3t2w"
    },
    {
      "id": "aph1_27",
      "q": "<span style=\"display:inline-block;background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Analitis • Peradilan</span><br>Berdasarkan soal sebelumnya (Q, T, P, R, S), jika berkas T dan P bertukar posisi karena saksi berkas P datang lebih awal, berkas manakah yang berada di urutan ke-3?",
      "options": [
        "Q",
        "S",
        "P",
        "R",
        "T"
      ],
      "answer": 4,
      "jawabanBenarTeks": "T",
      "explanation": "Urutan awal: Q (1), T (2), P (3), R (4), S (5). Setelah T dan P bertukar: Q (1), P (2), T (3), R (4), S (5). Urutan ke-3 adalah T.",
      "cite": "Asesmen Hakim • Penalaran Analitis",
      "_homogenVer": 2,
      "_oldAnsHash": "3t2x"
    },
    {
      "id": "aph1_28",
      "q": "<span style=\"display:inline-block;background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Analitis • Peradilan</span><br>Seorang Ketua Pengadilan menugaskan lima hakim (A, B, C, D, E) untuk piket pengawasan bidang secara bergiliran Senin sampai Jumat (1 hari 1 hakim):<br>• Hakim C bertugas tepat sebelum Hakim E.<br>• Hakim A bertugas pada hari Jumat.<br>• Hakim D bertugas pada hari Kamis.<br>• Hakim B tidak bertugas berdekatan dengan Hakim D.<br><br>Siapakah yang bertugas pada hari Senin?",
      "options": [
        "Dijadwalkan Hakim D",
        "Dijadwalkan Hakim C",
        "Belum dapat dipastikan",
        "Dijadwalkan Hakim B",
        "Dijadwalkan Hakim E"
      ],
      "answer": 3,
      "jawabanBenarTeks": "Dijadwalkan Hakim B",
      "explanation": "Kamis = D, Jumat = A. B tidak berdekatan dengan D (bukan Rabu). C tepat sebelum E sehingga C-E mengisi Selasa-Rabu! Maka Senin diisi oleh Hakim B.",
      "cite": "Asesmen Pimpinan • Analisis Penjadwalan",
      "_homogenVer": 2,
      "_oldAnsHash": "1548dip"
    },
    {
      "id": "aph1_29",
      "q": "<span style=\"display:inline-block;background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Analitis • Peradilan</span><br>Empat panitera pengganti (K, L, M, N) menyelesaikan minutasi berkas dalam minggu ini dengan jumlah berbeda:<br>• Jumlah minutasi L lebih banyak dari K, tetapi tidak lebih banyak dari M.<br>• Jumlah minutasi N lebih sedikit dari K.<br><br>Siapakah yang memiliki jumlah minutasi terbanyak kedua?",
      "options": [
        "Belum dapat ditentukan",
        "Panitera Pengganti M",
        "Panitera Pengganti L",
        "Panitera Pengganti K",
        "Panitera Pengganti N"
      ],
      "answer": 2,
      "jawabanBenarTeks": "Panitera Pengganti L",
      "explanation": "Urutan dari terbanyak: M > L > K > N. Maka terbanyak kedua adalah L.",
      "cite": "Asesmen Pimpinan • Perbandingan Kinerja",
      "_homogenVer": 2,
      "_oldAnsHash": "3t2p"
    },
    {
      "id": "aph1_30",
      "q": "<span style=\"display:inline-block;background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Analitis • Peradilan</span><br>Dalam ruang rapat pimpinan, enam orang (Ketua, Wakil, Panitera, Sekretaris, Hakim A, Hakim B) duduk mengelilingi meja bundar:<br>• Ketua duduk berhadapan langsung dengan Wakil.<br>• Panitera duduk di sebelah kanan Ketua.<br>• Sekretaris duduk berhadapan dengan Panitera.<br>• Hakim A duduk di antara Ketua dan Sekretaris.<br><br>Di antara siapa sajakah Hakim B duduk?",
      "options": [
        "Ketua dan Panitera",
        "Wakil dan Panitera",
        "Ketua dan Sekretaris",
        "Panitera dan Sekretaris",
        "Wakil dan Hakim A"
      ],
      "answer": 1,
      "jawabanBenarTeks": "Wakil dan Panitera",
      "explanation": "Posisi searah jarum jam: Ketua (12), Hakim A (10), Sekretaris (8), Wakil (6), Panitera (4) — cek: Panitera di sebelah kanan Ketua (arah jam 2), maka Sekretaris berhadapan dengannya (arah jam 8), Hakim A di antara Ketua (12) dan Sekretaris (8) yaitu jam 10. Kursi kosong tersisa di jam 4 (antara Panitera di jam 2 dan Wakil di jam 6)! Jadi Hakim B duduk di antara Wakil dan Panitera.",
      "cite": "Asesmen Pimpinan • Posisi Melingkar",
      "_homogenVer": 2,
      "_oldAnsHash": "1rl1xyc"
    },
    {
      "id": "aph1_31",
      "q": "<span style=\"display:inline-block;background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Analitis • Peradilan</span><br>Sebuah pengadilan menyusun jadwal sidang hari Selasa untuk 4 majelis (M1, M2, M3, M4) di 2 ruang sidang (Ruang Utama dan Ruang Dua) pada sesi Pagi dan Siang:<br>• M1 hanya bisa bersidang pada sesi Pagi.<br>• M2 dan M3 harus bersidang di ruangan yang sama tetapi sesi berbeda.<br>• M4 bersidang di Ruang Utama pada sesi Siang.<br><br>Di manakah dan kapan M1 bersidang?",
      "options": [
        "Di Ruang Utama pada sesi Pagi",
        "Di Ruang Dua pada sesi Siang",
        "Di Ruang Dua pada sesi Pagi",
        "Di Ruang Utama pada sesi Siang",
        "Ruang Utama atau Dua sesi Pagi"
      ],
      "answer": 0,
      "jawabanBenarTeks": "Di Ruang Utama pada sesi Pagi",
      "explanation": "M4 = Utama Siang. Karena M2 & M3 di ruangan yang sama tetapi sesi berbeda (Pagi & Siang), keduanya tidak bisa di Ruang Utama (karena Utama Siang sudah diisi M4). Jadi M2 & M3 mengisi Ruang Dua Pagi & Siang. Tersisa Ruang Utama Pagi untuk M1!",
      "cite": "Asesmen Pimpinan • Matriks Jadwal Sidang",
      "_homogenVer": 2,
      "_oldAnsHash": "1tgvayj"
    },
    {
      "id": "aph1_32",
      "q": "<span style=\"display:inline-block;background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Analitis • Peradilan</span><br>Berdasarkan kondisi pada soal sebelumnya (M1 di Utama Pagi, M4 di Utama Siang, M2 & M3 di Ruang Dua), jika M2 tidak bisa bersidang bersamaan dengan M1, kapan M2 dan M3 bersidang?",
      "options": [
        "Jadwal sesi M2 dan M3 belum dapat ditentukan pasti",
        "M2 dan M3 sama-sama dijadwalkan bersidang pada sesi Siang",
        "M2 di Ruang Utama Pagi, sedangkan M3 Ruang Dua Siang",
        "M2 di Ruang Dua Pagi, sedangkan M3 Ruang Dua Siang",
        "M2 di Ruang Dua Siang, sedangkan M3 Ruang Dua Pagi"
      ],
      "answer": 4,
      "jawabanBenarTeks": "M2 di Ruang Dua Siang, sedangkan M3 Ruang Dua Pagi",
      "explanation": "M1 bersidang di sesi Pagi. Karena M2 tidak bisa bersamaan dengan M1, M2 harus di sesi Siang (Ruang Dua Siang), sehingga M3 di Ruang Dua Pagi.",
      "cite": "Asesmen Pimpinan • Matriks Jadwal Sidang",
      "_homogenVer": 2,
      "_oldAnsHash": "7xqh6z"
    },
    {
      "id": "aph1_33",
      "q": "<span style=\"display:inline-block;background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Analitis • Peradilan</span><br>Tiga berkas perkara (Waris, Cerai Talak, Ekonomi Syariah) diperiksa oleh tiga hakim (H1, H2, H3) secara bergantian:<br>• H1 selalu memeriksa lebih dulu dari H3.<br>• Berkas Ekonomi Syariah diperiksa oleh H2, bukan pada urutan pertama.<br>• Berkas Waris diperiksa pada urutan pertama.<br><br>Berkas apakah yang diperiksa oleh H3?",
      "options": [
        "Berkas perkara Waris",
        "Belum dapat ditentukan",
        "Berkas Cerai Talak",
        "Waris atau Cerai Talak",
        "Berkas Ekonomi Syariah"
      ],
      "answer": 2,
      "jawabanBenarTeks": "Berkas Cerai Talak",
      "explanation": "Urutan 1 = Waris (bukan H2, dan H1 sebelum H3 -> Urutan 1 pasti H1). Urutan 2 = Ekonomi Syariah oleh H2 (karena H2 tidak di urutan 1, maka H2 bisa di 2 atau 3; jika H2 di 2 maka H3 di 3 memeriksa Cerai Talak; jika H2 di 3 maka H3 di 2 memeriksa Cerai Talak). Dalam kedua kasus, H3 selalu memeriksa Cerai Talak!",
      "cite": "Asesmen Hakim • Logika Analitis",
      "_homogenVer": 2,
      "_oldAnsHash": "1dkdfme"
    },
    {
      "id": "aph1_34",
      "q": "<span style=\"display:inline-block;background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Analitis • Peradilan</span><br>Pada seleksi calon pimpinan, nilai akhir ditentukan dari 4 komponen dengan bobot berbeda: Integritas (tertinggi), Manajerial, Teknis Yudisial, dan Wawancara (lebih tinggi dari Teknis Yudisial, tetapi di bawah Manajerial). Urutan bobot dari tertinggi ke terendah adalah...",
      "options": [
        "Integritas, Manajerial, Wawancara, Teknis Yudisial",
        "Wawancara, Integritas, Manajerial, Teknis Yudisial",
        "Integritas, Wawancara, Manajerial, Teknis Yudisial",
        "Manajerial, Integritas, Wawancara, Teknis Yudisial",
        "Integritas, Manajerial, Teknis Yudisial, Wawancara"
      ],
      "answer": 0,
      "jawabanBenarTeks": "Integritas, Manajerial, Wawancara, Teknis Yudisial",
      "explanation": "Integritas paling tinggi. Teknis < Wawancara < Manajerial. Urutan: Integritas > Manajerial > Wawancara > Teknis Yudisial.",
      "cite": "Asesmen Pimpinan • Pengurutan",
      "_homogenVer": 2,
      "_oldAnsHash": "1210072"
    },
    {
      "id": "aph1_35",
      "q": "<span style=\"display:inline-block;background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Analitis • Peradilan</span><br>Lima satker pengadilan (S1, S2, S3, S4, S5) dinilai rasio penyelesaian perkaranya:<br>• Rasio S3 lebih tinggi dari S1, tetapi lebih rendah dari S5.<br>• Rasio S2 lebih tinggi dari S5.<br>• Rasio S4 berada tepat di antara S1 dan S3.<br><br>Satker manakah yang menempati peringkat ke-3 dari atas?",
      "options": [
        "S1",
        "S2",
        "S3",
        "S4",
        "S5"
      ],
      "answer": 2,
      "jawabanBenarTeks": "S3",
      "explanation": "Urutan dari tertinggi: S2 > S5 > S3 > S4 > S1. Peringkat ke-3 dari atas adalah S3.",
      "cite": "Asesmen Pimpinan • Peringkat Satker",
      "_homogenVer": 2,
      "_oldAnsHash": "3hnor"
    },
    {
      "id": "aph1_36",
      "q": "<span style=\"display:inline-block;background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Analitis • Peradilan</span><br>Dari soal peringkat satker di atas (S2 > S5 > S3 > S4 > S1), pernyataan manakah yang PASTI SALAH?",
      "options": [
        "Rasio penyelesaian S5 menempati peringkat kedua.",
        "Rasio penyelesaian S4 lebih tinggi daripada S1.",
        "Rasio penyelesaian S2 menempati peringkat tertinggi.",
        "Rasio penyelesaian S3 lebih rendah daripada S2.",
        "Rasio penyelesaian S4 lebih tinggi daripada S5."
      ],
      "answer": 4,
      "jawabanBenarTeks": "Rasio penyelesaian S4 lebih tinggi daripada S5.",
      "explanation": "S5 berada di peringkat 2, sedangkan S4 di peringkat 4. Jadi S4 lebih tinggi dari S5 pasti salah.",
      "cite": "Asesmen Pimpinan • Peringkat Satker",
      "_homogenVer": 2,
      "_oldAnsHash": "428whw"
    },
    {
      "id": "aph1_37",
      "q": "<span style=\"display:inline-block;background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Analitis • Peradilan</span><br>Sebuah tim audit internal akan memeriksa 4 bagian: Kepaniteraan Hukum, Kepaniteraan Gugatan, Kepaniteraan Permohonan, dan Kesekretariatan:<br>• Kesekretariatan diperiksa bukan yang pertama dan bukan yang terakhir.<br>• Kepaniteraan Gugatan diperiksa tepat sebelum Kepaniteraan Permohonan.<br>• Kepaniteraan Hukum diperiksa paling akhir.<br><br>Bagian manakah yang diperiksa pertama kali?",
      "options": [
        "Urutan belum dapat ditentukan",
        "Diperiksa Kepaniteraan Hukum",
        "Diperiksa Kepaniteraan Gugatan",
        "Diperiksa Kepaniteraan Permohonan",
        "Diperiksa bagian Kesekretariatan"
      ],
      "answer": 2,
      "jawabanBenarTeks": "Diperiksa Kepaniteraan Gugatan",
      "explanation": "Urutan 4 = Hukum. Kesekretariatan tidak di 1 dan tidak di 4, serta Gugatan tepat sebelum Permohonan. Maka Gugatan-Permohonan harus berurutan di 1-2, dan Kesekretariatan di 3! Urutan: Gugatan (1), Permohonan (2), Kesekretariatan (3), Hukum (4).",
      "cite": "Asesmen Pimpinan • Urutan Audit",
      "_homogenVer": 2,
      "_oldAnsHash": "lrj1gf"
    },
    {
      "id": "aph1_38",
      "q": "<span style=\"display:inline-block;background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Analitis • Peradilan</span><br>Tiga orang saksi (A, B, C) dan dua orang ahli (X, Y) dimintai keterangan secara bergiliran:<br>• Semua saksi diperiksa lebih dulu daripada ahli, atau diselingi satu ahli di antara saksi.<br>• Jika X diperiksa tepat setelah A, maka B diperiksa paling awal.<br>• C diperiksa tepat sebelum A.<br>• Y diperiksa paling akhir.<br><br>Jika X diperiksa tepat setelah A, siapakah yang berada di urutan ke-3?",
      "options": [
        "A",
        "B",
        "C",
        "X",
        "Y"
      ],
      "answer": 0,
      "jawabanBenarTeks": "A",
      "explanation": "B (1), Y (5). C tepat sebelum A, dan X tepat setelah A -> rangkaian berurutan C - A - X menempati posisi 2, 3, 4! Jadi urutan: B (1), C (2), A (3), X (4), Y (5). Urutan ke-3 adalah A.",
      "cite": "Asesmen Hakim • Urutan Saksi",
      "_homogenVer": 2,
      "_oldAnsHash": "3t2e"
    },
    {
      "id": "aph1_39",
      "q": "<span style=\"display:inline-block;background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Analitis • Peradilan</span><br>Dalam penyusunan tim mediasi, dipilih 3 dari 5 hakim/pegawai (R, S, T, U, V):<br>• Jika R dipilih, maka S juga harus dipilih.<br>• T dan U tidak boleh dipilih bersamaan.<br>• V hanya dipilih jika T dipilih.<br><br>Kombinasi tim beranggotakan 3 orang manakah yang MEMENUHI semua syarat?",
      "options": [
        "R, U, V",
        "R, T, V",
        "R, S, U",
        "S, T, U",
        "S, U, V"
      ],
      "answer": 2,
      "jawabanBenarTeks": "R, S, U",
      "explanation": "Cek R, T, V: R dipilih tapi S tidak (salah). Cek R, S, U: R->S terpenuhi, T & U tidak bersama (hanya U), V tidak dipilih (aman). Cek S, T, U: T & U bersama (salah). Cek R, U, V: R tanpa S & V tanpa T (salah). Cek S, U, V: V tanpa T (salah). Jadi hanya R, S, U yang sah!",
      "cite": "Asesmen Pimpinan • Seleksi Tim",
      "_homogenVer": 2,
      "_oldAnsHash": "5tkzkn"
    },
    {
      "id": "aph1_40",
      "q": "<span style=\"display:inline-block;background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Analitis • Peradilan</span><br>Berdasarkan syarat tim mediasi pada soal nomor 39, jika S TIDAK dipilih, siapakah 3 anggota tim yang wajib terbentuk?",
      "options": [
        "Tim mediasi diisi oleh R, U, V",
        "Tidak dapat dibentuk tim tiga orang",
        "Tim mediasi diisi oleh S, T, V",
        "Tim mediasi diisi oleh R, T, V",
        "Tim mediasi diisi oleh T, U, V"
      ],
      "answer": 1,
      "jawabanBenarTeks": "Tidak dapat dibentuk tim tiga orang",
      "explanation": "Jika S tidak dipilih, maka R juga tidak boleh dipilih (kontraposisi R->S). Sisa kandidat tinggal T, U, V. Karena T dan U tidak boleh bersamaan, maksimal hanya bisa memilih 2 orang (misal T & V, atau U saja)! Jadi tidak mungkin terbentuk tim 3 orang.",
      "cite": "Asesmen Pimpinan • Seleksi Tim",
      "_homogenVer": 2,
      "_oldAnsHash": "kyhbev"
    },
    {
      "id": "aph1_41",
      "q": "<span style=\"display:inline-block;background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Analitis • Peradilan</span><br>Enam jenis map perkara disusun berderet di lemari arsip: Merah, Biru, Hijau, Kuning, Ungu, dan Putih:<br>• Map Merah berada paling kiri.<br>• Map Putih berada di ujung kanan.<br>• Map Biru berada tepat di antara Map Merah dan Map Hijau.<br>• Map Ungu berada di sebelah kanan Map Kuning.<br><br>Urutan map dari kiri ke kanan yang benar adalah...",
      "options": [
        "Merah, Biru, Hijau, Ungu, Kuning, Putih",
        "Merah, Hijau, Biru, Kuning, Ungu, Putih",
        "Merah, Biru, Hijau, Kuning, Ungu, Putih",
        "Merah, Kuning, Biru, Hijau, Ungu, Putih",
        "Putih, Ungu, Kuning, Hijau, Biru, Merah"
      ],
      "answer": 2,
      "jawabanBenarTeks": "Merah, Biru, Hijau, Kuning, Ungu, Putih",
      "explanation": "Kiri = Merah (1), Kanan = Putih (6). Biru di antara Merah dan Hijau -> Merah (1), Biru (2), Hijau (3). Ungu di kanan Kuning -> Kuning (4), Ungu (5).",
      "cite": "Asesmen Pimpinan MA 2018 • Analitis Rak",
      "_homogenVer": 2,
      "_oldAnsHash": "1jfpona"
    },
    {
      "id": "aph1_42",
      "q": "<span style=\"display:inline-block;background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Analitis • Peradilan</span><br>Empat hakim (P, Q, R, S) berasal dari daerah asal berbeda (Aceh, Medan, Padang, Palembang) dan memegang bidang berbeda (Waris, Ekonomi Syariah, Perkawinan, Wakaf):<br>• Hakim P berasal dari Aceh dan bukan pemegang bidang Wakaf.<br>• Pemegang bidang Ekonomi Syariah berasal dari Padang.<br>• Hakim Q berasal dari Palembang dan memegang bidang Perkawinan.<br>• Hakim R memegang bidang Ekonomi Syariah.<br><br>Bidang apakah yang dipegang oleh Hakim S?",
      "options": [
        "Belum dapat ditentukan",
        "Memegang bidang Wakaf",
        "Bidang Ekonomi Syariah",
        "Memegang bidang Perkawinan",
        "Memegang bidang Waris"
      ],
      "answer": 1,
      "jawabanBenarTeks": "Memegang bidang Wakaf",
      "explanation": "P = Aceh (bukan Wakaf, bukan Eksyar [R], bukan Perkawinan [Q]) -> P = Waris! Q = Palembang (Perkawinan). R = Padang (Eksyar). Tersisa S = Medan dan memegang bidang Wakaf.",
      "cite": "Asesmen Hakim • Matriks Logika",
      "_homogenVer": 2,
      "_oldAnsHash": "3zg15b"
    },
    {
      "id": "aph1_43",
      "q": "<span style=\"display:inline-block;background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Analitis • Peradilan</span><br>Lima peserta asesmen pimpinan memiliki skor integritas berbeda: Andi, Bagus, Citra, Dodi, dan Eka.<br>• Skor Citra lebih tinggi dari Bagus dan Eka.<br>• Skor Andi sama dengan skor Eka.<br>• Skor Dodi lebih tinggi dari Andi, tetapi lebih rendah dari Citra.<br>• Skor Bagus lebih tinggi dari Dodi.<br><br>Siapakah yang memiliki skor terendah?",
      "options": [
        "Peserta Andi sendiri",
        "Peserta Eka sendiri",
        "Peserta Dodi sendiri",
        "Peserta Bagus sendiri",
        "Peserta Andi dan Eka"
      ],
      "answer": 4,
      "jawabanBenarTeks": "Peserta Andi dan Eka",
      "explanation": "Andi = Eka. Dodi > Andi(=Eka). Bagus > Dodi. Citra > Bagus. Urutan: Citra > Bagus > Dodi > Andi = Eka. Yang terendah adalah Andi dan Eka.",
      "cite": "Asesmen Pimpinan MA 2018 • Perbandingan",
      "_homogenVer": 2,
      "_oldAnsHash": "1vki52d"
    },
    {
      "id": "aph1_44",
      "q": "<span style=\"display:inline-block;background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Analitis • Peradilan</span><br>Jadwal keberangkatan dinas 4 pimpinan (Ketua, Wakil, Panitera, Sekretaris) antara Senin sampai Jumat (tidak ada yang berangkat di hari yang sama):<br>• Sekretaris berangkat 1 hari setelah Panitera.<br>• Wakil berangkat 3 hari sebelum Ketua.<br>• Panitera berangkat pada hari Rabu.<br><br>Pada hari apakah Wakil dan Ketua berangkat?",
      "options": [
        "Wakil Selasa, Ketua Kamis",
        "Wakil Rabu, Ketua Jumat",
        "Wakil Senin, Ketua Kamis",
        "Wakil Selasa, Ketua Jumat",
        "Wakil Senin, Ketua Jumat"
      ],
      "answer": 3,
      "jawabanBenarTeks": "Wakil Selasa, Ketua Jumat",
      "explanation": "Panitera = Rabu, Sekretaris = Kamis. Tersisa Senin, Selasa, Jumat. Selisih tepat 3 hari dari hari yang tersisa hanyalah Selasa dan Jumat (Selasa + 3 hari = Jumat). Jadi Wakil = Selasa, Ketua = Jumat.",
      "cite": "Asesmen Pimpinan • Penjadwalan",
      "_homogenVer": 2,
      "_oldAnsHash": "s1o3dp"
    },
    {
      "id": "aph1_45",
      "q": "<span style=\"display:inline-block;background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Analitis • Peradilan</span><br>Tiga ruangan arsip (R1, R2, R3) menyimpan berkas tahun 2023, 2024, dan 2025 secara terpisah:<br>• Berkas 2025 tidak disimpan di R1.<br>• Jika berkas 2024 disimpan di R2, maka berkas 2023 disimpan di R1.<br>• Berkas 2024 memang disimpan di R2.<br><br>Di manakah berkas tahun 2025 disimpan?",
      "options": [
        "Disimpan di Ruang R2",
        "Belum dapat dipastikan",
        "Ruang R1 maupun R3",
        "Disimpan di Ruang R1",
        "Disimpan di Ruang R3"
      ],
      "answer": 4,
      "jawabanBenarTeks": "Disimpan di Ruang R3",
      "explanation": "2024 = R2. Maka 2023 = R1. Tersisa R3 untuk berkas tahun 2025 (sesuai syarat 2025 tidak di R1).",
      "cite": "Asesmen Pimpinan • Analitis Sederhana",
      "_homogenVer": 2,
      "_oldAnsHash": "3hnnu"
    },
    {
      "id": "aph1_46",
      "q": "<span style=\"display:inline-block;background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Analitis • Peradilan</span><br>Dalam satu majelis hakim terdapat 1 Hakim Ketua dan 2 Hakim Anggota (A1, A2). Mereka duduk di kursi kiri, tengah, dan kanan:<br>• Hakim Ketua selalu duduk di kursi tengah.<br>• A1 memiliki masa kerja lebih lama dari A2 dan selalu duduk di sebelah kanan Hakim Ketua.<br><br>Jika seorang pengunjung menghadap ke arah meja majelis, di sisi manakah menurut pandangan pengunjung Hakim A1 duduk?",
      "options": [
        "Belum dapat ditentukan",
        "Di belakang Hakim Ketua",
        "Tepat di kursi tengah",
        "Di sisi kiri pengunjung",
        "Di sisi kanan pengunjung"
      ],
      "answer": 3,
      "jawabanBenarTeks": "Di sisi kiri pengunjung",
      "explanation": "Kanan menurut majelis yang menghadap ke ruang sidang adalah sisi kiri menurut pengunjung yang menghadap ke meja majelis!",
      "cite": "Asesmen Hakim • Spasial Persidangan",
      "_homogenVer": 2,
      "_oldAnsHash": "2nof59"
    },
    {
      "id": "aph1_47",
      "q": "<span style=\"display:inline-block;background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Analitis • Peradilan</span><br>Empat berkas banding (B1, B2, B3, B4) dikirim ke Pengadilan Tinggi Agama:<br>• B2 dikirim lebih dulu dari B4.<br>• B1 dikirim paling akhir.<br>• B3 dikirim tepat setelah B2.<br><br>Urutan pengiriman dari yang pertama ke terakhir adalah...",
      "options": [
        "B2, B3, B1, B4",
        "B2, B4, B3, B1",
        "B4, B2, B3, B1",
        "B3, B2, B4, B1",
        "B2, B3, B4, B1"
      ],
      "answer": 4,
      "jawabanBenarTeks": "B2, B3, B4, B1",
      "explanation": "B1 paling akhir (4). B3 tepat setelah B2 -> (B2, B3) harus di (1, 2) karena B2 sebelum B4 -> B4 di posisi 3. Urutan: B2, B3, B4, B1.",
      "cite": "Asesmen Hakim • Urutan Berkas",
      "_homogenVer": 2,
      "_oldAnsHash": "7pmuz"
    },
    {
      "id": "aph1_48",
      "q": "<span style=\"display:inline-block;background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Analitis • Peradilan</span><br>Sebuah pengadilan memiliki 4 program prioritas: e-Litigasi, PTSP Prima, Zona Integritas, dan Sidang Keliling:<br>• Zona Integritas dievaluasi sebelum PTSP Prima.<br>• e-Litigasi dievaluasi sesudah Sidang Keliling, tetapi sebelum Zona Integritas.<br><br>Program manakah yang dievaluasi pada urutan ke-2?",
      "options": [
        "Belum dapat ditentukan",
        "Program kerja PTSP Prima",
        "Program layanan e-Litigasi",
        "Program Zona Integritas",
        "Program Sidang Keliling"
      ],
      "answer": 2,
      "jawabanBenarTeks": "Program layanan e-Litigasi",
      "explanation": "Sidang Keliling < e-Litigasi < Zona Integritas < PTSP Prima. Urutan ke-2 adalah e-Litigasi.",
      "cite": "Asesmen Pimpinan • Prioritas Program",
      "_homogenVer": 2,
      "_oldAnsHash": "5l623x"
    },
    {
      "id": "aph1_49",
      "q": "<span style=\"display:inline-block;background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Analitis • Peradilan</span><br>Lima petugas PTSP (D, E, F, G, H) melayani loket 1 sampai 5:<br>• F melayani loket bernomor genap, tetapi bukan loket 2.<br>• Nomor loket D lebih besar daripada E, tetapi lebih kecil daripada G.<br>• H melayani loket 1.<br><br>Jika G melayani loket 5, siapakah yang melayani loket 2?",
      "options": [
        "D",
        "E",
        "F",
        "G",
        "H"
      ],
      "answer": 1,
      "jawabanBenarTeks": "E",
      "explanation": "H = 1, G = 5. F bernomor genap selain 2 -> F = 4. Tersisa loket 2 dan 3 untuk D dan E. Karena nomor loket E < D < G (5), maka E = 2 dan D = 3.",
      "cite": "Asesmen Pimpinan • Penempatan Loket",
      "_homogenVer": 2,
      "_oldAnsHash": "3t2i"
    },
    {
      "id": "aph1_50",
      "q": "<span style=\"display:inline-block;background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Analitis • Peradilan</span><br>Tiga perkara (P1, P2, P3) dijadwalkan dengan total durasi maksimal 150 menit:<br>• P1 membutuhkan waktu dua kali lipat dari P2.<br>• P3 membutuhkan waktu 30 menit lebih singkat dari P1.<br>• P2 membutuhkan waktu 30 menit.<br><br>Berapa sisa waktu yang tersedia dari batas maksimal 150 menit?",
      "options": [
        "0 menit",
        "15 menit",
        "30 menit",
        "45 menit",
        "60 menit"
      ],
      "answer": 2,
      "jawabanBenarTeks": "30 menit",
      "explanation": "P2 = 30 menit. P1 = 2 × 30 = 60 menit. P3 = 60 − 30 = 30 menit. Total = 30 + 60 + 30 = 120 menit. Sisa waktu = 150 − 120 = 30 menit.",
      "cite": "Asesmen Pimpinan • Analitis Kuantitatif",
      "_homogenVer": 2,
      "_oldAnsHash": "lq741x"
    }
  ],
  "modul_asesmen_pimpinan_2": [
    {
      "id": "aph2_01",
      "q": "<span style=\"display:inline-block;background:#fef3c7;color:#b45309;border:1px solid #fde68a;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">SJT Integritas & Pimpinan Hakim</span><br>Saat memeriksa berkas perkara, Anda mendapati bahwa salah satu pihak yang berperkara memiliki hubungan kekerabatan jauh dengan Anda, meskipun perkara tersebut tampak sederhana. Sikap Anda yang paling tepat adalah...",
      "options": [
        "Memutus perkara dengan memenangkan pihak lawan secara sepihak demi menepis dugaan keberpihakan.",
        "Melaporkan serta mengajukan pengunduran diri dari majelis pemeriksa sesuai hukum acara dan KEPPH.",
        "Tetap memeriksa dan memutus perkara secara tertutup agar jadwal persidangan tidak mengalami penundaan.",
        "Menyerahkan penyusunan pertimbangan putusan sepenuhnya kepada hakim anggota tanpa ikut memberikan suara.",
        "Meminta pihak berkerabat tersebut menempuh perdamaian di luar sidang sebelum pemeriksaan pokok perkara."
      ],
      "answer": 1,
      "jawabanBenarTeks": "Melaporkan serta mengajukan pengunduran diri dari majelis pemeriksa sesuai hukum acara dan KEPPH.",
      "explanation": "Menjaga imparsialitas dan menghindari konflik kepentingan (serta potensi hak ingkar) merupakan prinsip utama integritas hakim dalam KEPPH dan hukum acara.",
      "cite": "SJT Integritas Hakim • Konflik Kepentingan",
      "_homogenVer": 2,
      "_oldAnsHash": "1p6b741"
    },
    {
      "id": "aph2_02",
      "q": "<span style=\"display:inline-block;background:#fef3c7;color:#b45309;border:1px solid #fde68a;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">SJT Integritas & Pimpinan Hakim</span><br>Sehari setelah membacakan putusan yang memenangkan pihak Tergugat, Anda menerima kiriman parsel mewah di rumah dinas tanpa nama pengirim yang jelas, namun diantar oleh kurir yang menyebut nama kuasa hukum Tergugat. Tindakan Anda adalah...",
      "options": [
        "Membiarkan bingkisan tersebut tetap berada di pos keamanan tanpa membuat laporan tertulis resmi.",
        "Menerima parsel tersebut lalu menyalurkannya seluruhnya kepada panti sosial atas nama pengadilan.",
        "Menyimpan bingkisan tersebut di ruang kepaniteraan sebagai barang inventaris bersama satuan kerja.",
        "Menghubungi kuasa hukum Tergugat guna memastikan maksud pengiriman sebelum membuat berita acara.",
        "Menolak kiriman melalui kurir atau melaporkannya secara resmi kepada UPG, pimpinan, dan KPK."
      ],
      "answer": 4,
      "jawabanBenarTeks": "Menolak kiriman melalui kurir atau melaporkannya secara resmi kepada UPG, pimpinan, dan KPK.",
      "explanation": "Hakim dilarang keras menerima gratifikasi yang berhubungan dengan jabatan. Langkah paling berintegritas adalah menolak/melaporkan ke Unit Pengendalian Gratifikasi (UPG) / KPK sesuai ketentuan.",
      "cite": "SJT Integritas Hakim • Anti-Gratifikasi",
      "_homogenVer": 2,
      "_oldAnsHash": "rimsr0"
    },
    {
      "id": "aph2_03",
      "q": "<span style=\"display:inline-block;background:#fef3c7;color:#b45309;border:1px solid #fde68a;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">SJT Integritas & Pimpinan Hakim</span><br>Seorang pejabat daerah menghubungi Anda secara pribadi sebelum sidang putusan perkara sengketa ekonomi syariah untuk \"sekadar menitipkan salam dan berharap putusan membawa kesejukan\". Sikap Anda adalah...",
      "options": [
        "Mendengarkan pesan pejabat tersebut secara ramah lalu menjadikannya bahan pertimbangan sosiologis majelis.",
        "Mengakomodasi sebagian kecil tuntutan pihak terkait agar keseimbangan hubungan antarlembaga tetap terjaga.",
        "Mengunggah rekaman percakapan pejabat daerah tersebut ke akun media sosial demi transparansi publik.",
        "Menegaskan santun bahwa putusan murni berlandaskan hukum dan fakta, lalu melaporkan intervensi tersebut.",
        "Meminta panitera menghubungi balik pejabat tersebut guna mengundangnya hadir resmi ke ruang kerja."
      ],
      "answer": 3,
      "jawabanBenarTeks": "Menegaskan santun bahwa putusan murni berlandaskan hukum dan fakta, lalu melaporkan intervensi tersebut.",
      "explanation": "Hakim wajib menjaga kemandirian (independensi) dari intervensi pihak mana pun, menolak secara bermartabat, dan mencatat/melaporkan upaya intervensi sesuai mekanisme internal.",
      "cite": "SJT Integritas Hakim • Independensi",
      "_homogenVer": 2,
      "_oldAnsHash": "7kb9tw"
    },
    {
      "id": "aph2_04",
      "q": "<span style=\"display:inline-block;background:#fef3c7;color:#b45309;border:1px solid #fde68a;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">SJT Integritas & Pimpinan Hakim</span><br>Sebagai Ketua Pengadilan yang baru dilantik, Anda menemukan budaya keterlambatan minutasi perkara yang dianggap wajar oleh sebagian aparatur. Langkah kepemimpinan yang paling tepat adalah...",
      "options": [
        "Mengambil alih penyelesaian administrasi minutasi perkara tertunggak secara langsung bersama wakil ketua.",
        "Memaklumi kebiasaan lama tersebut secara bertahap agar suasana kerja kolegial tetap kondusif.",
        "Menjatuhkan teguran terbuka kepada seluruh aparatur kepaniteraan pada saat jam layanan berlangsung.",
        "Menangguhkan target ketepatan waktu minutasi selama satu triwulan masa transisi kepemimpinan baru.",
        "Mengevaluasi akar kendala, menetapkan target SLA minutasi SIPP, dan membina secara objektif."
      ],
      "answer": 4,
      "jawabanBenarTeks": "Mengevaluasi akar kendala, menetapkan target SLA minutasi SIPP, dan membina secara objektif.",
      "explanation": "Pimpinan pengadilan harus memadukan keteladanan (W), sistem pengawasan terukur (C/D), dan ketegasan asertif tanpa emosional (K & E).",
      "cite": "SJT Pimpinan Pengadilan • Manajemen Perubahan",
      "_homogenVer": 2,
      "_oldAnsHash": "9b34ua"
    },
    {
      "id": "aph2_05",
      "q": "<span style=\"display:inline-block;background:#fef3c7;color:#b45309;border:1px solid #fde68a;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">SJT Integritas & Pimpinan Hakim</span><br>Dalam musyawarah majelis hakim, pendapat hukum Anda berbeda tajam dengan Hakim Ketua yang lebih senior. Sikap yang paling tepat adalah...",
      "options": [
        "Menyampaikan argumen yuridis secara tenang dan objektif, atau mencatatkan dissenting opinion sesuai prosedur.",
        "Mengikuti pendapat hukum Hakim Ketua secara langsung demi menjaga harmoni dan senioritas majelis.",
        "Menunda penandatanganan konsep putusan sampai Hakim Ketua bersedia mengubah pertimbangan hukumnya.",
        "Menyatakan keberatan terbuka atas pendapat Hakim Ketua di hadapan para pihak saat persidangan.",
        "Meminta pandangan hukum hakim di luar majelis pemeriksa untuk menengahi perbedaan pendapat tersebut."
      ],
      "answer": 0,
      "jawabanBenarTeks": "Menyampaikan argumen yuridis secara tenang dan objektif, atau mencatatkan dissenting opinion sesuai prosedur.",
      "explanation": "Hakim memiliki kemandirian fungsional. Perbedaan pendapat diselesaikan secara argumentatif-akademis di ruang musyawarah, dan jika tidak tercapai mufakat, ditempuh mekanisme dissenting opinion secara tertutup dan bermartabat.",
      "cite": "SJT Integritas Hakim • Musyawarah Majelis",
      "_homogenVer": 2,
      "_oldAnsHash": "156lbao"
    },
    {
      "id": "aph2_06",
      "q": "<span style=\"display:inline-block;background:#fef3c7;color:#b45309;border:1px solid #fde68a;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">SJT Integritas & Pimpinan Hakim</span><br>Rekan sesama hakim meminta Anda membocorkan draf amar putusan perkara terkenal yang sedang Anda tangani karena ia penasaran dan berjanji tidak memberi tahu siapa pun. Sikap Anda adalah...",
      "options": [
        "Mengirimkan ringkasan duduk perkara dan analisis majelis melalui saluran komunikasi internal tertutup.",
        "Memperlihatkan draf pertimbangan hukumnya saja tanpa menyebutkan bunyi amar putusan akhir perkara.",
        "Meminta persetujuan Ketua Pengadilan terlebih dahulu sebelum membagikan konsep putusan kepada kolega.",
        "Menyampaikan garis besar arah putusan secara lisan karena rekan hakim terikat sumpah jabatan.",
        "Menolak secara tegas namun santun sebab musyawarah majelis wajib dirahasiakan sebelum sidang pengucapan."
      ],
      "answer": 4,
      "jawabanBenarTeks": "Menolak secara tegas namun santun sebab musyawarah majelis wajib dirahasiakan sebelum sidang pengucapan.",
      "explanation": "Rahasia musyawarah majelis (Pasal/KEPPH) berlaku mutlak terhadap siapa pun, termasuk sesama rekan hakim di luar majelis perkara tersebut.",
      "cite": "SJT Integritas Hakim • Kerahasiaan Putusan",
      "_homogenVer": 2,
      "_oldAnsHash": "1imtt01"
    },
    {
      "id": "aph2_07",
      "q": "<span style=\"display:inline-block;background:#fef3c7;color:#b45309;border:1px solid #fde68a;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">SJT Integritas & Pimpinan Hakim</span><br>Saat Anda memimpin persidangan, salah satu pihak mulai berbicara dengan nada tinggi dan menuduh pengadilan tidak adil. Tindakan Anda adalah...",
      "options": [
        "Meninggikan intonasi suara secara tegas agar pihak tersebut segera tunduk pada wibawa majelis.",
        "Mencatat sikap emosional pihak tersebut sebagai pertimbangan utama yang memberatkan dalam putusan akhir.",
        "Tetap tenang, mengingatkan tata tertib persidangan secara berwibawa, dan mengatur giliran bicara berimbang.",
        "Menutup persidangan seketika tanpa menetapkan jadwal tunda hingga pihak tersebut menyampaikan maaf tertulis.",
        "Membiarkan pihak tersebut meluapkan seluruh tuduhannya tanpa kendali agar tidak dinilai membatasi hak."
      ],
      "answer": 2,
      "jawabanBenarTeks": "Tetap tenang, mengingatkan tata tertib persidangan secara berwibawa, dan mengatur giliran bicara berimbang.",
      "explanation": "Kematangan emosi (E), pengendalian sidang (P), dan ketegasan asertif sesuai tata tertib (K & W) adalah ciri utama hakim profesional.",
      "cite": "SJT Hakim • Pengendalian Persidangan",
      "_homogenVer": 2,
      "_oldAnsHash": "1l9ykre"
    },
    {
      "id": "aph2_08",
      "q": "<span style=\"display:inline-block;background:#fef3c7;color:#b45309;border:1px solid #fde68a;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">SJT Integritas & Pimpinan Hakim</span><br>Anda melihat unggahan di media sosial yang menyudutkan pengadilan tempat Anda bertugas terkait sebuah perkara yang kebetulan sedang Anda periksa. Sikap Anda yang paling tepat adalah...",
      "options": [
        "Menyesuaikan arah pertimbangan putusan agar selaras dengan ekspektasi keadilan masyarakat di media sosial.",
        "Memanggil pengunggah konten tersebut ke persidangan berikutnya untuk dimintai pertanggungjawaban secara lisan.",
        "Memberikan klarifikasi teknis duduk perkara secara langsung melalui kolom komentar akun pribadi Anda.",
        "Mengunggah ringkasan alat bukti persidangan yang bersifat terbuka guna meluruskan kesalahpahaman warganet.",
        "Fokus memeriksa perkara secara objektif dan menyerahkan tanggapan kelembagaan resmi ke Humas."
      ],
      "answer": 4,
      "jawabanBenarTeks": "Fokus memeriksa perkara secara objektif dan menyerahkan tanggapan kelembagaan resmi ke Humas.",
      "explanation": "Hakim tidak boleh terpancing berpolemik di media sosial tentang perkara yang ditanganinya; komunikasi publik satu pintu melalui Humas sesuai SOP.",
      "cite": "SJT Integritas Hakim • Etika Media Sosial",
      "_homogenVer": 2,
      "_oldAnsHash": "11vwrcg"
    },
    {
      "id": "aph2_09",
      "q": "<span style=\"display:inline-block;background:#fef3c7;color:#b45309;border:1px solid #fde68a;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">SJT Integritas & Pimpinan Hakim</span><br>Sebagai Ketua Majelis, Anda mendapati Panitera Pengganti salah mengetik nominal angka nafkah/waris yang cukup fatal dalam draf putusan sebelum sidang pengucapan. Langkah Anda adalah...",
      "options": [
        "Tetap membacakan konsep putusan sesuai jadwal lalu menerbitkan penetapan renvoi setelah sidang selesai.",
        "Menegur kekeliruan Panitera Pengganti secara terbuka di hadapan para pihak sebelum pembacaan putusan.",
        "Menunda pengesahan konsep, mencocokkan ulang angka dengan catatan musyawarah, dan menuntaskan perbaikan.",
        "Menyerahkan koreksi perhitungan nominal tersebut sepenuhnya kepada staf kepaniteraan seusai persidangan.",
        "Membacakan amar pokok secara lisan sambil mengosongkan rincian nominal sampai salinan resmi terbit."
      ],
      "answer": 2,
      "jawabanBenarTeks": "Menunda pengesahan konsep, mencocokkan ulang angka dengan catatan musyawarah, dan menuntaskan perbaikan.",
      "explanation": "Ketelitian detail (D) dan tanggung jawab penuh majelis atas akurasi putusan wajib diutamakan sebelum putusan diucapkan.",
      "cite": "SJT Hakim • Ketelitian Putusan",
      "_homogenVer": 2,
      "_oldAnsHash": "1llez6e"
    },
    {
      "id": "aph2_10",
      "q": "<span style=\"display:inline-block;background:#fef3c7;color:#b45309;border:1px solid #fde68a;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">SJT Integritas & Pimpinan Hakim</span><br>Seorang teman kuliah lama datang ke rumah Anda untuk berkonsultasi mengenai strategi memenangkan gugatan cerai dan harta bersama yang baru didaftarkannya di pengadilan tempat Anda bertugas. Sikap Anda adalah...",
      "options": [
        "Menyarankan teman tersebut mencabut gugatannya lebih dulu agar tidak menimbulkan canggung di pengadilan.",
        "Menolak memberikan konsultasi hukum atas perkara tersebut dan mengarahkannya ke Posbakum atau advokat.",
        "Menerima diskusi perkara tersebut secara lisan asalkan tidak membahas substansi pembuktian pihak lawan.",
        "Membantu mengecek kelengkapan syarat formil surat gugatannya sebatas hubungan pertemanan di luar kantor.",
        "Memberikan gambaran umum strategi pembuktian perdata tanpa menyebutkan identitas majelis pemeriksa perkara."
      ],
      "answer": 1,
      "jawabanBenarTeks": "Menolak memberikan konsultasi hukum atas perkara tersebut dan mengarahkannya ke Posbakum atau advokat.",
      "explanation": "KEPPH melarang hakim memberi nasihat/konsultasi hukum kepada pihak yang berperkara untuk menjaga imparsialitas.",
      "cite": "SJT Integritas Hakim • Imparsialitas",
      "_homogenVer": 2,
      "_oldAnsHash": "1n9mogd"
    },
    {
      "id": "aph2_11",
      "q": "<span style=\"display:inline-block;background:#fef3c7;color:#b45309;border:1px solid #fde68a;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">SJT Integritas & Pimpinan Hakim</span><br>Saat bertugas sebagai pimpinan pengadilan di daerah terpencil, fasilitas kantor sangat terbatas dan beberapa pegawai terlihat kurang bersemangat. Sikap Anda adalah...",
      "options": [
        "Menjalankan standar pelayanan minimum seadanya sambil memaklumi penurunan kedisiplinan kerja para pegawai.",
        "Menunda seluruh program peningkatan mutu layanan sampai revisi anggaran sarana pusat dicairkan penuh.",
        "Menjaga etos pengabdian, mengupayakan inovasi layanan sesuai aturan, dan memotivasi aparatur lewat keteladanan.",
        "Memangkas jam operasional layanan terpadu satu pintu agar beban kerja pegawai tetap proporsional.",
        "Mengajukan permohonan mutasi lebih awal sambil menjalankan rutinitas layanan sesuai ketersediaan sarana."
      ],
      "answer": 2,
      "jawabanBenarTeks": "Menjaga etos pengabdian, mengupayakan inovasi layanan sesuai aturan, dan memotivasi aparatur lewat keteladanan.",
      "explanation": "Kesiapan mengabdi di seluruh wilayah Indonesia, kerja keras (G), adaptabilitas (Z), dan kepemimpinan melayani (L) merupakan karakter utama calon pimpinan dan hakim.",
      "cite": "SJT Pimpinan Pengadilan • Etos Pengabdian",
      "_homogenVer": 2,
      "_oldAnsHash": "fb249u"
    },
    {
      "id": "aph2_12",
      "q": "<span style=\"display:inline-block;background:#fef3c7;color:#b45309;border:1px solid #fde68a;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">SJT Integritas & Pimpinan Hakim</span><br>Anda menemukan indikasi adanya pungutan liar oleh oknum staf terhadap pencari keadilan di luar biaya resmi panjar perkara. Tindakan Anda sebagai pimpinan adalah...",
      "options": [
        "Memutasi oknum staf tersebut ke bagian kesekretariatan internal tanpa membuka berita acara pemeriksaan.",
        "Memberikan peringatan lisan secara tertutup agar citra satuan kerja tetap terjaga di mata publik.",
        "Menunggu adanya pengaduan tertulis resmi dari masyarakat sebelum memulai langkah klarifikasi pengawasan.",
        "Memerintahkan pengembalian kelebihan biaya secara kekeluargaan kepada pihak pencari keadilan tanpa pelaporan.",
        "Mengamankan bukti awal, melaksanakan pemeriksaan internal sesuai SOP pengawasan, dan menindak tegas berjenjang."
      ],
      "answer": 4,
      "jawabanBenarTeks": "Mengamankan bukti awal, melaksanakan pemeriksaan internal sesuai SOP pengawasan, dan menindak tegas berjenjang.",
      "explanation": "Zero tolerance terhadap pungli dan pelanggaran integritas adalah kewajiban mutlak pimpinan pengadilan sesuai SMAP & KEPPH.",
      "cite": "SJT Pimpinan Pengadilan • Zero Tolerance Pungli",
      "_homogenVer": 2,
      "_oldAnsHash": "1sdhqpg"
    },
    {
      "id": "aph2_13",
      "q": "<span style=\"display:inline-block;background:#fef3c7;color:#b45309;border:1px solid #fde68a;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">SJT Integritas & Pimpinan Hakim</span><br>Dalam diskusi kelompok asesmen (LGD), dua peserta lain berdebat keras dan saling memotong pembicaraan sehingga waktu diskusi hampir habis tanpa kesimpulan. Sebagai peserta yang memosisikan diri sebagai calon hakim, sikap Anda adalah...",
      "options": [
        "Mendukung penuh pendapat peserta yang argumennya paling vokal supaya perdebatan tidak berlarut-larut.",
        "Menjaga sikap pasif dan mencatat jalannya perdebatan tanpa menyela guna menghindari gesekan terbuka.",
        "Mengambil jeda santun, merangkum titik temu argumen berbasis data kasus, lalu memfasilitasi mufakat.",
        "Mengusulkan pemungutan suara cepat di antara seluruh peserta agar keputusan kelompok selesai tepat waktu.",
        "Menyampaikan argumen pribadi dengan suara lebih dominan agar diskusi segera berfokus pada usulan Anda."
      ],
      "answer": 2,
      "jawabanBenarTeks": "Mengambil jeda santun, merangkum titik temu argumen berbasis data kasus, lalu memfasilitasi mufakat.",
      "explanation": "Dalam LGD asesmen hakim/pimpinan, penilai mencari sikap tenang (E), objektif berbasis fakta/aturan (R/W), dan kepemimpinan fasilitatif (L).",
      "cite": "SJT Asesmen LGD • Posisi Hakim",
      "_homogenVer": 2,
      "_oldAnsHash": "1erwjre"
    },
    {
      "id": "aph2_14",
      "q": "<span style=\"display:inline-block;background:#fef3c7;color:#b45309;border:1px solid #fde68a;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">SJT Integritas & Pimpinan Hakim</span><br>Terdapat tumpukan berkas perkara mendesak menjelang akhir bulan, sementara Anda juga diminta menghadiri acara seremonial undangan rekan sejawat di luar kota. Pilihan Anda adalah...",
      "options": [
        "Membawa seluruh berkas asli perkara ke lokasi acara luar kota agar keduanya tetap terlaksana.",
        "Memprioritaskan penyelesaian berkas dan minutasi tepat waktu serta menyampaikan permohonan maaf secara santun.",
        "Mendelegasikan pemeriksaan akhir draf pertimbangan hukum kepada panitera pengganti selama perjalanan dinas.",
        "Menunda jadwal pengucapan putusan seluruh perkara akhir bulan ke pekan pertama bulan berikutnya.",
        "Menghadiri undangan seremonial rekan sejawat lebih dulu lalu menyelesaikan berkas lewat kerja lembur."
      ],
      "answer": 1,
      "jawabanBenarTeks": "Memprioritaskan penyelesaian berkas dan minutasi tepat waktu serta menyampaikan permohonan maaf secara santun.",
      "explanation": "Ketuntasan kerja (N), kepatuhan terhadap integritas tugas (W), dan skala prioritas pelayanan pencari keadilan harus didahulukan.",
      "cite": "SJT Hakim • Prioritas & Ketuntasan",
      "_homogenVer": 2,
      "_oldAnsHash": "rlsr2d"
    },
    {
      "id": "aph2_15",
      "q": "<span style=\"display:inline-block;background:#fef3c7;color:#b45309;border:1px solid #fde68a;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">SJT Integritas & Pimpinan Hakim</span><br>Seorang saksi yang hadir di persidangan terlihat sangat gugup dan kesulitan berbahasa Indonesia dengan lancar. Sikap hakim yang paling tepat adalah...",
      "options": [
        "Bersikap sabar, menggunakan kalimat sederhana yang jelas, serta menunjuk penerjemah resmi sesuai acara.",
        "Meminta kuasa hukum pihak terkait mewakili saksi dalam menjawab seluruh pertanyaan majelis hakim.",
        "Meminta pihak yang mengajukan saksi menggantinya dengan saksi lain yang fasih berbahasa Indonesia.",
        "Menyimpulkan sendiri maksud keterangan saksi ke dalam berita acara sidang demi efisiensi waktu.",
        "Melontarkan candaan ringan mengenai logat bicara saksi agar ketegangan di ruang sidang mencair."
      ],
      "answer": 0,
      "jawabanBenarTeks": "Bersikap sabar, menggunakan kalimat sederhana yang jelas, serta menunjuk penerjemah resmi sesuai acara.",
      "explanation": "Keadilan prosedural dan kesetaraan akses keadilan (access to justice) menuntut hakim bersikap sabar, berempati secara profesional, dan mematuhi hukum acara.",
      "cite": "SJT Hakim • Akses Keadilan",
      "_homogenVer": 2,
      "_oldAnsHash": "sk9z9d"
    },
    {
      "id": "aph2_16",
      "q": "<span style=\"display:inline-block;background:#fef3c7;color:#b45309;border:1px solid #fde68a;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">SJT Integritas & Pimpinan Hakim</span><br>Saat proses mediasi perkara sengketa keluarga, salah satu pihak menawarkan imbalan kepada Anda sebagai hakim mediator apabila berhasil membujuk pihak lawan menerima syaratnya. Sikap Anda adalah...",
      "options": [
        "Membujuk pihak lawan secara intensif agar menerima draf kesepakatan demi mempercepat keberhasilan mediasi.",
        "Menolak tegas tawaran imbalan, menegaskan layanan hakim mediator nirbiaya, dan menjaga netralitas penuh.",
        "Mengabaikan ucapan tawaran tersebut tanpa memberikan teguran etik agar suasana mediasi tetap cair.",
        "Mengarahkan pihak tersebut menyumbangkan dana apresiasi langsung ke kas kegiatan sosial satuan kerja.",
        "Menerima tawaran apresiasi tersebut setelah akta perdamaian resmi ditandatangani kedua belah pihak."
      ],
      "answer": 1,
      "jawabanBenarTeks": "Menolak tegas tawaran imbalan, menegaskan layanan hakim mediator nirbiaya, dan menjaga netralitas penuh.",
      "explanation": "Hakim mediator wajib menjaga netralitas penuh dan menolak segala bentuk imbalan sesuai PERMA Mediasi dan KEPPH.",
      "cite": "SJT Hakim • Etika Mediasi",
      "_homogenVer": 2,
      "_oldAnsHash": "1j34xsa"
    },
    {
      "id": "aph2_17",
      "q": "<span style=\"display:inline-block;background:#fef3c7;color:#b45309;border:1px solid #fde68a;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">SJT Integritas & Pimpinan Hakim</span><br>Anda menyadari bahwa dalam putusan yang baru saja Anda bacakan seminggu lalu terdapat kesalahan ketik nama jalan objek sengketa (renvoi/kesalahan redaksional), sementara para pihak belum mengajukan banding. Langkah yang paling tepat adalah...",
      "options": [
        "Menyarankan kedua pihak membuat akta kesepakatan koreksi alamat objek di hadapan pejabat notaris.",
        "Menjatuhkan sanksi disiplin langsung kepada panitera pengganti karena kelalaian pengetikan draf putusan.",
        "Memproses perbaikan kesalahan tulis secara sah dan transparan sesuai ketentuan hukum acara.",
        "Membiarkan redaksi tersebut sepanjang para pihak memahami letak fisik objek sengketa di lapangan.",
        "Memperbarui dokumen elektronik pada sistem SIPP secara langsung sebelum salinan putusan diambil pihak."
      ],
      "answer": 2,
      "jawabanBenarTeks": "Memproses perbaikan kesalahan tulis secara sah dan transparan sesuai ketentuan hukum acara.",
      "explanation": "Integritas dan akuntabilitas menuntut perbaikan dilakukan melalui prosedur resmi yang sah dan transparan, bukan mengubah dokumen secara diam-diam.",
      "cite": "SJT Hakim • Akuntabilitas Dokumen",
      "_homogenVer": 2,
      "_oldAnsHash": "wn1ld0"
    },
    {
      "id": "aph2_18",
      "q": "<span style=\"display:inline-block;background:#fef3c7;color:#b45309;border:1px solid #fde68a;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">SJT Integritas & Pimpinan Hakim</span><br>Sebagai pimpinan pengadilan, Anda melihat aplikasi layanan digital baru (e-Court/e-Berpadu) belum dimanfaatkan optimal oleh pegawai senior yang terbiasa cara manual. Tindakan Anda adalah...",
      "options": [
        "Mengalihkan seluruh pegawai senior ke jabatan non-pelayanan tanpa memberikan program pelatihan teknis.",
        "Menyelenggarakan pendampingan praktis yang ramah, memasangkan mentor sebaya, dan memantau transisi berkala.",
        "Menampilkan peringkat keterlambatan adaptasi digital tiap pegawai secara terbuka di ruang pelayanan umum.",
        "Menangguhkan kewajiban pemakaian fitur layanan elektronik sampai seluruh pegawai menyatakan siap mandiri.",
        "Memberikan dispensasi tetap bagi pegawai senior untuk terus memproses administrasi perkara secara manual."
      ],
      "answer": 1,
      "jawabanBenarTeks": "Menyelenggarakan pendampingan praktis yang ramah, memasangkan mentor sebaya, dan memantau transisi berkala.",
      "explanation": "Kepemimpinan adaptif (Z & L) memadukan dukungan pembinaan yang manusiawi dengan target implementasi sistem yang jelas.",
      "cite": "SJT Pimpinan Pengadilan • Transformasi Digital",
      "_homogenVer": 2,
      "_oldAnsHash": "f6im7x"
    },
    {
      "id": "aph2_19",
      "q": "<span style=\"display:inline-block;background:#fef3c7;color:#b45309;border:1px solid #fde68a;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">SJT Integritas & Pimpinan Hakim</span><br>Di luar jam kantor, Anda diundang makan malam oleh seorang pengusaha yang kebetulan perusahaannya sedang memiliki perkara perdata aktif di pengadilan Anda, meskipun bukan majelis Anda yang memeriksa. Sikap Anda adalah...",
      "options": [
        "Menghadiri pertemuan makan malam tersebut dengan syarat biaya konsumsi dibayar secara terpisah mandiri.",
        "Menghadiri jamuan tersebut karena perkara perusahaannya diperiksa oleh majelis hakim yang berbeda.",
        "Mengajak anggota majelis pemeriksa perkara tersebut turut hadir agar pembicaraan berlangsung terbuka.",
        "Menolak undangan secara santun demi mencegah kesan konflik kepentingan dan menjaga marwah kemandirian.",
        "Mengusulkan agar pertemuan ramah tamah tersebut dialihkan ke ruang tamu kantor pada jam istirahat."
      ],
      "answer": 3,
      "jawabanBenarTeks": "Menolak undangan secara santun demi mencegah kesan konflik kepentingan dan menjaga marwah kemandirian.",
      "explanation": "KEPPH menekankan prinsip menghindari perbuatan yang dapat menimbulkan kesan atau keraguan publik atas ketidakberpihakan hakim.",
      "cite": "SJT Integritas Hakim • Pergaulan Sosial (S/X/O Rendah)",
      "_homogenVer": 2,
      "_oldAnsHash": "103uc0s"
    },
    {
      "id": "aph2_20",
      "q": "<span style=\"display:inline-block;background:#fef3c7;color:#b45309;border:1px solid #fde68a;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">SJT Integritas & Pimpinan Hakim</span><br>Dalam evaluasi kinerja akhir tahun, tim Anda gagal meraih predikat WBK/WBBM karena kurang lengkapnya dokumentasi eviden pada satu area. Sikap Anda sebagai pimpinan adalah...",
      "options": [
        "Menunda keikutsertaan pengusulan predikat Zona Integritas hingga terjadi pergantian susunan tim kerja.",
        "Mengalihkan fokus kerja semata pada rutinitas persidangan karena predikat layanan bersifat administratif.",
        "Melengkapi kekurangan dokumen pendukung secara surut agar tetap dapat diajukan peninjauan ulang segera.",
        "Membebankan tanggung jawab kegagalan sepenuhnya kepada koordinator area yang dokumennya belum lengkap.",
        "Mengakui kekurangan secara objektif, memimpin pembenahan eviden sejak awal tahun, dan menjaga motivasi."
      ],
      "answer": 4,
      "jawabanBenarTeks": "Mengakui kekurangan secara objektif, memimpin pembenahan eviden sejak awal tahun, dan menjaga motivasi.",
      "explanation": "Pimpinan berintegritas bertanggung jawab penuh, jujur terhadap data, sistematis (C), dan berorientasi perbaikan berkelanjutan (A).",
      "cite": "SJT Pimpinan Pengadilan • Akuntabilitas",
      "_homogenVer": 2,
      "_oldAnsHash": "mbd4sf"
    },
    {
      "id": "aph2_21",
      "q": "<span style=\"display:inline-block;background:#f3e8ff;color:#7e22ce;border:1px solid #d8b4fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Verbal Asesmen Pimpinan MA</span><br>Pilihlah kata yang memiliki <b>ejaan BAKU</b> yang benar sesuai KBBI/EYD:",
      "options": [
        "Penasehat",
        "Nafas",
        "Nasehat",
        "Napas",
        "Nopember"
      ],
      "answer": 3,
      "jawabanBenarTeks": "Napas",
      "explanation": "Bentuk baku dalam KBBI adalah \"napas\" (bukan nafas), sedangkan bentuk baku lainnya adalah November, penasihat, dan nasihat.",
      "cite": "Asesmen Pimpinan MA 2018 • Ejaan Kata",
      "_homogenVer": 2,
      "_oldAnsHash": "3t3dso"
    },
    {
      "id": "aph2_22",
      "q": "<span style=\"display:inline-block;background:#f3e8ff;color:#7e22ce;border:1px solid #d8b4fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Verbal Asesmen Pimpinan MA</span><br>Pilihlah istilah tata bahasa yang memiliki <b>ejaan TIDAK BAKU</b> menurut KBBI:",
      "options": [
        "Subjek",
        "Obyek",
        "Predikat",
        "Objek",
        "Waktu"
      ],
      "answer": 1,
      "jawabanBenarTeks": "Obyek",
      "explanation": "Bentuk baku dalam bahasa Indonesia adalah \"objek\" dan \"subjek\" (menggunakan huruf j, bukan y). Jadi \"Obyek\" tidak baku.",
      "cite": "Asesmen Pimpinan MA 2018 • Ejaan Kata",
      "_homogenVer": 2,
      "_oldAnsHash": "3tts8v"
    },
    {
      "id": "aph2_23",
      "q": "<span style=\"display:inline-block;background:#f3e8ff;color:#7e22ce;border:1px solid #d8b4fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Verbal Asesmen Pimpinan MA</span><br>Manakah kata serapan umum berikut yang penulisannya <b>TIDAK BAKU</b> menurut KBBI:",
      "options": [
        "Begadang",
        "Bayonet",
        "Folder",
        "Pionir",
        "Apotik"
      ],
      "answer": 4,
      "jawabanBenarTeks": "Apotik",
      "explanation": "Menurut KBBI, bentuk bakunya adalah \"apotek\" (bukan apotik).",
      "cite": "Asesmen Pimpinan MA 2018 • Ejaan Kata",
      "_homogenVer": 2,
      "_oldAnsHash": "1aio1hp"
    },
    {
      "id": "aph2_24",
      "q": "<span style=\"display:inline-block;background:#f3e8ff;color:#7e22ce;border:1px solid #d8b4fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Verbal Asesmen Pimpinan MA</span><br>Pilihlah kata yang memiliki <b>ejaan BAKU</b> yang benar:",
      "options": [
        "Antri",
        "Analisa",
        "Asas",
        "Azaz",
        "Aktip"
      ],
      "answer": 2,
      "jawabanBenarTeks": "Asas",
      "explanation": "Bentuk bakunya adalah \"asas\" (bukan azaz), sedangkan yang lain seharusnya aktif, antre, dan analisis.",
      "cite": "Asesmen Pimpinan MA 2018 • Ejaan Kata",
      "_homogenVer": 2,
      "_oldAnsHash": "yjp6x9"
    },
    {
      "id": "aph2_25",
      "q": "<span style=\"display:inline-block;background:#f3e8ff;color:#7e22ce;border:1px solid #d8b4fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Verbal Asesmen Pimpinan MA</span><br>Identifikasilah satu kata yang penulisannya <b>TIDAK BAKU</b> (salah eja) di bawah ini:",
      "options": [
        "Metode",
        "Miliar",
        "Mulia",
        "Milyar",
        "Mungkir"
      ],
      "answer": 3,
      "jawabanBenarTeks": "Milyar",
      "explanation": "Bentuk baku yang benar menurut KBBI adalah \"miliar\" (bukan milyar).",
      "cite": "Asesmen Pimpinan MA 2018 • Ejaan Kata",
      "_homogenVer": 2,
      "_oldAnsHash": "1i59lmb"
    },
    {
      "id": "aph2_26",
      "q": "<span style=\"display:inline-block;background:#f3e8ff;color:#7e22ce;border:1px solid #d8b4fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Verbal Asesmen Pimpinan MA</span><br>Pilihlah jenis dokumen yang <b>TIDAK TERMASUK KELOMPOK</b> identitas diri berikut:",
      "options": [
        "Kartu Pelajar",
        "Surat Mengemudi",
        "Kartu Debit",
        "Kartu Penduduk",
        "Kartu Mahasiswa"
      ],
      "answer": 2,
      "jawabanBenarTeks": "Kartu Debit",
      "explanation": "Kartu Mahasiswa, Kartu Pelajar, Kartu Penduduk (KTP), dan Surat Mengemudi (SIM) adalah dokumen identitas/lisensi diri, sedangkan Kartu Debit adalah instrumen transaksi perbankan.",
      "cite": "Asesmen Pimpinan MA 2018 • Perbendaharaan Kata",
      "_homogenVer": 2,
      "_oldAnsHash": "376bgn"
    },
    {
      "id": "aph2_27",
      "q": "<span style=\"display:inline-block;background:#f3e8ff;color:#7e22ce;border:1px solid #d8b4fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Verbal Asesmen Pimpinan MA</span><br>Manakah cabang disiplin ilmu yang <b>TIDAK SEKELOMPOK</b> dalam rumpun keilmuan berikut:",
      "options": [
        "Astronomi",
        "Fisika",
        "Kimia",
        "Sosiologi",
        "Biologi"
      ],
      "answer": 3,
      "jawabanBenarTeks": "Sosiologi",
      "explanation": "Biologi, Fisika, Kimia, dan Astronomi termasuk rumpun ilmu alam/eksakta (IPA), sedangkan Sosiologi termasuk rumpun ilmu sosial (IPS).",
      "cite": "Asesmen Pimpinan MA 2018 • Perbendaharaan Kata",
      "_homogenVer": 2,
      "_oldAnsHash": "1f66nlp"
    },
    {
      "id": "aph2_28",
      "q": "<span style=\"display:inline-block;background:#f3e8ff;color:#7e22ce;border:1px solid #d8b4fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Verbal Asesmen Pimpinan MA</span><br>Pilihlah bentuk pertunjukan yang <b>TIDAK TERMASUK KELOMPOK</b> seni lakon berikut:",
      "options": [
        "Ketoprak",
        "Konser",
        "Opera",
        "Teater",
        "Drama"
      ],
      "answer": 1,
      "jawabanBenarTeks": "Konser",
      "explanation": "Sandiwara, Teater, Opera, dan Drama adalah seni pertunjukan peran/lakon, sedangkan Konser adalah pertunjukan musik.",
      "cite": "Asesmen Pimpinan MA 2018 • Perbendaharaan Kata",
      "_homogenVer": 2,
      "_oldAnsHash": "1gyxwdz"
    },
    {
      "id": "aph2_29",
      "q": "<span style=\"display:inline-block;background:#f3e8ff;color:#7e22ce;border:1px solid #d8b4fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Verbal Asesmen Pimpinan MA</span><br>Manakah instrumen musik yang <b>TIDAK SEJENIS</b> cara memainkannya dalam daftar berikut:",
      "options": [
        "Klarinet",
        "Seruling",
        "Terompet",
        "Saxofon",
        "Biola"
      ],
      "answer": 4,
      "jawabanBenarTeks": "Biola",
      "explanation": "Terompet, Saxofon, Klarinet, dan Seruling adalah alat musik tiup, sedangkan Biola adalah alat musik gesek.",
      "cite": "Asesmen Pimpinan MA 2018 • Perbendaharaan Kata",
      "_homogenVer": 2,
      "_oldAnsHash": "3ksib0"
    },
    {
      "id": "aph2_30",
      "q": "<span style=\"display:inline-block;background:#f3e8ff;color:#7e22ce;border:1px solid #d8b4fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Verbal Asesmen Pimpinan MA</span><br>Pilihlah satu kata yang <b>BUKAN MERUPAKAN BAGIAN</b> anatomi tumbuhan berikut:",
      "options": [
        "Batang",
        "Bunga",
        "Pupuk",
        "Daun",
        "Ranting"
      ],
      "answer": 2,
      "jawabanBenarTeks": "Pupuk",
      "explanation": "Bunga, Batang, Ranting, dan Daun merupakan bagian dari tumbuhan, sedangkan Pupuk adalah nutrisi dari luar.",
      "cite": "Asesmen Pimpinan MA 2018 • Perbendaharaan Kata",
      "_homogenVer": 2,
      "_oldAnsHash": "3uxn0a"
    },
    {
      "id": "aph2_31",
      "q": "<span style=\"display:inline-block;background:#f3e8ff;color:#7e22ce;border:1px solid #d8b4fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Verbal Asesmen Pimpinan MA</span><br><b>INSINUASI</b> = ... (Sinonim)",
      "options": [
        "Halusinasi",
        "Sindiran",
        "Intuisi",
        "Ironis",
        "Sinis"
      ],
      "answer": 1,
      "jawabanBenarTeks": "Sindiran",
      "explanation": "Insinuasi menurut KBBI berarti tuduhan tersembunyi; tidak terang-terangan; sindiran.",
      "cite": "Asesmen Pimpinan MA 2018 • Sinonim",
      "_homogenVer": 2,
      "_oldAnsHash": "1cpr49p"
    },
    {
      "id": "aph2_32",
      "q": "<span style=\"display:inline-block;background:#f3e8ff;color:#7e22ce;border:1px solid #d8b4fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Verbal Asesmen Pimpinan MA</span><br><b>REKOGNISI</b> = ... (Sinonim)",
      "options": [
        "Penundaan",
        "Penolakan",
        "Pengakuan",
        "Penuntutan",
        "Perubahan"
      ],
      "answer": 2,
      "jawabanBenarTeks": "Pengakuan",
      "explanation": "Rekognisi berarti hal atau keadaan diakui; pengakuan (penghargaan).",
      "cite": "Asesmen Pimpinan MA 2018 • Sinonim",
      "_homogenVer": 2,
      "_oldAnsHash": "16osfwf"
    },
    {
      "id": "aph2_33",
      "q": "<span style=\"display:inline-block;background:#f3e8ff;color:#7e22ce;border:1px solid #d8b4fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Verbal Asesmen Pimpinan MA</span><br><b>TENTATIF</b> &gt;&lt; ... (Antonim / Lawan Kata)",
      "options": [
        "Pasti",
        "Relatif",
        "Jelas",
        "Tepat",
        "Langsung"
      ],
      "answer": 0,
      "jawabanBenarTeks": "Pasti",
      "explanation": "Tentatif berarti belum pasti / masih dapat berubah. Lawan katanya adalah Pasti.",
      "cite": "Asesmen Pimpinan MA 2018 • Antonim",
      "_homogenVer": 2,
      "_oldAnsHash": "3uiax2"
    },
    {
      "id": "aph2_34",
      "q": "<span style=\"display:inline-block;background:#f3e8ff;color:#7e22ce;border:1px solid #d8b4fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Verbal Asesmen Pimpinan MA</span><br><b>BERPIHAK</b> &gt;&lt; ... (Antonim / Lawan Kata)",
      "options": [
        "Sepihak",
        "Netral",
        "Condong",
        "Terikat",
        "Memihak"
      ],
      "answer": 1,
      "jawabanBenarTeks": "Netral",
      "explanation": "Lawan kata dari berpihak (memihak) adalah netral (tidak memihak/imparsial).",
      "cite": "Asesmen Pimpinan MA 2018 • Antonim",
      "_homogenVer": 2,
      "_oldAnsHash": "1ipwqdn"
    },
    {
      "id": "aph2_35",
      "q": "<span style=\"display:inline-block;background:#f3e8ff;color:#7e22ce;border:1px solid #d8b4fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Verbal Asesmen Pimpinan MA</span><br><b>KERETA : REL : MASINIS</b> = ... (Analogi)",
      "options": [
        "Kapal : Perahu : Nahkoda",
        "Pelangi : Hujan : Air",
        "Bus : Jalan : Kondektur",
        "Delman : Kusir : Kuda",
        "Pesawat : Udara : Pilot"
      ],
      "answer": 4,
      "jawabanBenarTeks": "Pesawat : Udara : Pilot",
      "explanation": "Kereta berjalan di atas rel dan dikemudikan oleh masinis = Pesawat terbang di udara dan dikemudikan oleh pilot.",
      "cite": "Asesmen Pimpinan MA 2018 • Analogi",
      "_homogenVer": 2,
      "_oldAnsHash": "1qs5137"
    },
    {
      "id": "aph2_36",
      "q": "<span style=\"display:inline-block;background:#fee2e2;color:#b91c1c;border:1px solid #fecaca;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Numerik & Deret Pimpinan MA</span><br>Lanjutkan deret angka berikut:<br><b>2 &nbsp; 4 &nbsp; 8 &nbsp; 14 &nbsp; 14 &nbsp; 24 &nbsp; 20 &nbsp; ...</b>",
      "options": [
        "34",
        "44",
        "54",
        "64",
        "42"
      ],
      "answer": 0,
      "jawabanBenarTeks": "34",
      "explanation": "Dua deret selang-seling: (2, 8, 14, 20 -> +6) dan (4, 14, 24, ... -> +10). Maka suku berikutnya = 24 + 10 = 34.",
      "cite": "Asesmen Pimpinan MA 2018 • Deret Angka",
      "_homogenVer": 2,
      "_oldAnsHash": "3hmvg"
    },
    {
      "id": "aph2_37",
      "q": "<span style=\"display:inline-block;background:#fee2e2;color:#b91c1c;border:1px solid #fecaca;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Numerik & Deret Pimpinan MA</span><br>Lanjutkan deret angka berikut:<br><b>7 &nbsp; 13 &nbsp; 24 &nbsp; 45 &nbsp; 86 &nbsp; ...</b>",
      "options": [
        "165",
        "167",
        "98",
        "134",
        "150"
      ],
      "answer": 1,
      "jawabanBenarTeks": "167",
      "explanation": "Pola: 7×2−1 = 13; 13×2−2 = 24; 24×2−3 = 45; 45×2−4 = 86; 86×2−5 = 167.",
      "cite": "Asesmen Pimpinan MA 2018 • Deret Angka",
      "_homogenVer": 2,
      "_oldAnsHash": "375x8j"
    },
    {
      "id": "aph2_38",
      "q": "<span style=\"display:inline-block;background:#fee2e2;color:#b91c1c;border:1px solid #fecaca;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Numerik & Deret Pimpinan MA</span><br>Lanjutkan deret angka berikut:<br><b>52 &nbsp; 53 &nbsp; 56 &nbsp; 61 &nbsp; 60 &nbsp; 77 &nbsp; ...</b>",
      "options": [
        "64",
        "85",
        "91",
        "74",
        "88"
      ],
      "answer": 0,
      "jawabanBenarTeks": "64",
      "explanation": "Dua deret selang-seling: suku ganjil (52, 56, 60, ... -> +4) sehingga berikutnya 60 + 4 = 64. (Suku genap: 53, 61, 77 -> +8, +16).",
      "cite": "Asesmen Pimpinan MA 2018 • Deret Angka",
      "_homogenVer": 2,
      "_oldAnsHash": "3hmy7"
    },
    {
      "id": "aph2_39",
      "q": "<span style=\"display:inline-block;background:#fee2e2;color:#b91c1c;border:1px solid #fecaca;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Numerik & Deret Pimpinan MA</span><br>Lanjutkan deret angka berikut:<br><b>250 &nbsp; 50 &nbsp; 100 &nbsp; 20 &nbsp; 40 &nbsp; 8 &nbsp; ...</b>",
      "options": [
        "3",
        "8",
        "25",
        "16",
        "7"
      ],
      "answer": 3,
      "jawabanBenarTeks": "16",
      "explanation": "Pola bergantian: ÷5, ×2, ÷5, ×2, ÷5, ×2. Maka 8 × 2 = 16.",
      "cite": "Asesmen Pimpinan MA 2018 • Deret Angka",
      "_homogenVer": 2,
      "_oldAnsHash": "3hmto"
    },
    {
      "id": "aph2_40",
      "q": "<span style=\"display:inline-block;background:#fee2e2;color:#b91c1c;border:1px solid #fecaca;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Numerik & Deret Pimpinan MA</span><br>Lanjutkan deret huruf berikut:<br><b>C &nbsp; I &nbsp; O &nbsp; ...</b>",
      "options": [
        "U",
        "P",
        "L",
        "K",
        "F"
      ],
      "answer": 0,
      "jawabanBenarTeks": "U",
      "explanation": "Posisi huruf: C(3), I(9), O(15). Selisih selalu +6. Maka 15 + 6 = 21 -> U.",
      "cite": "Asesmen Pimpinan MA 2018 • Deret Huruf",
      "_homogenVer": 2,
      "_oldAnsHash": "3t2y"
    },
    {
      "id": "aph2_41",
      "q": "<span style=\"display:inline-block;background:#fee2e2;color:#b91c1c;border:1px solid #fecaca;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Numerik & Deret Pimpinan MA</span><br>Lanjutkan deret huruf berikut:<br><b>B &nbsp; D &nbsp; F &nbsp; C &nbsp; E &nbsp; ...</b>",
      "options": [
        "K",
        "R",
        "D",
        "J",
        "G"
      ],
      "answer": 4,
      "jawabanBenarTeks": "G",
      "explanation": "Dua kelompok selang-seling atau pola B(+2)D(+2)F lalu C(+2)E(+2)G. Jawaban: G.",
      "cite": "Asesmen Pimpinan MA 2018 • Deret Huruf",
      "_homogenVer": 2,
      "_oldAnsHash": "3t2k"
    },
    {
      "id": "aph2_42",
      "q": "<span style=\"display:inline-block;background:#fee2e2;color:#b91c1c;border:1px solid #fecaca;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Numerik & Deret Pimpinan MA</span><br>Lanjutkan deret huruf berikut:<br><b>M &nbsp; N &nbsp; O &nbsp; Q &nbsp; R &nbsp; ... &nbsp; ... &nbsp; V &nbsp; W</b>",
      "options": [
        "K dan Y",
        "J dan K",
        "K dan I",
        "S dan U",
        "S dan Y"
      ],
      "answer": 3,
      "jawabanBenarTeks": "S dan U",
      "explanation": "Urutan alfabet dengan melewati 1 huruf tiap kelompok 3 huruf: (M N O) lewati P -> (Q R S) lewati T -> (U V W). Jadi isinya S dan U.",
      "cite": "Asesmen Pimpinan MA 2018 • Deret Huruf",
      "_homogenVer": 2,
      "_oldAnsHash": "kr8psw"
    },
    {
      "id": "aph2_43",
      "q": "<span style=\"display:inline-block;background:#fee2e2;color:#b91c1c;border:1px solid #fecaca;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Numerik & Deret Pimpinan MA</span><br>Sebidang sawah seharga Rp100.000.000,00. Setiap tahun harga tanah meningkat 2,5% dari harga awal. Jika sawah terjual setelah 8 tahun kemudian dan dibagikan kepada 5 orang anak sebagai warisan sama rata, maka jumlah uang yang diterima setiap anak adalah...",
      "options": [
        "Rp20.000.000,00",
        "Rp27.500.000,00",
        "Rp24.000.000,00",
        "Rp29.500.000,00",
        "Rp25.000.000,00"
      ],
      "answer": 2,
      "jawabanBenarTeks": "Rp24.000.000,00",
      "explanation": "Kenaikan per tahun = 2,5% × 100 jt = 2,5 jt. Selama 8 tahun = 8 × 2,5 jt = 20 jt. Harga jual = 120 jt. Dibagi 5 anak = Rp24.000.000,00.",
      "cite": "Asesmen Pimpinan MA 2018 • Matematika Cerita",
      "_homogenVer": 2,
      "_oldAnsHash": "t3gvit"
    },
    {
      "id": "aph2_44",
      "q": "<span style=\"display:inline-block;background:#fee2e2;color:#b91c1c;border:1px solid #fecaca;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Numerik & Deret Pimpinan MA</span><br>Dalam suatu rapat pimpinan terdiri dari 45 anggota yang saling berjabat tangan satu sama lain tepat satu kali. Jumlah jabat tangan dalam rapat tersebut adalah...",
      "options": [
        "962",
        "768",
        "1.008",
        "990",
        "874"
      ],
      "answer": 3,
      "jawabanBenarTeks": "990",
      "explanation": "Kombinasi C(45, 2) = (45 × 44) / 2 = 45 × 22 = 990 jabat tangan.",
      "cite": "Asesmen Pimpinan MA 2018 • Kombinatorika",
      "_homogenVer": 2,
      "_oldAnsHash": "376413"
    },
    {
      "id": "aph2_45",
      "q": "<span style=\"display:inline-block;background:#fee2e2;color:#b91c1c;border:1px solid #fecaca;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Numerik & Deret Pimpinan MA</span><br>Dua buah kubus memiliki perbandingan volume 8 : 27, maka perbandingan luas permukaannya adalah...",
      "options": [
        "4 : 9",
        "3 : 5",
        "3 : 7",
        "1 : 3",
        "5 : 9"
      ],
      "answer": 0,
      "jawabanBenarTeks": "4 : 9",
      "explanation": "Perbandingan rusuk = ∛8 : ∛27 = 2 : 3. Perbandingan luas permukaan = 2² : 3² = 4 : 9.",
      "cite": "Asesmen Pimpinan MA 2018 • Perbandingan Geometri",
      "_homogenVer": 2,
      "_oldAnsHash": "39b4p8"
    },
    {
      "id": "aph2_46",
      "q": "<span style=\"display:inline-block;background:#fee2e2;color:#b91c1c;border:1px solid #fecaca;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Numerik & Deret Pimpinan MA</span><br>Sebuah reuni terdiri dari 50 undangan laki-laki dan 70 undangan perempuan. Jika ada 86% undangan laki-laki yang hadir, dan 90% undangan perempuan yang datang, maka persentase total tamu undangan yang hadir adalah...",
      "options": [
        "90,65%",
        "86,67%",
        "76,20%",
        "88,33%",
        "83,5%"
      ],
      "answer": 3,
      "jawabanBenarTeks": "88,33%",
      "explanation": "Laki-laki hadir = 86% × 50 = 43. Perempuan hadir = 90% × 70 = 63. Total hadir = 106 dari 120 orang = (106/120) × 100% = 88,33%.",
      "cite": "Asesmen Pimpinan MA 2018 • Persentase Campuran",
      "_homogenVer": 2,
      "_oldAnsHash": "13jy6j0"
    },
    {
      "id": "aph2_47",
      "q": "<span style=\"display:inline-block;background:#fee2e2;color:#b91c1c;border:1px solid #fecaca;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Numerik & Deret Pimpinan MA</span><br>Pak Yusuf menjual barang miliknya dengan harga Rp1.200.000,00 dan memperoleh laba 25% dari harga beli. Harga beli barang Pak Yusuf adalah...",
      "options": [
        "Rp960.000,00",
        "Rp890.000,00",
        "Rp1.010.000,00",
        "Rp950.000,00",
        "Rp925.000,00"
      ],
      "answer": 0,
      "jawabanBenarTeks": "Rp960.000,00",
      "explanation": "Harga jual = 125% × Harga beli -> Harga beli = 1.200.000 / 1,25 = Rp960.000,00.",
      "cite": "Asesmen Pimpinan MA 2018 • Aritmatika Sosial",
      "_homogenVer": 2,
      "_oldAnsHash": "u40pzk"
    },
    {
      "id": "aph2_48",
      "q": "<span style=\"display:inline-block;background:#fee2e2;color:#b91c1c;border:1px solid #fecaca;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Numerik & Deret Pimpinan MA</span><br>Sekarang umur Winda adalah 3 kali umur Windi. Sedangkan 5 tahun yang lalu, umur Winda adalah 4 kali umur Windi. Umur Windi sekarang adalah...",
      "options": [
        "15 tahun",
        "16 tahun",
        "17 tahun",
        "20 tahun",
        "22 tahun"
      ],
      "answer": 0,
      "jawabanBenarTeks": "15 tahun",
      "explanation": "Misal umur Windi = x, maka Winda = 3x. Lima tahun lalu: 3x − 5 = 4(x − 5) -> 3x − 5 = 4x − 20 -> x = 15 tahun.",
      "cite": "Asesmen Pimpinan MA 2018 • Perbandingan Umur",
      "_homogenVer": 2,
      "_oldAnsHash": "1wkvsjv"
    },
    {
      "id": "aph2_49",
      "q": "<span style=\"display:inline-block;background:#fee2e2;color:#b91c1c;border:1px solid #fecaca;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Numerik & Deret Pimpinan MA</span><br>Untuk membangun jalan sepanjang 90 km diperlukan aspal sebanyak 54 drum. Jumlah aspal yang diperlukan untuk membangun jalan sepanjang 75 km adalah...",
      "options": [
        "48 drum",
        "60 drum",
        "58 drum",
        "45 drum",
        "55 drum"
      ],
      "answer": 3,
      "jawabanBenarTeks": "45 drum",
      "explanation": "Perbandingan senilai: (75 / 90) × 54 = (5/6) × 54 = 45 drum.",
      "cite": "Asesmen Pimpinan MA 2018 • Perbandingan Senilai",
      "_homogenVer": 2,
      "_oldAnsHash": "a6ibfq"
    },
    {
      "id": "aph2_50",
      "q": "<span style=\"display:inline-block;background:#fee2e2;color:#b91c1c;border:1px solid #fecaca;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Numerik & Deret Pimpinan MA</span><br><b>[Tes Hafalan Cepat IST]</b> Perhatikan kelompok kata berikut: BUNGA (Soka–Larat–Flamboyan–Yasmin–Dahlia), PERKAKAS (Wajan–Jarum–Kikir–Cangkul–Palu), BURUNG (Itik–Elang–Walet–Tekukur–Nuri), KESENIAN (Quintet–Arca–Opera–Gamelan–Ukiran), BINATANG (Musang–Rusa–Beruang–Zebra–Harimau).<br><br>Kata yang mempunyai huruf permulaan <b>-Q-</b> termasuk kelompok...",
      "options": [
        "Kesenian",
        "Burung",
        "Bunga",
        "Perkakas",
        "Binatang"
      ],
      "answer": 0,
      "jawabanBenarTeks": "Kesenian",
      "explanation": "Kata berawalan huruf Q adalah \"Quintet\", yang termasuk kelompok KESENIAN.",
      "cite": "Asesmen Pimpinan MA 2018 • Tes Hafalan",
      "_homogenVer": 2,
      "_oldAnsHash": "ad2x03"
    }
  ],
  "modul_asesmen_pimpinan_3": [
    {
      "id": "aph3_01",
      "q": "<span style=\"display:inline-block;background:#ecfdf5;color:#047857;border:1px solid #a7f3d0;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Logis • 2–3 Premis</span><br>Semua permohonan dispensasi kawin di bawah umur wajib mendengarkan keterangan langsung calon mempelai dan orang tuanya.<br>Sebagian permohonan di Pengadilan Agama Z adalah permohonan dispensasi kawin.<br>Setiap perkara yang diperiksa tanpa mendengar keterangan wajibnya dapat dibatalkan.<br><br>Kesimpulan yang paling tepat adalah...",
      "options": [
        "Semua permohonan yang terdaftar di Pengadilan Agama Z merupakan perkara dispensasi kawin anak.",
        "Semua penetapan permohonan pada Pengadilan Agama Z otomatis batal demi hukum tingkat banding.",
        "Orang tua pemohon dikecualikan dari kewajiban memberikan keterangan langsung di ruang persidangan.",
        "Tidak ada perkara permohonan dispensasi kawin di Pengadilan Agama Z yang dapat dikabulkan hakim.",
        "Sebagian permohonan di Pengadilan Agama Z wajib mendengarkan keterangan calon mempelai dan orang tuanya."
      ],
      "answer": 4,
      "jawabanBenarTeks": "Sebagian permohonan di Pengadilan Agama Z wajib mendengarkan keterangan calon mempelai dan orang tuanya.",
      "explanation": "Sebagian permohonan di PA Z = dispensasi kawin, dan semua dispensasi kawin wajib mendengar keterangan calon mempelai dan orang tuanya.",
      "cite": "Asesmen Hakim • Silogisme 3 Premis",
      "_homogenVer": 2,
      "_oldAnsHash": "1nqfg9r"
    },
    {
      "id": "aph3_02",
      "q": "<span style=\"display:inline-block;background:#ecfdf5;color:#047857;border:1px solid #a7f3d0;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Logis • 2–3 Premis</span><br>Jika putusan verstek telah diberitahukan secara patut kepada Tergugat dan tidak diajukan verzet dalam 14 hari, maka putusan tersebut berkekuatan hukum tetap.<br>Pada perkara nomor 88/Pdt.G/2026, putusan verstek belum berkekuatan hukum tetap.<br>Diketahui putusan verstek tersebut telah diberitahukan secara patut kepada Tergugat.<br><br>Kesimpulan yang paling tepat adalah...",
      "options": [
        "Tergugat telah mencabut permohonan perlawanan verzet sebelum hari persidangan perdana ditetapkan hakim.",
        "Tergugat telah mengajukan perlawanan verzet atau tenggang waktu empat belas hari belum terlampaui.",
        "Pihak Penggugat mengajukan upaya hukum banding terhadap putusan verstek yang mengabulkan gugatannya.",
        "Jurusita pengganti belum menyampaikan relaas pemberitahuan isi putusan verstek secara patut kepada Tergugat.",
        "Putusan verstek perkara nomor 88/Pdt.G/2026 otomatis dinyatakan batal demi hukum oleh ketua majelis."
      ],
      "answer": 1,
      "jawabanBenarTeks": "Tergugat telah mengajukan perlawanan verzet atau tenggang waktu empat belas hari belum terlampaui.",
      "explanation": "(P ∧ Q) -> R. Karena ¬R (belum BHT) dan P benar (sudah diberitahukan patut), maka ¬Q (belum lewat 14 hari tanpa verzet, yakni ada verzet atau belum lewat 14 hari).",
      "cite": "SKD/Asesmen Terbaru • 3 Premis De Morgan",
      "_homogenVer": 2,
      "_oldAnsHash": "sgeobv"
    },
    {
      "id": "aph3_03",
      "q": "<span style=\"display:inline-block;background:#ecfdf5;color:#047857;border:1px solid #a7f3d0;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Logis • 2–3 Premis</span><br>Tidak ada hakim yang diperbolehkan menjadi kuasa hukum dalam perkara perdata.<br>Semua anggota Majelis Hakim Wilayah Timur adalah hakim aktif.<br>Bu Sari adalah anggota Majelis Hakim Wilayah Timur.<br><br>Kesimpulan yang paling tepat adalah...",
      "options": [
        "Semua kuasa hukum yang beracara dalam perkara perdata berasal dari kalangan hakim aktif.",
        "Sebagian anggota Majelis Hakim Wilayah Timur bukan merupakan pejabat fungsional hakim aktif.",
        "Bu Sari tetap diperbolehkan bertindak menjadi kuasa hukum khusus perkara perdata kerabat dekatnya.",
        "Bu Sari hanya dilarang menjadi kuasa hukum perdata di luar yurisdiksi wilayah timurnya.",
        "Bu Sari tidak diperbolehkan bertindak menjadi kuasa hukum dalam pemeriksaan perkara perdata."
      ],
      "answer": 4,
      "jawabanBenarTeks": "Bu Sari tidak diperbolehkan bertindak menjadi kuasa hukum dalam pemeriksaan perkara perdata.",
      "explanation": "Bu Sari -> anggota Majelis -> hakim aktif -> tidak boleh menjadi kuasa hukum dalam perkara perdata.",
      "cite": "Asesmen Hakim • 3 Premis",
      "_homogenVer": 2,
      "_oldAnsHash": "jg8sfv"
    },
    {
      "id": "aph3_04",
      "q": "<span style=\"display:inline-block;background:#ecfdf5;color:#047857;border:1px solid #a7f3d0;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Logis • 2–3 Premis</span><br>Semua putusan eksekusi hak asuh anak (hadhanah) harus mengutamakan kepentingan terbaik bagi anak.<br>Sebagian sengketa keluarga mencakup tuntutan hak asuh anak.<br><br>Kesimpulan yang paling tepat adalah...",
      "options": [
        "Sebagian sengketa keluarga terkait eksekusi hadhanah harus mengutamakan kepentingan terbaik bagi anak.",
        "Kepentingan hukum orang tua dalam sengketa keluarga selalu didahulukan di atas kepentingan anak.",
        "Semua perkara sengketa keluarga di pengadilan selalu memuat tuntutan eksekusi hak asuh anak.",
        "Tidak ada perkara sengketa keluarga yang memerlukan pertimbangan mengenai perlindungan hak asuh anak.",
        "Semua putusan sengketa keluarga langsung dilaksanakan eksekusi riil tanpa menimbang kondisi psikis anak."
      ],
      "answer": 0,
      "jawabanBenarTeks": "Sebagian sengketa keluarga terkait eksekusi hadhanah harus mengutamakan kepentingan terbaik bagi anak.",
      "explanation": "Sebagian sengketa keluarga memuat hak asuh anak, dan semua putusan eksekusi hadhanah wajib mengutamakan kepentingan terbaik bagi anak.",
      "cite": "Asesmen Hakim • 2 Premis",
      "_homogenVer": 2,
      "_oldAnsHash": "18qzw0c"
    },
    {
      "id": "aph3_05",
      "q": "<span style=\"display:inline-block;background:#ecfdf5;color:#047857;border:1px solid #a7f3d0;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Logis • 2–3 Premis</span><br>Jika Ketua Pengadilan berhalangan tetap, maka Wakil Ketua melaksanakan tugas Ketua Pengadilan.<br>Jika Wakil Ketua juga berhalangan tetap, maka Hakim Senior yang ditunjuk menjadi pelaksana tugas.<br>Hari ini Wakil Ketua melaksanakan tugas Ketua Pengadilan.<br><br>Kesimpulan yang paling tepat adalah...",
      "options": [
        "Ketua Pengadilan dan Wakil Ketua keduanya hadir penuh memimpin persidangan pada hari ini.",
        "Satuan kerja pengadilan mengalami kekosongan seluruh pejabat pimpinan struktural pada hari ini.",
        "Wakil Ketua tidak berhalangan tetap dan sedang menjalankan pelaksanaan tugas Ketua Pengadilan.",
        "Wakil Ketua sedang berhalangan tetap sehingga tugas pimpinan diambil alih oleh Hakim Senior.",
        "Hakim Senior mengambil alih seluruh wewenang manajerial Ketua dan Wakil Ketua secara bersamaan."
      ],
      "answer": 2,
      "jawabanBenarTeks": "Wakil Ketua tidak berhalangan tetap dan sedang menjalankan pelaksanaan tugas Ketua Pengadilan.",
      "explanation": "Karena Wakil Ketua melaksanakan tugas Ketua, maka kondisi berhalangan tetap Wakil Ketua tidak terjadi; dan sesuai premis 1, hal itu selaras dengan Ketua berhalangan tetap.",
      "cite": "Asesmen Pimpinan • 3 Premis",
      "_homogenVer": 2,
      "_oldAnsHash": "1qtgzp6"
    },
    {
      "id": "aph3_06",
      "q": "<span style=\"display:inline-block;background:#ecfdf5;color:#047857;border:1px solid #a7f3d0;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Logis • 2–3 Premis</span><br>Semua akta cerai diterbitkan setelah perkara putus dan berkekuatan hukum tetap (serta ikrar talak diucapkan bagi cerai talak).<br>Pak Rudi belum mengucapkan ikrar talak dalam perkara cerai talaknya.<br><br>Kesimpulan yang paling tepat adalah...",
      "options": [
        "Pak Rudi dibebaskan dari kewajiban mengucapkan ikrar talak di hadapan majelis persidangan.",
        "Akta cerai perkara cerai talak Pak Rudi belum dapat diterbitkan oleh kepaniteraan.",
        "Akta cerai perkara Pak Rudi telah diterbitkan panitera sebelum sidang ikrar talak digelar.",
        "Penetapan izin ikrar talak Pak Rudi langsung gugur seketika pada hari putusan dibacakan.",
        "Panitera wajib menerbitkan salinan akta cerai Pak Rudi meskipun ikrar belum diucapkan."
      ],
      "answer": 1,
      "jawabanBenarTeks": "Akta cerai perkara cerai talak Pak Rudi belum dapat diterbitkan oleh kepaniteraan.",
      "explanation": "Modus Tollens: Syarat penerbitan akta cerai pada cerai talak mencakup pengucapan ikrar talak. Karena belum diucapkan, akta cerai belum diterbitkan.",
      "cite": "Asesmen Hakim • Modus Tollens",
      "_homogenVer": 2,
      "_oldAnsHash": "s49yry"
    },
    {
      "id": "aph3_07",
      "q": "<span style=\"display:inline-block;background:#ecfdf5;color:#047857;border:1px solid #a7f3d0;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Logis • 2–3 Premis</span><br>Sebagian mediator di Pengadilan Agama adalah hakim karier.<br>Semua mediator di Pengadilan Agama wajib memiliki sertifikat mediator yang sah.<br>Pak Fajar adalah mediator di Pengadilan Agama.<br><br>Kesimpulan yang paling tepat adalah...",
      "options": [
        "Sebagian mediator resmi di Pengadilan Agama dibebaskan dari syarat kepemilikan sertifikat sah.",
        "Semua hakim karier pada Pengadilan Agama tersebut otomatis berstatus sebagai mediator bersertifikat.",
        "Pak Fajar pasti berstatus sebagai hakim karier aktif pada Pengadilan Agama tersebut.",
        "Pak Fajar wajib memiliki sertifikat mediator yang sah untuk menjalankan tugas mediasinya.",
        "Pak Fajar pasti berasal dari kalangan mediator nonhakim di luar aparatur peradilan."
      ],
      "answer": 3,
      "jawabanBenarTeks": "Pak Fajar wajib memiliki sertifikat mediator yang sah untuk menjalankan tugas mediasinya.",
      "explanation": "Premis 2 berlaku universal (\"Semua mediator wajib memiliki sertifikat\"), sedangkan Premis 1 hanya \"Sebagian\". Jadi Pak Fajar pasti wajib bersertifikat, belum tentu hakim karier.",
      "cite": "SKD/Asesmen Terbaru • 3 Premis",
      "_homogenVer": 2,
      "_oldAnsHash": "1q8m8nb"
    },
    {
      "id": "aph3_08",
      "q": "<span style=\"display:inline-block;background:#ecfdf5;color:#047857;border:1px solid #a7f3d0;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Logis • 2–3 Premis</span><br>Jika pernyataan \"Semua panitera pengganti hadir dalam rapat evaluasi\" bernilai SALAH, maka pernyataan yang pasti BENAR adalah...",
      "options": [
        "Tidak ada seorang pun panitera pengganti yang hadir mengikuti rapat evaluasi kinerja.",
        "Ada sebagian panitera pengganti yang tidak hadir dalam pelaksanaan rapat evaluasi tersebut.",
        "Pelaksanaan rapat evaluasi kinerja kepaniteraan resmi dibatalkan seluruhnya oleh pimpinan pengadilan.",
        "Hanya terdapat tepat satu orang panitera pengganti yang menghadiri rapat evaluasi tersebut.",
        "Seluruh peserta yang tercatat hadir dalam rapat evaluasi kinerja merupakan pejabat hakim."
      ],
      "answer": 1,
      "jawabanBenarTeks": "Ada sebagian panitera pengganti yang tidak hadir dalam pelaksanaan rapat evaluasi tersebut.",
      "explanation": "Negasi \"Semua A adalah B\" adalah \"Ada/Sebagian A yang bukan B\" (ada panitera pengganti yang tidak hadir).",
      "cite": "Asesmen Pimpinan • Negasi Kuantor",
      "_homogenVer": 2,
      "_oldAnsHash": "j1u9q7"
    },
    {
      "id": "aph3_09",
      "q": "<span style=\"display:inline-block;background:#ecfdf5;color:#047857;border:1px solid #a7f3d0;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Logis • 2–3 Premis</span><br>Apabila gugatan tidak memenuhi syarat formil surat kuasa khusus, maka gugatan dinyatakan tidak dapat diterima (NO) atau diperbaiki sebelum persidangan sesuai ketentuan.<br>Pada perkara 21/Pdt.G, gugatan tidak dinyatakan NO dan surat kuasa tidak diperbaiki.<br><br>Kesimpulan yang paling tepat adalah...",
      "options": [
        "Pokok gugatan pada perkara 21/Pdt.G pasti dikabulkan seluruhnya oleh majelis pemeriksa.",
        "Gugatan perkara 21/Pdt.G terbukti tidak memenuhi syarat formil keabsahan surat kuasa khusus.",
        "Kelengkapan surat kuasa khusus tidak diberlakukan dalam pemeriksaan perkara gugatan perdata.",
        "Gugatan perkara 21/Pdt.G telah memenuhi ketentuan syarat formil surat kuasa khusus.",
        "Majelis hakim pemeriksa perkara 21/Pdt.G melewatkan tahap pemeriksaan syarat formil kuasa."
      ],
      "answer": 3,
      "jawabanBenarTeks": "Gugatan perkara 21/Pdt.G telah memenuhi ketentuan syarat formil surat kuasa khusus.",
      "explanation": "P -> (Q ∨ R). Karena ¬Q ∧ ¬R, maka ¬P (gugatan memenuhi syarat formil surat kuasa khusus).",
      "cite": "SKD/Asesmen Terbaru • Modus Tollens Disjungsi",
      "_homogenVer": 2,
      "_oldAnsHash": "6oyez7"
    },
    {
      "id": "aph3_10",
      "q": "<span style=\"display:inline-block;background:#ecfdf5;color:#047857;border:1px solid #a7f3d0;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Logis • 2–3 Premis</span><br>Semua hakim yang mengikuti diklat ekonomi syariah memahami akad murabahah dan musyarakah.<br>Bu Lina adalah hakim yang tidak memahami akad musyarakah.<br><br>Kesimpulan yang paling tepat adalah...",
      "options": [
        "Ketentuan hukum akad murabahah memiliki rukun yang identik dengan akad musyarakah.",
        "Bu Lina menguasai seluruh bentuk akad pembiayaan syariah selain kontrak musyarakah.",
        "Sebagian peserta lulusan diklat ekonomi syariah tidak memahami konsep akad musyarakah.",
        "Bu Lina tercatat telah lulus mengikuti program diklat teknis ekonomi syariah tersebut.",
        "Bu Lina belum atau tidak mengikuti program diklat teknis ekonomi syariah tersebut."
      ],
      "answer": 4,
      "jawabanBenarTeks": "Bu Lina belum atau tidak mengikuti program diklat teknis ekonomi syariah tersebut.",
      "explanation": "Diklat -> (Murabahah ∧ Musyarakah). Bu Lina tidak memahami Musyarakah -> syarat konjungsi gagal -> Bu Lina belum/tidak mengikuti diklat tersebut.",
      "cite": "Asesmen Hakim • Modus Tollens",
      "_homogenVer": 2,
      "_oldAnsHash": "k0oek6"
    },
    {
      "id": "aph3_11",
      "q": "<span style=\"display:inline-block;background:#ecfdf5;color:#047857;border:1px solid #a7f3d0;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Logis • 2–3 Premis</span><br>Setiap berkas perkara kasasi yang lengkap diunggah ke sistem direktori putusan.<br>Sebagian berkas perkara tahun 2025 adalah perkara kasasi yang lengkap.<br>Tidak ada berkas yang diunggah ke direktori putusan tanpa anonimisasi identitas anak.<br><br>Kesimpulan yang paling tepat adalah...",
      "options": [
        "Semua berkas perkara yang masuk sepanjang tahun 2025 merupakan permohonan pemeriksaan kasasi.",
        "Berkas perkara kasasi yang telah lengkap dikecualikan dari pengunggahan pada direktori putusan.",
        "Kewajiban anonimisasi identitas anak hanya diberlakukan bagi perkara tingkat pertama nonkasasi.",
        "Sebagian berkas perkara tahun 2025 diunggah ke direktori putusan dengan anonimisasi identitas anak.",
        "Tidak ada satu pun berkas perkara kasasi tahun 2025 yang diunggah ke direktori putusan."
      ],
      "answer": 3,
      "jawabanBenarTeks": "Sebagian berkas perkara tahun 2025 diunggah ke direktori putusan dengan anonimisasi identitas anak.",
      "explanation": "Sebagian berkas 2025 -> kasasi lengkap -> diunggah ke direktori putusan -> tidak tanpa anonimisasi (wajib anonimisasi identitas anak).",
      "cite": "SKD/Asesmen Terbaru • 3 Premis",
      "_homogenVer": 2,
      "_oldAnsHash": "ca42x3"
    },
    {
      "id": "aph3_12",
      "q": "<span style=\"display:inline-block;background:#ecfdf5;color:#047857;border:1px solid #a7f3d0;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Logis • 2–3 Premis</span><br>Jika ruang arsip penuh, maka berkas inaktif dipindahkan ke gudang atau dialihmediakan secara digital.<br>Ruang arsip saat ini penuh, namun pengalihmediaan digital belum bisa dilakukan.<br><br>Kesimpulan yang paling tepat adalah...",
      "options": [
        "Pengalihmediaan arsip digital telah tuntas dikerjakan bagi seluruh berkas perkara inaktif.",
        "Seluruh berkas perkara inaktif tetap dibiarkan menumpuk di dalam ruang arsip utama.",
        "Berkas perkara inaktif dipindahkan penyimpanannya ke fasilitas ruang gudang arsip.",
        "Kapasitas ruang arsip utama pengadilan saat ini terbukti masih belum terisi penuh.",
        "Seluruh berkas perkara inaktif langsung dimusnahkan tanpa melalui prosedur jadwal retensi."
      ],
      "answer": 2,
      "jawabanBenarTeks": "Berkas perkara inaktif dipindahkan penyimpanannya ke fasilitas ruang gudang arsip.",
      "explanation": "P -> (Q ∨ R). Diketahui P dan ¬R, maka dengan silogisme disjungtif wajib Q (dipindahkan ke gudang).",
      "cite": "Asesmen Pimpinan • Disjungtif",
      "_homogenVer": 2,
      "_oldAnsHash": "lmrbn6"
    },
    {
      "id": "aph3_13",
      "q": "<span style=\"display:inline-block;background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Analitis • Peradilan</span><br>Lima desa (K, L, M, N, O) menjadi lokasi Sidang Keliling dari Senin sampai Jumat (1 hari 1 desa):<br>• Desa M dikunjungi sebelum Desa O, tetapi sesudah Desa K.<br>• Desa N dikunjungi tepat setelah Desa O.<br>• Desa L dikunjungi pada hari Senin.<br><br>Desa manakah yang dikunjungi pada hari Kamis?",
      "options": [
        "K",
        "L",
        "M",
        "N",
        "O"
      ],
      "answer": 4,
      "jawabanBenarTeks": "O",
      "explanation": "Senin = L. Urutan lainnya: K < M < O, dan N tepat setelah O -> K (Selasa), M (Rabu), O (Kamis), N (Jumat). Hari Kamis = Desa O.",
      "cite": "Asesmen Pimpinan • Jadwal Sidang Keliling",
      "_homogenVer": 2,
      "_oldAnsHash": "3t2s"
    },
    {
      "id": "aph3_14",
      "q": "<span style=\"display:inline-block;background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Analitis • Peradilan</span><br>Empat hakim (H1, H2, H3, H4) memutus perkara dengan tingkat penyelesaian berbeda:<br>• Persentase penyelesaian H2 lebih tinggi dari H1, tetapi lebih rendah dari H4.<br>• Persentase H3 berada tepat di antara H1 dan H2.<br><br>Siapakah yang memiliki persentase penyelesaian tertinggi kedua?",
      "options": [
        "Capaian milik Hakim H1",
        "Capaian milik Hakim H2",
        "Capaian milik Hakim H3",
        "Capaian milik Hakim H4",
        "Belum dapat ditentukan"
      ],
      "answer": 1,
      "jawabanBenarTeks": "Capaian milik Hakim H2",
      "explanation": "Urutan dari tertinggi: H4 > H2 > H3 > H1. Tertinggi kedua adalah H2.",
      "cite": "Asesmen Pimpinan • Peringkat Kinerja",
      "_homogenVer": 2,
      "_oldAnsHash": "3hnen"
    },
    {
      "id": "aph3_15",
      "q": "<span style=\"display:inline-block;background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Analitis • Peradilan</span><br>Dalam antrean PTSP terdapat 5 pemohon (A, B, C, D, E):<br>• A berada tepat di depan C.<br>• E berada di urutan paling belakang.<br>• B berada di antara D dan A.<br>• D berada di urutan paling depan.<br><br>Siapakah yang berada di urutan ke-3?",
      "options": [
        "A",
        "B",
        "C",
        "D",
        "E"
      ],
      "answer": 0,
      "jawabanBenarTeks": "A",
      "explanation": "Urutan 1 = D, urutan 5 = E. B di antara D(1) dan A -> B(2), A(3). C tepat di belakang A -> C(4). Urutan ke-3 = A.",
      "cite": "Asesmen Pimpinan • Antrean PTSP",
      "_homogenVer": 2,
      "_oldAnsHash": "3t2e"
    },
    {
      "id": "aph3_16",
      "q": "<span style=\"display:inline-block;background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Analitis • Peradilan</span><br>Empat ruangan mediasi (M1, M2, M3, M4) digunakan untuk 4 perkara: Cerai Gugat, Waris, Ekonomi Syariah, dan Izin Poligami:<br>• Perkara Waris tidak menggunakan M1 atau M2.<br>• Perkara Ekonomi Syariah menggunakan M2.<br>• Perkara Cerai Gugat menggunakan M1 atau M4.<br>• Perkara Izin Poligami tidak menggunakan M4.<br><br>Jika Perkara Waris menggunakan M4, ruangan apakah yang digunakan Perkara Cerai Gugat?",
      "options": [
        "Menggunakan Ruang M1",
        "Menggunakan Ruang M2",
        "Menggunakan Ruang M3",
        "Menggunakan Ruang M4",
        "Ruang M1 atau M3"
      ],
      "answer": 0,
      "jawabanBenarTeks": "Menggunakan Ruang M1",
      "explanation": "Waris = M4, Eksyar = M2. Cerai Gugat (M1 atau M4) -> karena M4 dipakai Waris, maka Cerai Gugat = M1! (Tersisa M3 untuk Izin Poligami).",
      "cite": "Asesmen Hakim • Alokasi Ruang Mediasi",
      "_homogenVer": 2,
      "_oldAnsHash": "3hnj7"
    },
    {
      "id": "aph3_17",
      "q": "<span style=\"display:inline-block;background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Analitis • Peradilan</span><br>Tiga tim pengawasan daerah (Tim P, Tim Q, Tim R) berangkat ke 3 satker (Satker 1, Satker 2, Satker 3):<br>• Tim P tidak ke Satker 1.<br>• Jika Tim Q ke Satker 2, maka Tim R ke Satker 1.<br>• Tim Q benar-benar berangkat ke Satker 2.<br><br>Ke satker manakah Tim P berangkat?",
      "options": [
        "Belum dapat dipastikan",
        "Menuju Satker 1 atau 3",
        "Menuju lokasi Satker 1",
        "Menuju lokasi Satker 3",
        "Menuju lokasi Satker 2"
      ],
      "answer": 3,
      "jawabanBenarTeks": "Menuju lokasi Satker 3",
      "explanation": "Tim Q = Satker 2 -> Tim R = Satker 1 -> Tim P = Satker 3.",
      "cite": "Asesmen Pimpinan • Penugasan Pengawasan",
      "_homogenVer": 2,
      "_oldAnsHash": "nxdqwy"
    },
    {
      "id": "aph3_18",
      "q": "<span style=\"display:inline-block;background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Analitis • Peradilan</span><br>Lima berkas perkara (V, W, X, Y, Z) masuk meja Ketua Majelis:<br>• Berkas W masuk lebih dulu daripada V dan Z.<br>• Berkas X masuk paling akhir.<br>• Berkas Y masuk lebih dulu daripada W.<br>• Berkas Z masuk lebih dulu daripada V.<br><br>Urutan masuk berkas dari yang paling awal ke paling akhir adalah...",
      "options": [
        "W, Y, Z, V, X",
        "Y, W, Z, V, X",
        "Z, Y, W, V, X",
        "Y, Z, W, V, X",
        "Y, W, V, Z, X"
      ],
      "answer": 1,
      "jawabanBenarTeks": "Y, W, Z, V, X",
      "explanation": "Y < W < Z < V < X. Jawaban: Y, W, Z, V, X.",
      "cite": "Asesmen Hakim • Urutan Berkas",
      "_homogenVer": 2,
      "_oldAnsHash": "zpma7h"
    },
    {
      "id": "aph3_19",
      "q": "<span style=\"display:inline-block;background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Analitis • Peradilan</span><br>Panitia memilih 3 dari 5 pegawai (A, B, C, D, E) untuk tim Zona Integritas:<br>• A dan B tidak boleh dipilih bersamaan.<br>• Jika C dipilih, maka D harus dipilih.<br>• E dipilih hanya jika B tidak dipilih.<br><br>Manakah kombinasi tim yang MEMENUHI semua syarat?",
      "options": [
        "B, C, E",
        "B, D, E",
        "A, B, D",
        "A, C, D",
        "A, C, E"
      ],
      "answer": 3,
      "jawabanBenarTeks": "A, C, D",
      "explanation": "Uji setiap opsi terhadap ketiga syarat: (1) A dan B tidak boleh bersama -> menggugurkan 'A, B, D'; (2) Jika C dipilih maka D wajib dipilih -> menggugurkan 'A, C, E' dan 'B, C, E'; (3) E hanya dipilih jika B tidak dipilih -> menggugurkan 'B, D, E'. Satu-satunya kombinasi sah adalah 'A, C, D'.",
      "cite": "Asesmen Pimpinan • Seleksi Tim ZI",
      "_homogenVer": 2,
      "_oldAnsHash": "1wwi3ol"
    },
    {
      "id": "aph3_20",
      "q": "<span style=\"display:inline-block;background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Analitis • Peradilan</span><br>Enam hakim duduk di dua baris kursi rapat (Baris Depan: kursi 1, 2, 3; Baris Belakang: kursi 4, 5, 6 tepat di belakang 1, 2, 3):<br>• Hakim P duduk di kursi 1.<br>• Hakim Q duduk tepat di belakang Hakim P.<br>• Hakim R duduk di kursi 3.<br>• Hakim S duduk di antara P dan R.<br>• Hakim T duduk tepat di belakang Hakim R.<br><br>Di kursi nomor berapakah Hakim U duduk?",
      "options": [
        "Kursi 2",
        "Kursi 3",
        "Kursi 4",
        "Kursi 5",
        "Kursi 6"
      ],
      "answer": 3,
      "jawabanBenarTeks": "Kursi 5",
      "explanation": "Depan: P(1), S(2), R(3). Belakang: Q(4), U(5), T(6). Jadi Hakim U di kursi 5.",
      "cite": "Asesmen Pimpinan • Tata Duduk Rapat",
      "_homogenVer": 2,
      "_oldAnsHash": "1b8zxc8"
    },
    {
      "id": "aph3_21",
      "q": "<span style=\"display:inline-block;background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Analitis • Peradilan</span><br>Penyerapan anggaran DIPA 4 satker (A, B, C, D) pada triwulan III:<br>• Penyerapan B lebih besar dari D, tetapi lebih kecil dari A.<br>• Penyerapan C tidak lebih kecil dari A.<br><br>Satker manakah yang penyerapannya paling rendah?",
      "options": [
        "Penyerapan pada Satker D",
        "Penyerapan pada Satker C",
        "Satker A maupun Satker C",
        "Penyerapan pada Satker B",
        "Penyerapan pada Satker A"
      ],
      "answer": 0,
      "jawabanBenarTeks": "Penyerapan pada Satker D",
      "explanation": "C >= A > B > D. Paling rendah adalah D.",
      "cite": "Asesmen Pimpinan • Evaluasi DIPA",
      "_homogenVer": 2,
      "_oldAnsHash": "3t2h"
    },
    {
      "id": "aph3_22",
      "q": "<span style=\"display:inline-block;background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Analitis • Peradilan</span><br>Empat berkas perkara (E1, E2, E3, E4) harus diselesaikan dalam 4 hari (Senin–Kamis):<br>• E3 diselesaikan lebih awal daripada E1.<br>• E4 diselesaikan pada hari Selasa.<br>• E2 diselesaikan tepat setelah E4.<br><br>Pada hari apakah E3 dan E1 diselesaikan?",
      "options": [
        "E3 Selasa, E1 Rabu",
        "E3 Senin, E1 Rabu",
        "E3 Senin, E1 Kamis",
        "E3 Kamis, E1 Senin",
        "E3 Rabu, E1 Kamis"
      ],
      "answer": 2,
      "jawabanBenarTeks": "E3 Senin, E1 Kamis",
      "explanation": "Selasa = E4, Rabu = E2. Tersisa Senin dan Kamis untuk E3 < E1 -> E3 = Senin, E1 = Kamis.",
      "cite": "Asesmen Hakim • Penjadwalan",
      "_homogenVer": 2,
      "_oldAnsHash": "7fzlo1"
    },
    {
      "id": "aph3_23",
      "q": "<span style=\"display:inline-block;background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Analitis • Peradilan</span><br>Tiga orang saksi (S1, S2, S3) masing-masing berasal dari kota berbeda (Bandung, Bogor, Bekasi) dan berprofesi berbeda (Guru, Pedagang, Petani):<br>• S1 bukan dari Bandung dan bukan Petani.<br>• Saksi dari Bogor berprofesi sebagai Guru.<br>• S2 berasal dari Bekasi.<br>• S3 adalah seorang Petani.<br><br>Dari kota manakah S1 berasal dan apa profesinya?",
      "options": [
        "Kota Bogor, Guru",
        "Kota Bogor, Petani",
        "Kota Bandung, Guru",
        "Kota Bandung, Pedagang",
        "Kota Bekasi, Pedagang"
      ],
      "answer": 0,
      "jawabanBenarTeks": "Kota Bogor, Guru",
      "explanation": "S2 = Bekasi. S3 = Petani (berarti bukan dari Bogor [Guru], dan S1 bukan Bandung -> S3 = Bandung!). Maka S1 = Bogor dan profesinya Guru (S2 = Bekasi, Pedagang).",
      "cite": "Asesmen Hakim • Matriks Saksi",
      "_homogenVer": 2,
      "_oldAnsHash": "3lv2b1"
    },
    {
      "id": "aph3_24",
      "q": "<span style=\"display:inline-block;background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Analitis • Peradilan</span><br>Lima aplikasi layanan peradilan (SIPP, e-Court, e-Litigasi, PTSP Online, Gugatan Mandiri) dievaluasi kecepatannya:<br>• e-Court lebih cepat dari PTSP Online, tetapi lebih lambat dari SIPP.<br>• Gugatan Mandiri lebih lambat dari PTSP Online.<br>• e-Litigasi lebih cepat dari SIPP.<br><br>Aplikasi manakah yang menempati peringkat ke-4 (kedua paling lambat)?",
      "options": [
        "Aplikasi layanan SIPP",
        "Layanan Gugatan Mandiri",
        "Aplikasi layanan e-Court",
        "Layanan PTSP Online",
        "Aplikasi layanan e-Litigasi"
      ],
      "answer": 3,
      "jawabanBenarTeks": "Layanan PTSP Online",
      "explanation": "Urutan dari tercepat: e-Litigasi (1) > SIPP (2) > e-Court (3) > PTSP Online (4) > Gugatan Mandiri (5). Peringkat ke-4 adalah PTSP Online.",
      "cite": "Asesmen Pimpinan • Evaluasi TI",
      "_homogenVer": 2,
      "_oldAnsHash": "1rcuvpt"
    },
    {
      "id": "aph3_25",
      "q": "<span style=\"display:inline-block;background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Analitis • Peradilan</span><br>Sebuah majelis hakim memiliki batas waktu musyawarah 120 menit untuk 3 perkara (X, Y, Z):<br>• Perkara Y memakan waktu 20 menit lebih lama dari X.<br>• Perkara Z memakan waktu sama dengan X.<br>• Perkara X memakan waktu 30 menit.<br><br>Berapa menit total waktu musyawarah ketiga perkara tersebut?",
      "options": [
        "90 menit",
        "100 menit",
        "110 menit",
        "120 menit",
        "80 menit"
      ],
      "answer": 2,
      "jawabanBenarTeks": "110 menit",
      "explanation": "X = 30, Y = 50, Z = 30. Total = 30 + 50 + 30 = 110 menit.",
      "cite": "Asesmen Hakim • Analitis Kuantitatif",
      "_homogenVer": 2,
      "_oldAnsHash": "fjlt90"
    },
    {
      "id": "aph3_26",
      "q": "<span style=\"display:inline-block;background:#fef3c7;color:#b45309;border:1px solid #fde68a;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">SJT Integritas & Pimpinan Hakim</span><br>Ketika Anda sedang dinas luar untuk menghadiri bimbingan teknis, salah seorang kuasa hukum yang sering beracara di pengadilan Anda menawarkan untuk membayarkan biaya kamar hotel yang lebih mewah. Sikap Anda adalah...",
      "options": [
        "Menggunakan fasilitas kamar tersebut lebih dulu dengan niat menggantinya setelah dana cair.",
        "Menerima bantuan akomodasi tersebut sepanjang kuasa hukum terkait tidak sedang bersidang aktif.",
        "Menerima fasilitas peningkatan kamar tersebut karena terjadi di luar wilayah hukum pengadilan.",
        "Menolak santun namun tegas dan tetap memakai standar biaya perjalanan dinas negara.",
        "Meminta pihak hotel mengalihkan selisih biaya kamar tersebut menjadi voucer kegiatan kantor."
      ],
      "answer": 3,
      "jawabanBenarTeks": "Menolak santun namun tegas dan tetap memakai standar biaya perjalanan dinas negara.",
      "explanation": "Fasilitas akomodasi dari pihak/kuasa hukum yang beracara merupakan bentuk gratifikasi terlarang dan merusak imparsialitas hakim.",
      "cite": "SJT Integritas Hakim • Fasilitas Dinas",
      "_homogenVer": 2,
      "_oldAnsHash": "9ikj60"
    },
    {
      "id": "aph3_27",
      "q": "<span style=\"display:inline-block;background:#fef3c7;color:#b45309;border:1px solid #fde68a;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">SJT Integritas & Pimpinan Hakim</span><br>Seorang kenalan lama menelepon dan meminta tolong agar jadwal sidang perkara waris keluarganya dipercepat mendahului antrean perkara lain yang sudah lebih dulu masuk. Tindakan Anda adalah...",
      "options": [
        "Mengalihkan penanganan berkas perkara tersebut kepada hakim tunggal agar langsung segera diputus.",
        "Meminta panitera pengganti menyelipkan pemeriksaan berkas tersebut di sela jadwal majelis lain.",
        "Menjelaskan santun bahwa penjadwalan sidang wajib mengikuti urutan pendaftaran secara adil dan objektif.",
        "Memajukan jadwal sidang waris tersebut lebih awal agar pelayanan dinilai responsif dan cepat.",
        "Menyetujui percepatan jadwal sidang sepanjang kuasa hukum pihak lawan belum mengajukan keberatan."
      ],
      "answer": 2,
      "jawabanBenarTeks": "Menjelaskan santun bahwa penjadwalan sidang wajib mengikuti urutan pendaftaran secara adil dan objektif.",
      "explanation": "Perlakuan setara (equality before the law) dan kepatuhan pada SOP SIPP menuntut tidak adanya hak istimewa berdasarkan kedekatan personal.",
      "cite": "SJT Integritas Hakim • Non-Diskriminasi",
      "_homogenVer": 2,
      "_oldAnsHash": "1iz9anf"
    },
    {
      "id": "aph3_28",
      "q": "<span style=\"display:inline-block;background:#fef3c7;color:#b45309;border:1px solid #fde68a;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">SJT Integritas & Pimpinan Hakim</span><br>Sebagai Ketua Pengadilan, Anda mendapat laporan bahwa dua kepala subbagian terlibat konflik pribadi yang mulai menghambat koordinasi pelayanan publik. Langkah Anda adalah...",
      "options": [
        "Memediasi keduanya secara objektif, menegakkan standar layanan, dan menetapkan batas koordinasi tertulis.",
        "Mengusulkan pencopotan jabatan kedua kepala subbagian secara serentak tanpa tahapan pembinaan awal.",
        "Memberikan dukungan penuh kepada pejabat yang memiliki masa pengabdian struktural lebih senior.",
        "Membiarkan keduanya menyelesaikan perselisihan secara mandiri agar pimpinan tidak dinilai mencampuri privasi.",
        "Menyindir ketidakharmonisan kedua pejabat tersebut secara terbuka pada saat amanat apel Senin."
      ],
      "answer": 0,
      "jawabanBenarTeks": "Memediasi keduanya secara objektif, menegakkan standar layanan, dan menetapkan batas koordinasi tertulis.",
      "explanation": "Pimpinan pengadilan harus bersikap objektif, menengahi konflik secara profesional, dan mengembalikan fokus tim pada pelayanan publik.",
      "cite": "SJT Pimpinan Pengadilan • Resolusi Konflik",
      "_homogenVer": 2,
      "_oldAnsHash": "1330ntw"
    },
    {
      "id": "aph3_29",
      "q": "<span style=\"display:inline-block;background:#fef3c7;color:#b45309;border:1px solid #fde68a;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">SJT Integritas & Pimpinan Hakim</span><br>Saat memeriksa berkas perkara perceraian, Anda melihat bukti elektronik berupa tangkapan layar percakapan yang belum disahkan/diperiksa keasliannya dalam pembuktian. Sikap Anda adalah...",
      "options": [
        "Menjadikan cetakan tangkapan layar tersebut sebagai bukti sempurna tanpa verifikasi keaslian digital.",
        "Menyerahkan penilaian kekuatan pembuktian dokumen elektronik tersebut sepenuhnya kepada kebijaksanaan panitera.",
        "Mengesampingkan seluruh pengajuan bukti elektronik karena hanya mengakui surat akta autentik kertas.",
        "Memeriksa keabsahan, autentikasi, dan kesesuaian bukti elektronik secara cermat menurut hukum pembuktian.",
        "Meminta pihak pengaju melengkapi paraf panitera pada cetakan layar sebagai pengganti uji forensik."
      ],
      "answer": 3,
      "jawabanBenarTeks": "Memeriksa keabsahan, autentikasi, dan kesesuaian bukti elektronik secara cermat menurut hukum pembuktian.",
      "explanation": "Ketelitian dalam hukum pembuktian (D & W) mencegah putusan cacat hukum.",
      "cite": "SJT Hakim • Ketelitian Pembuktian",
      "_homogenVer": 2,
      "_oldAnsHash": "1lq9jt3"
    },
    {
      "id": "aph3_30",
      "q": "<span style=\"display:inline-block;background:#fef3c7;color:#b45309;border:1px solid #fde68a;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">SJT Integritas & Pimpinan Hakim</span><br>Sebuah organisasi kemasyarakatan mengundang Anda menjadi narasumber seminar publik yang temanya menyentuh langsung kasus aktual yang sedang Anda tangani di persidangan. Sikap Anda adalah...",
      "options": [
        "Menugaskan hakim anggota majelis pemeriksa untuk mewakili pemaparan materi kasus aktual tersebut.",
        "Menolak mengomentari substansi perkara berjalan atau membatalkan kehadiran demi menjaga imparsialitas hakim.",
        "Membagikan ringkasan posita gugatan perkara tersebut sebagai bahan studi kasus peserta diskusi.",
        "Tetap membedah kasus tersebut secara lisan dengan meminta panitia menonaktifkan dokumentasi rekaman.",
        "Menghadiri seminar dan memaparkan analisis posisi hukum perkara tersebut sebagai edukasi masyarakat."
      ],
      "answer": 1,
      "jawabanBenarTeks": "Menolak mengomentari substansi perkara berjalan atau membatalkan kehadiran demi menjaga imparsialitas hakim.",
      "explanation": "Hakim dilarang memberikan komentar publik atas perkara yang sedang diperiksa agar tidak melanggar KEPPH.",
      "cite": "SJT Integritas Hakim • KEPPH",
      "_homogenVer": 2,
      "_oldAnsHash": "1omau2r"
    },
    {
      "id": "aph3_31",
      "q": "<span style=\"display:inline-block;background:#fef3c7;color:#b45309;border:1px solid #fde68a;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">SJT Integritas & Pimpinan Hakim</span><br>Seorang pegawai baru terlihat kebingungan mengoperasikan fitur e-Litigasi sehingga antrean persidangan elektronik sedikit tersendat. Sikap Anda sebagai hakim/atasan adalah...",
      "options": [
        "Menghentikan sementara seluruh agenda persidangan elektronik hingga bulan evaluasi kinerja berikutnya.",
        "Mengusulkan penjatuhan sanksi disiplin tertulis seketika tanpa didahului bimbingan teknis internal.",
        "Membiarkan pegawai baru tersebut mengatasi kendala teknisnya sendiri agar terlatih bekerja mandiri.",
        "Menegur ketidakcakapan pegawai tersebut secara keras di hadapan para pihak persidangan elektronik.",
        "Memberi arahan teknis singkat, menugaskan pendampingan seusai sidang, dan menjaga ketertiban layanan."
      ],
      "answer": 4,
      "jawabanBenarTeks": "Memberi arahan teknis singkat, menugaskan pendampingan seusai sidang, dan menjaga ketertiban layanan.",
      "explanation": "Kepemimpinan pembinaan (L & P yang seimbang) menjaga ketertiban layanan sekaligus memberdayakan bawahan.",
      "cite": "SJT Pimpinan Pengadilan • Pembinaan Pegawai",
      "_homogenVer": 2,
      "_oldAnsHash": "10isx86"
    },
    {
      "id": "aph3_32",
      "q": "<span style=\"display:inline-block;background:#fef3c7;color:#b45309;border:1px solid #fde68a;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">SJT Integritas & Pimpinan Hakim</span><br>Anda menemukan kesalahan dalam risalah/amar penetapan hakim lain di pengadilan yang sama sebelum dikirimkan ke pihak terkait, dan hakim tersebut adalah senior Anda. Sikap Anda adalah...",
      "options": [
        "Meminta pihak pencari keadilan mengajukan permohonan keberatan sendiri setelah penetapan resmi diterima.",
        "Menyampaikan temuan secara empat mata, santun, dan berbasis dokumen agar diperbaiki sesuai prosedur.",
        "Mendiamkan temuan kekeliruan redaksional tersebut demi menghormati wibawa senioritas rekan hakim.",
        "Melakukan koreksi langsung pada berkas penetapan hakim senior tersebut melalui operator kepaniteraan.",
        "Membagikan foto konsep penetapan yang keliru tersebut ke grup percakapan internal aparatur kantor."
      ],
      "answer": 1,
      "jawabanBenarTeks": "Menyampaikan temuan secara empat mata, santun, dan berbasis dokumen agar diperbaiki sesuai prosedur.",
      "explanation": "Integritas kolegial dibangun dengan komunikasi santun, jujur, dan mengutamakan akurasi keadilan bagi masyarakat.",
      "cite": "SJT Hakim • Etika Kolegial",
      "_homogenVer": 2,
      "_oldAnsHash": "dajrma"
    },
    {
      "id": "aph3_33",
      "q": "<span style=\"display:inline-block;background:#fef3c7;color:#b45309;border:1px solid #fde68a;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">SJT Integritas & Pimpinan Hakim</span><br>Saat wawancara asesmen, penguji bertanya: \"Mengapa Anda bersedia ditempatkan di pengadilan terpencil dengan akses transportasi terbatas?\" Jawaban yang paling mencerminkan sikap hakim adalah...",
      "options": [
        "Saya menerima penempatan daerah terpencil semata karena ketatnya persaingan lowongan kerja hukum.",
        "Saya berencana menjalankan sebagian tugas pemeriksaan berkas secara jarak jauh dari kota domisili.",
        "Saya bersedia ditempatkan sementara dengan syarat dipindahkan kembali ke kota asal tahun depan.",
        "Saya berharap panitia tetap memprioritaskan penempatan awal pada satuan kerja dekat domisili keluarga.",
        "Saya memaknai penempatan di seluruh wilayah NKRI sebagai amanah sumpah jabatan menghadirkan keadilan."
      ],
      "answer": 4,
      "jawabanBenarTeks": "Saya memaknai penempatan di seluruh wilayah NKRI sebagai amanah sumpah jabatan menghadirkan keadilan.",
      "explanation": "Komitmen pengabdian, kesiapan mobilitas nasional, dan loyalitas institusi (F & W) adalah poin kunci asesmen calon hakim.",
      "cite": "SJT Wawancara Asesmen • Komitmen Pengabdian",
      "_homogenVer": 2,
      "_oldAnsHash": "1nj7q2c"
    },
    {
      "id": "aph3_34",
      "q": "<span style=\"display:inline-block;background:#fef3c7;color:#b45309;border:1px solid #fde68a;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">SJT Integritas & Pimpinan Hakim</span><br>Seorang kerabat dekat meminta Anda \"memantau\" perkara rekannya yang sedang disidangkan oleh majelis hakim lain di pengadilan tempat Anda bertugas. Tindakan Anda adalah...",
      "options": [
        "Menjembatani pertemuan silaturahmi antara kerabat dekat tersebut dengan anggota majelis pemeriksa perkara.",
        "Menolak mencampuri maupun menanyakan substansi perkara serta menjelaskan prinsip kemandirian tiap majelis.",
        "Menghubungi pihak lawan secara pribadi guna menyarankan penyelesaian damai di luar ruang sidang.",
        "Menanyakan perkembangan musyawarah perkara tersebut secara informal kepada ketua majelis yang memeriksa.",
        "Meminta staf kepaniteraan memantau jadwal dan kecenderungan pembuktian perkara tersebut secara berkala."
      ],
      "answer": 1,
      "jawabanBenarTeks": "Menolak mencampuri maupun menanyakan substansi perkara serta menjelaskan prinsip kemandirian tiap majelis.",
      "explanation": "Menghormati independensi majelis hakim lain adalah bagian dari integritas kelembagaan dan KEPPH.",
      "cite": "SJT Integritas Hakim • Independensi Internal",
      "_homogenVer": 2,
      "_oldAnsHash": "cl2tg3"
    },
    {
      "id": "aph3_35",
      "q": "<span style=\"display:inline-block;background:#fef3c7;color:#b45309;border:1px solid #fde68a;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">SJT Integritas & Pimpinan Hakim</span><br>Dalam situasi tekanan target penyelesaian perkara akhir tahun (rasio SIPP), sebagian anggota tim mengusulkan mempercepat sidang dengan memotong hak jawab pihak secara sepihak. Sikap Anda adalah...",
      "options": [
        "Menyetujui pemangkasan tahap replik dan duplik secara sepihak demi mengamankan capaian rasio SIPP.",
        "Menjatuhkan putusan sela gugur secara massal terhadap berkas perkara yang pembuktiannya cukup rumit.",
        "Mencatatkan status perkara telah putus lebih awal pada sistem sebelum musyawarah majelis tuntas.",
        "Menghentikan penerimaan pendaftaran perkara baru sepanjang bulan Desember agar rasio terlihat tinggi.",
        "Menolak pengurangan hak acara para pihak sambil mengoptimalkan disiplin jadwal sidang dan minutasi."
      ],
      "answer": 4,
      "jawabanBenarTeks": "Menolak pengurangan hak acara para pihak sambil mengoptimalkan disiplin jadwal sidang dan minutasi.",
      "explanation": "Kualitas keadilan prosedural dan kepatuhan hukum acara (W) tidak boleh dikorbankan demi mengejar angka statistik semata.",
      "cite": "SJT Hakim • Kualitas vs Kuantitas",
      "_homogenVer": 2,
      "_oldAnsHash": "d0473k"
    },
    {
      "id": "aph3_36",
      "q": "<span style=\"display:inline-block;background:#f3e8ff;color:#7e22ce;border:1px solid #d8b4fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Verbal Asesmen Pimpinan MA</span><br>Pilihlah kata yang memiliki <b>ejaan BAKU</b> yang benar sesuai KBBI:",
      "options": [
        "Hakikat",
        "Himbau",
        "Aktifitas",
        "Atlit",
        "Detil"
      ],
      "answer": 0,
      "jawabanBenarTeks": "Hakikat",
      "explanation": "Bentuk bakunya adalah \"hakikat\" (bukan hakekat). Bentuk baku yang lain: atlet, aktivitas, detail, imbau.",
      "cite": "Asesmen Pimpinan MA 2018 • Ejaan Kata",
      "_homogenVer": 2,
      "_oldAnsHash": "1548dj6"
    },
    {
      "id": "aph3_37",
      "q": "<span style=\"display:inline-block;background:#f3e8ff;color:#7e22ce;border:1px solid #d8b4fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Verbal Asesmen Pimpinan MA</span><br>Pilihlah kata yang memiliki <b>ejaan TIDAK BAKU</b>:",
      "options": [
        "Efektif",
        "Saksama",
        "Konkret",
        "Ekstrim",
        "Faksimili"
      ],
      "answer": 3,
      "jawabanBenarTeks": "Ekstrim",
      "explanation": "Menurut KBBI, bentuk bakunya adalah \"ekstrem\" (bukan ekstrim).",
      "cite": "Asesmen Pimpinan MA 2018 • Ejaan Kata",
      "_homogenVer": 2,
      "_oldAnsHash": "1ipikjo"
    },
    {
      "id": "aph3_38",
      "q": "<span style=\"display:inline-block;background:#f3e8ff;color:#7e22ce;border:1px solid #d8b4fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Verbal Asesmen Pimpinan MA</span><br>Pilihlah satu nama tokoh pewayangan yang <b>TIDAK SEKELOMPOK</b> dalam daftar berikut:",
      "options": [
        "Duryudana",
        "Nakula",
        "Werkudara",
        "Arjuna",
        "Yudistira"
      ],
      "answer": 0,
      "jawabanBenarTeks": "Duryudana",
      "explanation": "Nakula, Yudistira, Werkudara, dan Arjuna adalah anggota Pandawa Lima, sedangkan Duryudana adalah pihak Kurawa.",
      "cite": "Asesmen Pimpinan MA 2018 • Perbendaharaan Kata",
      "_homogenVer": 2,
      "_oldAnsHash": "jthf4i"
    },
    {
      "id": "aph3_39",
      "q": "<span style=\"display:inline-block;background:#f3e8ff;color:#7e22ce;border:1px solid #d8b4fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Verbal Asesmen Pimpinan MA</span><br>Manakah istilah penunjuk arah berikut yang <b>TIDAK TERMASUK</b> mata angin kompas:",
      "options": [
        "Utara",
        "Selatan",
        "Tenggara",
        "Barat",
        "Atas"
      ],
      "answer": 4,
      "jawabanBenarTeks": "Atas",
      "explanation": "Selatan, Barat, Tenggara, dan Utara adalah arah mata angin, sedangkan Atas adalah arah vertikal.",
      "cite": "Asesmen Pimpinan MA 2018 • Perbendaharaan Kata",
      "_homogenVer": 2,
      "_oldAnsHash": "yjp7ri"
    },
    {
      "id": "aph3_40",
      "q": "<span style=\"display:inline-block;background:#f3e8ff;color:#7e22ce;border:1px solid #d8b4fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Verbal Asesmen Pimpinan MA</span><br><b>AGITATOR</b> = ... (Sinonim)",
      "options": [
        "Pemerhati",
        "Orator",
        "Penghasut",
        "Penyuluh",
        "Pembela"
      ],
      "answer": 2,
      "jawabanBenarTeks": "Penghasut",
      "explanation": "Agitator menurut KBBI berarti orang yang melakukan agitasi; penghasut.",
      "cite": "Asesmen Pimpinan MA 2018 • Sinonim",
      "_homogenVer": 2,
      "_oldAnsHash": "16timvo"
    },
    {
      "id": "aph3_41",
      "q": "<span style=\"display:inline-block;background:#f3e8ff;color:#7e22ce;border:1px solid #d8b4fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Verbal Asesmen Pimpinan MA</span><br><b>ELUSIF / NANAR</b> — Pilih sinonim kata <b>NANAR</b>:",
      "options": [
        "Tajam",
        "Bingung",
        "Kosong",
        "Berani",
        "Malu"
      ],
      "answer": 1,
      "jawabanBenarTeks": "Bingung",
      "explanation": "Nanar menurut KBBI berarti berasa pusing atau agak hilang akal; bingung; termangu-mangu.",
      "cite": "Asesmen Pimpinan MA 2018 • Sinonim",
      "_homogenVer": 2,
      "_oldAnsHash": "1o9i227"
    },
    {
      "id": "aph3_42",
      "q": "<span style=\"display:inline-block;background:#f3e8ff;color:#7e22ce;border:1px solid #d8b4fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Verbal Asesmen Pimpinan MA</span><br><b>HETEROGEN</b> &gt;&lt; ... (Antonim)",
      "options": [
        "Senyawa",
        "Beragam",
        "Homogen",
        "Oksigen",
        "Bervariasi"
      ],
      "answer": 2,
      "jawabanBenarTeks": "Homogen",
      "explanation": "Heterogen (beraneka ragam) berlawanan dengan Homogen (seragam/sejenis).",
      "cite": "Asesmen Pimpinan MA 2018 • Antonim",
      "_homogenVer": 2,
      "_oldAnsHash": "1e7z1n6"
    },
    {
      "id": "aph3_43",
      "q": "<span style=\"display:inline-block;background:#f3e8ff;color:#7e22ce;border:1px solid #d8b4fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Verbal Asesmen Pimpinan MA</span><br><b>TEMBIKAR : TANAH LIAT = TIKAR : ...</b> (Analogi)",
      "options": [
        "Rotan",
        "Pandan",
        "Lidi",
        "Pelepah",
        "Serat"
      ],
      "answer": 0,
      "jawabanBenarTeks": "Rotan",
      "explanation": "Tembikar dibuat dari bahan tanah liat, sebagaimana tikar (tradisional/anyaman) dibuat dari rotan/pandan (dalam opsi PDF 2018: Rotan).",
      "cite": "Asesmen Pimpinan MA 2018 • Analogi",
      "_homogenVer": 2,
      "_oldAnsHash": "3w7xm1"
    },
    {
      "id": "aph3_44",
      "q": "<span style=\"display:inline-block;background:#fee2e2;color:#b91c1c;border:1px solid #fecaca;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Numerik & Deret Pimpinan MA</span><br>Lanjutkan deret angka berikut:<br><b>8 &nbsp; 12 &nbsp; 10 &nbsp; 15 &nbsp; 12 &nbsp; 18 &nbsp; ...</b>",
      "options": [
        "21",
        "18",
        "14",
        "12",
        "9"
      ],
      "answer": 2,
      "jawabanBenarTeks": "14",
      "explanation": "Dua deret selang-seling: suku ganjil (8, 10, 12, ... -> +2) sehingga berikutnya 12 + 2 = 14. (Suku genap: 12, 15, 18 -> +3).",
      "cite": "Asesmen Pimpinan MA 2018 • Deret Angka",
      "_homogenVer": 2,
      "_oldAnsHash": "3hmtm"
    },
    {
      "id": "aph3_45",
      "q": "<span style=\"display:inline-block;background:#fee2e2;color:#b91c1c;border:1px solid #fecaca;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Numerik & Deret Pimpinan MA</span><br>Lanjutkan deret angka berikut:<br><b>99 &nbsp; 94 &nbsp; 96 &nbsp; 91 &nbsp; 93 &nbsp; 88 &nbsp; 90 &nbsp; ...</b>",
      "options": [
        "85",
        "100",
        "87",
        "93",
        "98"
      ],
      "answer": 0,
      "jawabanBenarTeks": "85",
      "explanation": "Pola bergantian: −5, +2, −5, +2, −5, +2, −5. Maka 90 − 5 = 85.",
      "cite": "Asesmen Pimpinan MA 2018 • Deret Angka",
      "_homogenVer": 2,
      "_oldAnsHash": "3hn02"
    },
    {
      "id": "aph3_46",
      "q": "<span style=\"display:inline-block;background:#fee2e2;color:#b91c1c;border:1px solid #fecaca;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Numerik & Deret Pimpinan MA</span><br>Lanjutkan deret huruf berikut:<br><b>E &nbsp; F &nbsp; I &nbsp; J &nbsp; M &nbsp; ... &nbsp; ... &nbsp; R</b>",
      "options": [
        "L dan Y",
        "K dan L",
        "N dan Q",
        "F dan K",
        "L dan D"
      ],
      "answer": 2,
      "jawabanBenarTeks": "N dan Q",
      "explanation": "Pasangan berurutan melompati 2 huruf: (E,F) lewati G,H -> (I,J) lewati K,L -> (M,N) lewati O,P -> (Q,R). Jadi isinya N dan Q.",
      "cite": "Asesmen Pimpinan MA 2018 • Deret Huruf",
      "_homogenVer": 2,
      "_oldAnsHash": "1k0xmfr"
    },
    {
      "id": "aph3_47",
      "q": "<span style=\"display:inline-block;background:#fee2e2;color:#b91c1c;border:1px solid #fecaca;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Numerik & Deret Pimpinan MA</span><br>Seorang pengelola arsip mengemas dokumen dalam 240 boks. Jika jumlah boks berkas perdata adalah 3/5 kali jumlah boks berkas pidana, maka jumlah boks berkas perdata adalah...",
      "options": [
        "150",
        "135",
        "120",
        "85",
        "90"
      ],
      "answer": 4,
      "jawabanBenarTeks": "90",
      "explanation": "Perdata : Pidana = 3 : 5 (total rasio 8). Jumlah boks perdata = (3/8) × 240 = 90 boks.",
      "cite": "Asesmen Pimpinan MA 2018 • Perbandingan",
      "_homogenVer": 2,
      "_oldAnsHash": "3hn0u"
    },
    {
      "id": "aph3_48",
      "q": "<span style=\"display:inline-block;background:#fee2e2;color:#b91c1c;border:1px solid #fecaca;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Numerik & Deret Pimpinan MA</span><br>Sebuah tiang bendera pengadilan memiliki tinggi 6,25 m dengan panjang bayangan 1,25 m. Jika di sampingnya ada pohon dengan panjang bayangan 5,8 m, berapa tinggi pohon sebenarnya?",
      "options": [
        "18,6 m",
        "22,75 m",
        "29 m",
        "25 m",
        "21,75 m"
      ],
      "answer": 2,
      "jawabanBenarTeks": "29 m",
      "explanation": "Perbandingan tinggi : bayangan = 6,25 / 1,25 = 5. Tinggi pohon = 5 × 5,8 = 29 m.",
      "cite": "Asesmen Pimpinan MA 2018 • Perbandingan Senilai",
      "_homogenVer": 2,
      "_oldAnsHash": "yjc8l9"
    },
    {
      "id": "aph3_49",
      "q": "<span style=\"display:inline-block;background:#fee2e2;color:#b91c1c;border:1px solid #fecaca;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Numerik & Deret Pimpinan MA</span><br>Jarak dua pengadilan pada peta adalah 7,25 cm. Jika skala peta adalah 1 : 2.500.000, maka jarak sesungguhnya adalah...",
      "options": [
        "177,5 km",
        "182,75 km",
        "173,5 km",
        "190 km",
        "181,25 km"
      ],
      "answer": 4,
      "jawabanBenarTeks": "181,25 km",
      "explanation": "7,25 × 2.500.000 cm = 18.125.000 cm = 181,25 km.",
      "cite": "Asesmen Pimpinan MA 2018 • Skala Peta",
      "_homogenVer": 2,
      "_oldAnsHash": "54xt1m"
    },
    {
      "id": "aph3_50",
      "q": "<span style=\"display:inline-block;background:#fee2e2;color:#b91c1c;border:1px solid #fecaca;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Numerik & Deret Pimpinan MA</span><br><b>[Tes Hafalan Cepat IST]</b> BUNGA (Soka–Larat–Flamboyan–Yasmin–Dahlia), PERKAKAS (Wajan–Jarum–Kikir–Cangkul–Palu), BURUNG (Itik–Elang–Walet–Tekukur–Nuri), KESENIAN (Quintet–Arca–Opera–Gamelan–Ukiran), BINATANG (Musang–Rusa–Beruang–Zebra–Harimau).<br><br>Kata yang mempunyai huruf permulaan <b>-K-</b> termasuk kelompok...",
      "options": [
        "Binatang",
        "Perkakas",
        "Kesenian",
        "Burung",
        "Bunga"
      ],
      "answer": 1,
      "jawabanBenarTeks": "Perkakas",
      "explanation": "Kata berawalan huruf K adalah \"Kikir\", yang termasuk kelompok PERKAKAS.",
      "cite": "Asesmen Pimpinan MA 2018 • Tes Hafalan",
      "_homogenVer": 2,
      "_oldAnsHash": "1hgto1j"
    }
  ],
  "modul_asesmen_pimpinan_4": [
    {
      "id": "aph4_01",
      "q": "<span style=\"display:inline-block;background:#ecfdf5;color:#047857;border:1px solid #a7f3d0;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Logis • 2–3 Premis</span><br>Semua hakim tinggi wajib melakukan pembinaan teknis yustisial pada pengadilan tingkat pertama di wilayah hukumnya.<br>Sebagian peserta rapat koordinasi wilayah adalah hakim tinggi.<br><br>Kesimpulan yang paling tepat adalah...",
      "options": [
        "Tidak ada peserta rapat koordinasi wilayah yang bertugas melakukan pembinaan teknis yustisial.",
        "Semua peserta rapat koordinasi wilayah wajib melakukan pembinaan teknis yustisial tingkat pertama.",
        "Semua pejabat pelaksana pembinaan teknis yustisial pasti tercatat sebagai peserta rapat koordinasi wilayah.",
        "Sebagian peserta rapat koordinasi wilayah wajib melakukan pembinaan teknis yustisial tingkat pertama.",
        "Sebagian hakim tinggi pada wilayah hukumnya tidak wajib menghadiri rapat koordinasi wilayah."
      ],
      "answer": 3,
      "jawabanBenarTeks": "Sebagian peserta rapat koordinasi wilayah wajib melakukan pembinaan teknis yustisial tingkat pertama.",
      "explanation": "Sebagian peserta = hakim tinggi -> wajib melakukan pembinaan teknis yustisial.",
      "cite": "Asesmen Pimpinan • Silogisme 2 Premis",
      "_homogenVer": 2,
      "_oldAnsHash": "16hcqc"
    },
    {
      "id": "aph4_02",
      "q": "<span style=\"display:inline-block;background:#ecfdf5;color:#047857;border:1px solid #a7f3d0;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Logis • 2–3 Premis</span><br>Jika permohonan izin poligami tidak memenuhi syarat alternatif atau syarat kumulatif UU Perkawinan, maka permohonan tersebut ditolak.<br>Pada perkara nomor 44/Pdt.G, permohonan izin poligami dikabulkan (tidak ditolak).<br><br>Kesimpulan yang paling tepat adalah...",
      "options": [
        "Permohonan izin poligami perkara tersebut hanya memenuhi syarat alternatif tanpa syarat kumulatif.",
        "Permohonan izin poligami perkara tersebut tetap sah meskipun belum memenuhi syarat kumulatif.",
        "Permohonan izin poligami perkara tersebut telah memenuhi syarat alternatif dan syarat kumulatif.",
        "Permohonan izin poligami perkara tersebut hanya memenuhi syarat kumulatif tanpa syarat alternatif.",
        "Permohonan izin poligami perkara tersebut dikabulkan melalui pertimbangan diskresi khusus majelis hakim."
      ],
      "answer": 2,
      "jawabanBenarTeks": "Permohonan izin poligami perkara tersebut telah memenuhi syarat alternatif dan syarat kumulatif.",
      "explanation": "(¬A ∨ ¬B) -> Ditolak. Karena tidak ditolak, maka dengan Modus Tollens ¬(¬A ∨ ¬B) ≡ (A ∧ B), yaitu memenuhi kedua syarat.",
      "cite": "SKD/Asesmen Terbaru • Hukum De Morgan",
      "_homogenVer": 2,
      "_oldAnsHash": "tt8fnl"
    },
    {
      "id": "aph4_03",
      "q": "<span style=\"display:inline-block;background:#ecfdf5;color:#047857;border:1px solid #a7f3d0;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Logis • 2–3 Premis</span><br>Semua perkara harta bersama (gono-gini) yang diajukan setelah putusan cerai menjadi kewenangan absolut Pengadilan Agama bagi yang beragama Islam.<br>Sengketa X adalah sengketa harta bersama antara pasangan beragama Islam setelah putusan cerai.<br>Tidak ada sengketa yang menjadi kewenangan absolut Pengadilan Agama yang boleh diputus pokok perkaranya oleh Pengadilan Negeri.<br><br>Kesimpulan yang paling tepat adalah...",
      "options": [
        "Sengketa X wajib diperiksa pokok perkaranya terlebih dahulu pada tingkat Pengadilan Negeri.",
        "Sengketa X bebas diajukan para pihak baik melalui Pengadilan Agama maupun Pengadilan Negeri.",
        "Sengketa X merupakan kewenangan absolut Pengadilan Negeri karena diajukan sesudah putusan cerai.",
        "Sengketa X dapat diputus pokok perkaranya secara alternatif oleh kedua lingkungan peradilan umum.",
        "Sengketa X termasuk kewenangan Pengadilan Agama sehingga pokok perkaranya dilarang diputus Pengadilan Negeri."
      ],
      "answer": 4,
      "jawabanBenarTeks": "Sengketa X termasuk kewenangan Pengadilan Agama sehingga pokok perkaranya dilarang diputus Pengadilan Negeri.",
      "explanation": "Sengketa X -> kewenangan absolut PA -> tidak boleh diputus pokok perkaranya oleh PN.",
      "cite": "Asesmen Hakim • 3 Premis Absolut PA",
      "_homogenVer": 2,
      "_oldAnsHash": "leesif"
    },
    {
      "id": "aph4_04",
      "q": "<span style=\"display:inline-block;background:#ecfdf5;color:#047857;border:1px solid #a7f3d0;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Logis • 2–3 Premis</span><br>Jika saksi memberikan keterangan di bawah sumpah dan keterangannya bersumber dari pendengaran orang lain saja (testimonium de auditu), maka nilai pembuktiannya bukan merupakan saksi yang berdiri sendiri.<br>Keterangan Saksi Y bersumber dari pendengaran orang lain saja dan ia telah disumpah.<br><br>Kesimpulan yang paling tepat adalah...",
      "options": [
        "Keterangan Saksi Y wajib ditolak seluruhnya tanpa boleh dijadikan bahan persangkaan hakim.",
        "Keterangan Saksi Y di persidangan bernilai sebagai alat bukti sempurna yang mengikat.",
        "Nilai pembuktian keterangan Saksi Y tersebut bukan merupakan saksi yang berdiri sendiri.",
        "Keterangan Saksi Y di bawah sumpah otomatis gugur dan dilarang dicatat panitera.",
        "Nilai pembuktian keterangan Saksi Y setara dengan akta autentik karena telah disumpah."
      ],
      "answer": 2,
      "jawabanBenarTeks": "Nilai pembuktian keterangan Saksi Y tersebut bukan merupakan saksi yang berdiri sendiri.",
      "explanation": "Modus Ponens: (P ∧ Q) -> R. Karena P (disumpah) dan Q (de auditu) terpenuhi, maka R (bukan saksi yang berdiri sendiri).",
      "cite": "Asesmen Hakim • Modus Ponens",
      "_homogenVer": 2,
      "_oldAnsHash": "ya3qs2"
    },
    {
      "id": "aph4_05",
      "q": "<span style=\"display:inline-block;background:#ecfdf5;color:#047857;border:1px solid #a7f3d0;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Logis • 2–3 Premis</span><br>Semua peserta ujian baca kitab kuning yang lulus memahami nahwu dasar dan kaidah fikih.<br>Sebagian peserta ujian menguasai nahwu dasar.<br>Fauzi adalah peserta ujian yang tidak memahami kaidah fikih.<br><br>Kesimpulan yang paling tepat adalah...",
      "options": [
        "Fauzi dinyatakan tidak lulus dalam pelaksanaan ujian baca kitab kuning tersebut.",
        "Fauzi pasti termasuk peserta ujian yang sama sekali belum menguasai nahwu.",
        "Fauzi dinyatakan lulus ujian baca kitab kuning melalui pertimbangan kemampuan nahwu.",
        "Fauzi berhak mengikuti kelulusan bersyarat karena sebagian peserta menguasai nahwu dasar.",
        "Fauzi pasti termasuk peserta ujian yang telah menguasai materi nahwu dasar."
      ],
      "answer": 0,
      "jawabanBenarTeks": "Fauzi dinyatakan tidak lulus dalam pelaksanaan ujian baca kitab kuning tersebut.",
      "explanation": "Lulus -> (Nahwu ∧ Kaidah). Karena Fauzi tidak memahami kaidah fikih, maka syarat konjungsi gagal -> Fauzi tidak lulus.",
      "cite": "SKD/Asesmen Terbaru • 3 Premis",
      "_homogenVer": 2,
      "_oldAnsHash": "tipfqh"
    },
    {
      "id": "aph4_06",
      "q": "<span style=\"display:inline-block;background:#ecfdf5;color:#047857;border:1px solid #a7f3d0;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Logis • 2–3 Premis</span><br>Setiap penetapan sita jaminan (conservatoir beslag) mensyaratkan adanya persangkaan beralasan bahwa tergugat akan mengalihkan objek sengketa.<br>Pada perkara Z, hakim mengabulkan penetapan sita jaminan.<br><br>Kesimpulan yang paling tepat adalah...",
      "options": [
        "Pada perkara Z pihak tergugat kehilangan kewenangan mengajukan pembelaan terhadap pokok perkara.",
        "Pada perkara Z hak kepemilikan objek sengketa otomatis beralih kepada pihak penggugat.",
        "Pada perkara Z terdapat persangkaan beralasan bahwa tergugat akan mengalihkan objek sengketa.",
        "Pada perkara Z terbukti secara sah bahwa tergugat telah menjual objek sengketa.",
        "Pada perkara Z pokok gugatan penggugat pasti dikabulkan seluruhnya pada putusan akhir."
      ],
      "answer": 2,
      "jawabanBenarTeks": "Pada perkara Z terdapat persangkaan beralasan bahwa tergugat akan mengalihkan objek sengketa.",
      "explanation": "Sita jaminan -> syarat persangkaan beralasan terpenuhi.",
      "cite": "Asesmen Hakim • 2 Premis",
      "_homogenVer": 2,
      "_oldAnsHash": "11x51nz"
    },
    {
      "id": "aph4_07",
      "q": "<span style=\"display:inline-block;background:#ecfdf5;color:#047857;border:1px solid #a7f3d0;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Logis • 2–3 Premis</span><br>Tidak ada aparatur peradilan yang dibenarkan meminta biaya tambahan di luar panjar resmi.<br>Semua kasir PTSP adalah aparatur peradilan.<br>Rina adalah kasir PTSP di Pengadilan Agama M.<br><br>Kesimpulan yang paling tepat adalah...",
      "options": [
        "Rina diperbolehkan memungut biaya administrasi tambahan apabila disetujui secara lisan para pihak.",
        "Rina hanya dilarang meminta biaya tambahan apabila perkara belum terdaftar dalam register.",
        "Rina dikecualikan dari larangan pungutan tambahan karena bertugas pada bagian kasir layanan.",
        "Rina berwenang menetapkan besaran biaya tambahan operasional loket layanan di luar panjar.",
        "Rina tidak dibenarkan meminta pungutan biaya tambahan di luar ketentuan panjar resmi."
      ],
      "answer": 4,
      "jawabanBenarTeks": "Rina tidak dibenarkan meminta pungutan biaya tambahan di luar ketentuan panjar resmi.",
      "explanation": "Rina -> kasir PTSP -> aparatur peradilan -> tidak dibenarkan meminta biaya tambahan di luar panjar resmi.",
      "cite": "Asesmen Pimpinan • 3 Premis",
      "_homogenVer": 2,
      "_oldAnsHash": "1yx9aw3"
    },
    {
      "id": "aph4_08",
      "q": "<span style=\"display:inline-block;background:#ecfdf5;color:#047857;border:1px solid #a7f3d0;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Logis • 2–3 Premis</span><br>Jika beban perkara meningkat tajam, maka Ketua Pengadilan membentuk majelis hakim tambahan atau menambah hari persidangan.<br>Saat ini beban perkara meningkat tajam dan jumlah majelis hakim tidak memungkinkan untuk ditambah.<br><br>Kesimpulan yang paling tepat adalah...",
      "options": [
        "Ketua Pengadilan menghentikan sementara penerimaan pendaftaran perkara baru pada kepaniteraan.",
        "Ketua Pengadilan mengambil kebijakan untuk menambah hari pelaksanaan persidangan perkara.",
        "Ketua Pengadilan melimpahkan sebagian berkas perkara kepada pengadilan negeri terdekat.",
        "Ketua Pengadilan menunda jadwal pemeriksaan persidangan hingga jumlah hakim bertambah.",
        "Ketua Pengadilan tetap membentuk majelis hakim tambahan menggunakan petugas kepaniteraan."
      ],
      "answer": 1,
      "jawabanBenarTeks": "Ketua Pengadilan mengambil kebijakan untuk menambah hari pelaksanaan persidangan perkara.",
      "explanation": "P -> (Q ∨ R). P benar, ¬Q -> maka wajib R (menambah hari persidangan).",
      "cite": "Asesmen Pimpinan • Disjungtif",
      "_homogenVer": 2,
      "_oldAnsHash": "wb0d0p"
    },
    {
      "id": "aph4_09",
      "q": "<span style=\"display:inline-block;background:#ecfdf5;color:#047857;border:1px solid #a7f3d0;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Logis • 2–3 Premis</span><br>Sebagian hakim mengikuti pelatihan mediasi lanjutan.<br>Semua peserta pelatihan mediasi lanjutan memperoleh modul teknik kaukus.<br>Tidak ada hakim yang memperoleh modul teknik kaukus tanpa mengisi daftar hadir.<br><br>Kesimpulan yang paling tepat adalah...",
      "options": [
        "Sebagian hakim memperoleh modul teknik kaukus serta telah mengisi daftar hadir.",
        "Sebagian peserta pelatihan mediasi lanjutan memperoleh modul tanpa mengisi daftar hadir.",
        "Semua hakim pada satuan kerja wajib mengisi daftar hadir pelatihan mediasi.",
        "Tidak ada hakim peserta pelatihan mediasi lanjutan yang memperoleh modul kaukus.",
        "Semua peserta yang mengisi daftar hadir pasti menjabat sebagai hakim mediasi."
      ],
      "answer": 0,
      "jawabanBenarTeks": "Sebagian hakim memperoleh modul teknik kaukus serta telah mengisi daftar hadir.",
      "explanation": "Sebagian hakim -> ikut pelatihan -> memperoleh modul -> mengisi daftar hadir.",
      "cite": "SKD/Asesmen Terbaru • 3 Premis",
      "_homogenVer": 2,
      "_oldAnsHash": "178pv4c"
    },
    {
      "id": "aph4_10",
      "q": "<span style=\"display:inline-block;background:#ecfdf5;color:#047857;border:1px solid #a7f3d0;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Logis • 2–3 Premis</span><br>Jika pernyataan \"Ada berkas perkara banding yang terlambat dikirim melebihi batas waktu\" bernilai SALAH, maka pernyataan yang pasti BENAR adalah...",
      "options": [
        "Sebagian berkas perkara banding terlambat dikirim melebihi batas waktu yang ditentukan.",
        "Hanya sebagian kecil berkas perkara banding yang dikirim sesuai batas waktu.",
        "Tidak ada berkas perkara banding yang terlambat dikirim melebihi batas waktu.",
        "Semua berkas perkara banding terlambat dikirim ke pengadilan tingkat banding terkait.",
        "Semua berkas perkara banding ditunda pengirimannya sampai batas waktu berakhir."
      ],
      "answer": 2,
      "jawabanBenarTeks": "Tidak ada berkas perkara banding yang terlambat dikirim melebihi batas waktu.",
      "explanation": "Negasi dari \"Ada A yang B\" adalah \"Semua A bukan B\" (tidak ada yang terlambat dikirim).",
      "cite": "Asesmen Pimpinan • Negasi Eksistensial",
      "_homogenVer": 2,
      "_oldAnsHash": "8kfkv4"
    },
    {
      "id": "aph4_11",
      "q": "<span style=\"display:inline-block;background:#ecfdf5;color:#047857;border:1px solid #a7f3d0;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Logis • 2–3 Premis</span><br>Semua putusan pengadilan tingkat pertama dapat dimintakan banding ke Pengadilan Tinggi Agama, kecuali yang diatur khusus oleh undang-undang (seperti gugatan sederhana yang upaya hukumnya keberatan).<br>Perkara A adalah perkara gugatan sederhana ekonomi syariah.<br><br>Kesimpulan yang paling tepat adalah...",
      "options": [
        "Putusan Perkara A wajib diperiksa ulang secara otomatis oleh Pengadilan Tinggi Agama.",
        "Putusan Perkara A tunduk pada mekanisme upaya hukum keberatan bukan banding biasa.",
        "Putusan Perkara A tetap dapat dimintakan upaya hukum banding ke Pengadilan Tinggi.",
        "Putusan Perkara A dapat langsung diajukan permohonan kasasi ke tingkat Mahkamah Agung.",
        "Putusan Perkara A bersifat final mengikat tanpa tersedia upaya hukum apa pun."
      ],
      "answer": 1,
      "jawabanBenarTeks": "Putusan Perkara A tunduk pada mekanisme upaya hukum keberatan bukan banding biasa.",
      "explanation": "Berdasarkan premis pengecualian, gugatan sederhana upaya hukumnya adalah keberatan, bukan banding biasa.",
      "cite": "Asesmen Hakim • Logika Pengecualian",
      "_homogenVer": 2,
      "_oldAnsHash": "ithirw"
    },
    {
      "id": "aph4_12",
      "q": "<span style=\"display:inline-block;background:#ecfdf5;color:#047857;border:1px solid #a7f3d0;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Logis • 2–3 Premis</span><br>Jika suatu satker meraih predikat WBK, maka satker tersebut bebas dari temuan pungli dan nilai SAKIP-nya minimal B.<br>Satker K memiliki temuan pungli atau nilai SAKIP-nya C.<br><br>Kesimpulan yang paling tepat adalah...",
      "options": [
        "Satker K belum memenuhi persyaratan untuk meraih predikat zona integritas WBK.",
        "Satker K tetap berhak meraih predikat Wilayah Bebas dari Korupsi nasional.",
        "Satker K dapat langsung diusulkan meraih predikat Wilayah Birokrasi Bersih Melayani.",
        "Satker K sudah bebas dari temuan pungli meskipun nilai akuntabilitasnya C.",
        "Satker K pasti memiliki temuan pungli sekaligus memperoleh nilai akuntabilitas C."
      ],
      "answer": 0,
      "jawabanBenarTeks": "Satker K belum memenuhi persyaratan untuk meraih predikat zona integritas WBK.",
      "explanation": "WBK -> (Bebas pungli ∧ SAKIP >= B). Karena ¬Bebas pungli ∨ ¬(SAKIP >= B), maka dengan Modus Tollens ¬WBK.",
      "cite": "SKD/Asesmen Terbaru • Modus Tollens",
      "_homogenVer": 2,
      "_oldAnsHash": "15wtwoj"
    },
    {
      "id": "aph4_13",
      "q": "<span style=\"display:inline-block;background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Analitis • Peradilan</span><br>Lima peserta wawancara calon hakim (R, S, T, U, V) mendapat giliran wawancara:<br>• R diwawancarai lebih dulu daripada T, tetapi sesudah S.<br>• V diwawancarai tepat sebelum S.<br>• U diwawancarai paling terakhir.<br><br>Siapakah yang mendapat giliran wawancara ke-2?",
      "options": [
        "R",
        "S",
        "T",
        "U",
        "V"
      ],
      "answer": 1,
      "jawabanBenarTeks": "S",
      "explanation": "V tepat sebelum S -> (V, S) di awal: V (1), S (2), R (3), T (4), U (5). Giliran ke-2 adalah S.",
      "cite": "Asesmen Hakim • Urutan Wawancara",
      "_homogenVer": 2,
      "_oldAnsHash": "3t2w"
    },
    {
      "id": "aph4_14",
      "q": "<span style=\"display:inline-block;background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Analitis • Peradilan</span><br>Empat jenis perkara (Cerai Talak, Cerai Gugat, Isbat Nikah, Perwalian) masuk ke meja pendaftaran pada pagi hari:<br>• Isbat Nikah didaftar sebelum Perwalian.<br>• Cerai Gugat didaftar paling awal.<br>• Cerai Talak didaftar tepat setelah Isbat Nikah.<br><br>Perkara manakah yang didaftar pada urutan ke-3?",
      "options": [
        "Urutan belum dapat ditentukan",
        "Berkas perkara Cerai Gugat",
        "Berkas perkara Cerai Talak",
        "Berkas jenis perkara Perwalian",
        "Berkas perkara Isbat Nikah"
      ],
      "answer": 2,
      "jawabanBenarTeks": "Berkas perkara Cerai Talak",
      "explanation": "1 = Cerai Gugat. Isbat Nikah < Perwalian dan Cerai Talak tepat setelah Isbat Nikah -> Isbat Nikah (2), Cerai Talak (3), Perwalian (4). Urutan ke-3 = Cerai Talak.",
      "cite": "Asesmen Hakim • Urutan Pendaftaran",
      "_homogenVer": 2,
      "_oldAnsHash": "1dkdfme"
    },
    {
      "id": "aph4_15",
      "q": "<span style=\"display:inline-block;background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Analitis • Peradilan</span><br>Tiga pimpinan (Ketua, Wakil, Panitera) menghadiri 3 kegiatan berbeda (Rakor, Bimtek, Sosialisasi) pada hari yang sama:<br>• Ketua tidak menghadiri Sosialisasi.<br>• Panitera menghadiri Bimtek.<br>• Wakil tidak menghadiri Rakor.<br><br>Kegiatan apakah yang dihadiri oleh Ketua dan Wakil secara berturut-turut?",
      "options": [
        "Ketua Rakor, Wakil Bimtek",
        "Ketua Rakor, Wakil Sosialisasi",
        "Ketua Bimtek, Wakil Sosialisasi",
        "Ketua Bimtek, Wakil Rakor",
        "Ketua Sosialisasi, Wakil Rakor"
      ],
      "answer": 1,
      "jawabanBenarTeks": "Ketua Rakor, Wakil Sosialisasi",
      "explanation": "Panitera = Bimtek. Tersisa Rakor & Sosialisasi. Ketua tidak Sosialisasi -> Ketua = Rakor, Wakil = Sosialisasi.",
      "cite": "Asesmen Pimpinan • Penugasan",
      "_homogenVer": 2,
      "_oldAnsHash": "uwokti"
    },
    {
      "id": "aph4_16",
      "q": "<span style=\"display:inline-block;background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Analitis • Peradilan</span><br>Lima satker (P, Q, R, S, T) dinilai kebersihan dan layanan PTSP-nya:<br>• Skor R lebih tinggi dari P, tetapi lebih rendah dari Q.<br>• Skor T lebih rendah dari P.<br>• Skor S tepat di antara P dan R.<br><br>Satker manakah yang memiliki skor terendah?",
      "options": [
        "P",
        "Q",
        "R",
        "S",
        "T"
      ],
      "answer": 4,
      "jawabanBenarTeks": "T",
      "explanation": "Urutan dari tertinggi: Q > R > S > P > T. Satker dengan skor terendah adalah T.",
      "cite": "Asesmen Pimpinan • Peringkat PTSP",
      "_homogenVer": 2,
      "_oldAnsHash": "3t2x"
    },
    {
      "id": "aph4_17",
      "q": "<span style=\"display:inline-block;background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Analitis • Peradilan</span><br>Dalam sidang keliling, 6 kursi disusun melingkar untuk Ketua Majelis, Anggota 1, Anggota 2, Panitera, Pemohon, dan Saksi:<br>• Ketua Majelis berhadapan dengan Pemohon.<br>• Anggota 1 di sebelah kanan Ketua Majelis.<br>• Anggota 2 di sebelah kiri Ketua Majelis.<br>• Panitera di sebelah kiri Pemohon.<br><br>Di antara siapa sajakah Saksi duduk?",
      "options": [
        "Anggota 2 dan Pemohon",
        "Anggota 1 dan Pemohon",
        "Anggota 1 dan Panitera",
        "Ketua Majelis dan Panitera",
        "Anggota 2 dan Panitera"
      ],
      "answer": 1,
      "jawabanBenarTeks": "Anggota 1 dan Pemohon",
      "explanation": "Searah jarum jam: Ketua (12), Anggota 2 (2), Panitera (4), Pemohon (6), Saksi (8), Anggota 1 (10). Cek: kanan Ketua (menghadap tengah) = arah jam 10 (Anggota 1), kiri Ketua = jam 2 (Anggota 2). Kiri Pemohon (jam 6 menghadap tengah) = arah jam 4 (Panitera). Kursi tersisa jam 8 di antara Pemohon dan Anggota 1!",
      "cite": "Asesmen Hakim • Posisi Melingkar",
      "_homogenVer": 2,
      "_oldAnsHash": "18rd7fk"
    },
    {
      "id": "aph4_18",
      "q": "<span style=\"display:inline-block;background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Analitis • Peradilan</span><br>Sebuah tim pembinaan PTA mengunjungi 4 pengadilan agama (PA-1, PA-2, PA-3, PA-4):<br>• PA-2 dikunjungi setelah PA-4.<br>• PA-1 dikunjungi tepat sebelum PA-3.<br>• PA-4 dikunjungi pada hari pertama.<br><br>Jika PA-2 dikunjungi pada hari terakhir (ke-4), pada hari ke berapakah PA-3 dikunjungi?",
      "options": [
        "Pada kunjungan hari kedua",
        "Pada kunjungan hari pertama",
        "Jadwal belum dapat ditentukan",
        "Pada kunjungan hari keempat",
        "Pada kunjungan hari ketiga"
      ],
      "answer": 4,
      "jawabanBenarTeks": "Pada kunjungan hari ketiga",
      "explanation": "Hari 1 = PA-4, Hari 4 = PA-2. PA-1 tepat sebelum PA-3 -> PA-1 (Hari 2), PA-3 (Hari 3).",
      "cite": "Asesmen Pimpinan • Rute Pembinaan",
      "_homogenVer": 2,
      "_oldAnsHash": "xjs60p"
    },
    {
      "id": "aph4_19",
      "q": "<span style=\"display:inline-block;background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Analitis • Peradilan</span><br>Empat berkas perkara ekonomi syariah (K1, K2, K3, K4) bernilai gugatan berbeda:<br>• Nilai K3 lebih besar dari K1, tetapi lebih kecil dari K2.<br>• Nilai K4 lebih besar dari K2.<br><br>Urutan nilai gugatan dari yang paling kecil ke paling besar adalah...",
      "options": [
        "K1, K3, K2, K4",
        "K3, K1, K2, K4",
        "K1, K2, K3, K4",
        "K1, K3, K4, K2",
        "K4, K2, K3, K1"
      ],
      "answer": 0,
      "jawabanBenarTeks": "K1, K3, K2, K4",
      "explanation": "K1 < K3 < K2 < K4.",
      "cite": "Asesmen Hakim • Perbandingan Nilai",
      "_homogenVer": 2,
      "_oldAnsHash": "1yzxw67"
    },
    {
      "id": "aph4_20",
      "q": "<span style=\"display:inline-block;background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Analitis • Peradilan</span><br>Dari 5 calon mediator (A, B, C, D, E), akan dipilih 3 orang untuk bertugas pada hari Senin:<br>• Jika A dipilih, maka B harus dipilih.<br>• C dan D tidak bisa dipilih bersamaan.<br>• E dipilih hanya jika D tidak dipilih.<br><br>Jika C dipilih dan B TIDAK dipilih, siapakah 3 orang yang bertugas?",
      "options": [
        "Kombinasi mediator terpilih adalah A, C, E",
        "Kombinasi mediator terpilih adalah C, D, E",
        "Kombinasi mediator terpilih adalah B, C, E",
        "Tidak dapat terpilih tiga mediator sesuai syarat",
        "Kombinasi mediator terpilih adalah A, B, C"
      ],
      "answer": 3,
      "jawabanBenarTeks": "Tidak dapat terpilih tiga mediator sesuai syarat",
      "explanation": "B tidak dipilih -> A juga tidak boleh dipilih (kontraposisi A->B). C dipilih -> D tidak boleh dipilih. Tersisa hanya C dan E (2 orang), tidak cukup untuk 3 orang!",
      "cite": "Asesmen Pimpinan • Penugasan Mediator",
      "_homogenVer": 2,
      "_oldAnsHash": "abx9yw"
    },
    {
      "id": "aph4_21",
      "q": "<span style=\"display:inline-block;background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Analitis • Peradilan</span><br>Empat buku himpunan peraturan (H1, H2, H3, H4) diletakkan berjajar di rak perpustakaan hakim:<br>• H4 di ujung paling kanan.<br>• H2 tepat di sebelah kiri H1.<br>• H3 berada di antara H1 dan H4.<br><br>Buku manakah yang berada di posisi paling kiri?",
      "options": [
        "Buku himpunan peraturan H1",
        "Buku himpunan peraturan H2",
        "Buku himpunan peraturan H3",
        "Buku himpunan peraturan H4",
        "Posisi belum dapat ditentukan"
      ],
      "answer": 1,
      "jawabanBenarTeks": "Buku himpunan peraturan H2",
      "explanation": "Urutan dari kiri ke kanan: H2 (1), H1 (2), H3 (3), H4 (4). Paling kiri adalah H2.",
      "cite": "Asesmen Pimpinan MA 2018 • Analitis Rak",
      "_homogenVer": 2,
      "_oldAnsHash": "3hnen"
    },
    {
      "id": "aph4_22",
      "q": "<span style=\"display:inline-block;background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Analitis • Peradilan</span><br>Tiga hakim anggota (X, Y, Z) memiliki spesialisasi berbeda (Waris, Eksyar, Jinayat) dan lama mengabdi berbeda (4, 7, dan 10 tahun):<br>• Hakim spesialis Waris mengabdi lebih lama daripada Y.<br>• Z mengabdi 4 tahun dan bukan spesialis Jinayat.<br>• Y bukan spesialis Waris.<br><br>Berapa tahun lama mengabdi Hakim X dan apa spesialisasinya?",
      "options": [
        "10 tahun, Waris",
        "7 tahun, Jinayat",
        "7 tahun, Eksyar",
        "10 tahun, Jinayat",
        "4 tahun, Eksyar"
      ],
      "answer": 0,
      "jawabanBenarTeks": "10 tahun, Waris",
      "explanation": "Z = 4 tahun (paling singkat) sehingga tidak mungkin mengabdi lebih lama dari Y -> Z bukan Waris. Karena Y juga bukan Waris, maka X = Waris! Spesialis Waris > Y > Z(4 tahun), jadi X = 10 tahun (Waris), Y = 7 tahun (Jinayat), Z = 4 tahun (Eksyar).",
      "cite": "Asesmen Hakim • Matriks Pengabdian",
      "_homogenVer": 2,
      "_oldAnsHash": "126l9co"
    },
    {
      "id": "aph4_23",
      "q": "<span style=\"display:inline-block;background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Analitis • Peradilan</span><br>Lima berkas permohonan (P1, P2, P3, P4, P5) diperiksa kelengkapannya:<br>• P2 selesai sebelum P4, tetapi sesudah P1.<br>• P5 selesai paling awal.<br>• P3 selesai tepat setelah P4.<br><br>Berkas manakah yang selesai pada urutan ke-4?",
      "options": [
        "P1",
        "P2",
        "P3",
        "P4",
        "P5"
      ],
      "answer": 3,
      "jawabanBenarTeks": "P4",
      "explanation": "P5 (1), P1 (2), P2 (3), P4 (4), P3 (5). Urutan ke-4 adalah P4.",
      "cite": "Asesmen Hakim • Urutan Berkas",
      "_homogenVer": 2,
      "_oldAnsHash": "3hnm1"
    },
    {
      "id": "aph4_24",
      "q": "<span style=\"display:inline-block;background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Analitis • Peradilan</span><br>Jadwal piket kebersihan ruang arsip untuk 4 staf (M, N, O, P) dari Senin hingga Kamis:<br>• M piket pada hari Rabu.<br>• N piket lebih dulu daripada O, tetapi sesudah P.<br><br>Jika P piket pada hari Senin, pada hari apakah O piket?",
      "options": [
        "Piket pada hari Selasa",
        "Piket pada hari Kamis",
        "Piket pada hari Senin",
        "Hari Selasa atau Kamis",
        "Piket pada hari Rabu"
      ],
      "answer": 1,
      "jawabanBenarTeks": "Piket pada hari Kamis",
      "explanation": "Senin = P, Rabu = M. N sesudah P dan sebelum O -> N = Selasa, O = Kamis.",
      "cite": "Asesmen Pimpinan • Piket Staf",
      "_homogenVer": 2,
      "_oldAnsHash": "3qz2ai"
    },
    {
      "id": "aph4_25",
      "q": "<span style=\"display:inline-block;background:#eff6ff;color:#1d4ed8;border:1px solid #bfdbfe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Penalaran Analitis • Peradilan</span><br>Seorang panitera menghitung biaya perkara: biaya pendaftaran Rp30.000, biaya proses Rp75.000, dan biaya panggilan 3 kali @Rp50.000. Jika panjar yang disetor Rp350.000, berapa sisa panjar yang harus dikembalikan kepada pihak?",
      "options": [
        "Rp85.000",
        "Rp90.000",
        "Rp95.000",
        "Rp105.000",
        "Rp115.000"
      ],
      "answer": 2,
      "jawabanBenarTeks": "Rp95.000",
      "explanation": "Total terpakai = 30.000 + 75.000 + 150.000 = 255.000. Sisa panjar = 350.000 − 255.000 = Rp95.000.",
      "cite": "Asesmen Hakim • Hitungan Panjar",
      "_homogenVer": 2,
      "_oldAnsHash": "qdoff7"
    },
    {
      "id": "aph4_26",
      "q": "<span style=\"display:inline-block;background:#fef3c7;color:#b45309;border:1px solid #fde68a;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">SJT Integritas & Pimpinan Hakim</span><br>Salah satu pihak yang menang dalam perkara waris datang ke rumah Anda membawa hasil kebun satu karung sebagai \"syukuran tradisional kampung\". Sikap Anda adalah...",
      "options": [
        "Menerima hasil kebun tersebut demi menghormati tradisi warga setempat karena perkara warisnya sudah selesai diputus.",
        "Meminta anggota keluarga di rumah menerima bingkisan kebun tersebut tanpa melibatkan pembicaraan mengenai urusan perkara.",
        "Menerima pemberian hasil kebun tersebut untuk disalurkan seluruhnya kepada panti asuhan atas nama pribadi tamu.",
        "Menolak pemberian tersebut secara santun sambil menjelaskan larangan kode etik hakim menerima pemberian pihak berperkara.",
        "Menyarankan pihak berperkara menitipkan hasil kebun tersebut pada petugas keamanan kantor untuk dibagikan bersama pegawai."
      ],
      "answer": 3,
      "jawabanBenarTeks": "Menolak pemberian tersebut secara santun sambil menjelaskan larangan kode etik hakim menerima pemberian pihak berperkara.",
      "explanation": "Segala bentuk pemberian dari pihak berperkara—termasuk hasil bumi atau bingkisan tradisional—tetap dilarang untuk menjaga marwah dan imparsialitas hakim.",
      "cite": "SJT Integritas Hakim • Budaya Pemberian",
      "_homogenVer": 2,
      "_oldAnsHash": "1879nh1"
    },
    {
      "id": "aph4_27",
      "q": "<span style=\"display:inline-block;background:#fef3c7;color:#b45309;border:1px solid #fde68a;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">SJT Integritas & Pimpinan Hakim</span><br>Anda melihat rekan hakim di ruang sebelah sering menunda pengunggahan putusan ke SIPP sehingga melampaui batas waktu one-day publish. Sebagai sesama hakim/pimpinan, sikap Anda adalah...",
      "options": [
        "Meminta panitera pengganti mengunggah draf sementara putusan belum final agar indikator kinerja aplikasi tetap terjaga.",
        "Menunggu evaluasi berkala dari pengadilan tingkat banding tanpa memberikan teguran langsung kepada rekan sejawat.",
        "Menyerahkan pemantauan keterlambatan unggah putusan tersebut sepenuhnya kepada petugas teknologi informasi dan kepaniteraan muda.",
        "Memaklumi keterlambatan tersebut demi menjaga keharmonisan hubungan sesama hakim karena beban perkara sedang tinggi.",
        "Mengingatkan rekan secara kolegial mengenai kewajiban ketepatan waktu SIPP serta melapor berjenjang apabila terus berulang."
      ],
      "answer": 4,
      "jawabanBenarTeks": "Mengingatkan rekan secara kolegial mengenai kewajiban ketepatan waktu SIPP serta melapor berjenjang apabila terus berulang.",
      "explanation": "Kepedulian pada akuntabilitas satker dan etika kolegial dilakukan dengan teguran santun terlebih dahulu lalu pengawasan berjenjang.",
      "cite": "SJT Pimpinan Pengadilan • Disiplin SIPP",
      "_homogenVer": 2,
      "_oldAnsHash": "vn0t9k"
    },
    {
      "id": "aph4_28",
      "q": "<span style=\"display:inline-block;background:#fef3c7;color:#b45309;border:1px solid #fde68a;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">SJT Integritas & Pimpinan Hakim</span><br>Saat menjadi Ketua Majelis, salah satu pihak mengajukan eksepsi kompetensi absolut bahwa perkara seharusnya diadili di Pengadilan Negeri. Langkah Anda yang paling tepat adalah...",
      "options": [
        "Memeriksa eksepsi kewenangan absolut tersebut secara cermat terlebih dahulu lalu menjatuhkan putusan sesuai hukum acara.",
        "Menangguhkan tanggapan atas eksepsi tersebut sampai seluruh tahapan pembuktian lapangan dan kesimpulan pihak selesai.",
        "Menyarankan pihak penggugat mencabut gugatannya secara sukarela sebelum majelis hakim menyusun pertimbangan hukum resmi.",
        "Melanjutkan pemeriksaan saksi pokok perkara terlebih dahulu agar persidangan berjalan cepat dan hemat biaya.",
        "Meminta bagian kepaniteraan muda hukum menetapkan kewenangan absolut pengadilan sebelum berkas disidangkan kembali minggu depan."
      ],
      "answer": 0,
      "jawabanBenarTeks": "Memeriksa eksepsi kewenangan absolut tersebut secara cermat terlebih dahulu lalu menjatuhkan putusan sesuai hukum acara.",
      "explanation": "Ketelitian prosedural dan kepatuhan pada hukum acara (D & W) menuntut hakim memeriksa kompetensi absolut terlebih dahulu.",
      "cite": "SJT Hakim • Hukum Acara",
      "_homogenVer": 2,
      "_oldAnsHash": "1mdvumt"
    },
    {
      "id": "aph4_29",
      "q": "<span style=\"display:inline-block;background:#fef3c7;color:#b45309;border:1px solid #fde68a;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">SJT Integritas & Pimpinan Hakim</span><br>Dalam asesmen psikotes wawancara, Anda ditanya: \"Bagaimana sikap Anda jika putusan yang Anda yakini benar berdasarkan hukum dan fakta ternyata dikritik keras oleh sekelompok massa di depan pengadilan?\" Jawaban terbaik adalah...",
      "options": [
        "Saya akan mengusulkan peninjauan internal majelis atas amar putusan guna meredakan ketegangan situasi keamanan daerah.",
        "Saya akan meminta pimpinan memindahkan jadwal penugasan sidang saya sementara waktu sampai sorotan publik mereda.",
        "Saya akan memberikan klarifikasi pribadi melalui media massa setempat agar masyarakat memahami alasan hukum putusan.",
        "Saya akan menemui perwakilan massa secara langsung di halaman kantor untuk menjelaskan pertimbangan hukum majelis.",
        "Saya tetap tenang berpegang pada kemandirian hakim serta menyerahkan penjelasan resmi melalui mekanisme kehumasan pengadilan."
      ],
      "answer": 4,
      "jawabanBenarTeks": "Saya tetap tenang berpegang pada kemandirian hakim serta menyerahkan penjelasan resmi melalui mekanisme kehumasan pengadilan.",
      "explanation": "Kemandirian yudisial dan stabilitas emosi (E & R & W) adalah inti karakter hakim yang diuji psikolog.",
      "cite": "SJT Wawancara Psikolog • Tekanan Massa",
      "_homogenVer": 2,
      "_oldAnsHash": "132kx3k"
    },
    {
      "id": "aph4_30",
      "q": "<span style=\"display:inline-block;background:#fef3c7;color:#b45309;border:1px solid #fde68a;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">SJT Integritas & Pimpinan Hakim</span><br>Seorang panitera pengganti datang terlambat 45 menit sehingga sidang pagi tertunda dan para pihak menunggu lama di ruang tunggu. Sebagai Ketua Majelis / Pimpinan, tindakan Anda adalah...",
      "options": [
        "Melanjutkan pembukaan persidangan majelis hakim tanpa kehadiran panitera pengganti agar para pihak tidak menunggu lama.",
        "Menunda seluruh jadwal persidangan pagi tersebut ke pekan berikutnya demi menjaga ketertiban administrasi berkas perkara.",
        "Menunggu kedatangan panitera pengganti yang bersangkutan di ruang hakim agar pencatatan berita acara tetap konsisten.",
        "Menyiapkan panitera pengganti sementara demi kelancaran layanan sidang lalu membina disiplin pegawai secara tertutup.",
        "Memberikan teguran lisan secara tegas di ruang sidang supaya para pihak melihat ketegasan pengawasan pimpinan."
      ],
      "answer": 3,
      "jawabanBenarTeks": "Menyiapkan panitera pengganti sementara demi kelancaran layanan sidang lalu membina disiplin pegawai secara tertutup.",
      "explanation": "Pelayanan publik harus diselamatkan dulu (solutif), lalu pembinaan disiplin dilakukan secara elegan di ruang tertutup (E & P).",
      "cite": "SJT Pimpinan Pengadilan • Disiplin Layanan",
      "_homogenVer": 2,
      "_oldAnsHash": "to4i1p"
    },
    {
      "id": "aph4_31",
      "q": "<span style=\"display:inline-block;background:#fef3c7;color:#b45309;border:1px solid #fde68a;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">SJT Integritas & Pimpinan Hakim</span><br>Anda menemukan bahwa salah satu staf TI memiliki akses admin database namun belum mengganti kata sandi bawaan selama berbulan-bulan. Sebagai pimpinan, sikap Anda adalah...",
      "options": [
        "Memerintahkan pembaruan kata sandi berkala segera serta menerapkan pengaturan hak akses berjenjang dan audit keamanan.",
        "Menunggu jadwal pengawasan teknologi informasi tahunan dari tingkat banding sebelum mengubah pengaturan keamanan basis data.",
        "Mematikan jaringan layanan aplikasi perkara secara menyeluruh selama beberapa hari hingga konsultan keamanan eksternal datang.",
        "Menyerahkan pengelolaan keamanan basis data sepenuhnya kepada kebijakan teknis staf tersebut tanpa pengawasan berkala pimpinan.",
        "Membiarkan konfigurasi kata sandi tersebut sementara waktu selama sistem layanan perkara harian berjalan tanpa gangguan."
      ],
      "answer": 0,
      "jawabanBenarTeks": "Memerintahkan pembaruan kata sandi berkala segera serta menerapkan pengaturan hak akses berjenjang dan audit keamanan.",
      "explanation": "Keamanan data peradilan dan keteraturan sistem (C & D) adalah tanggung jawab pengawasan pimpinan.",
      "cite": "SJT Pimpinan Pengadilan • Keamanan Data",
      "_homogenVer": 2,
      "_oldAnsHash": "1h4fdsq"
    },
    {
      "id": "aph4_32",
      "q": "<span style=\"display:inline-block;background:#fef3c7;color:#b45309;border:1px solid #fde68a;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">SJT Integritas & Pimpinan Hakim</span><br>Dalam pemeriksaan perkara dispensasi kawin, kedua orang tua pemohon tampak memaksa anaknya menikah karena alasan ekonomi, sementara anak terlihat tertekan dan ragu. Sikap hakim adalah...",
      "options": [
        "Mengabulkan permohonan dispensasi kawin segera karena kedua orang tua kandung telah memberikan persetujuan secara resmi.",
        "Menolak permohonan dispensasi kawin seketika pada sidang pertama tanpa mendengarkan keterangan lengkap pihak pemohon.",
        "Menunda pemeriksaan perkara tanpa batas waktu sambil meminta keluarga menyelesaikan permasalahan ekonomi rumah tangga dulu.",
        "Menggali keterangan anak secara nyaman tanpa tekanan serta menilai kesiapan dan kepentingan terbaik bagi anak.",
        "Menyerahkan penilaian kesiapan mental anak sepenuhnya pada kesepakatan musyawarah keluarga besar kedua calon mempelai."
      ],
      "answer": 3,
      "jawabanBenarTeks": "Menggali keterangan anak secara nyaman tanpa tekanan serta menilai kesiapan dan kepentingan terbaik bagi anak.",
      "explanation": "Kepatuhan pada PERMA 5/2019 dan keberpihakan pada kepentingan terbaik anak mencerminkan ketelitian dan empati objektif hakim.",
      "cite": "SJT Hakim • Dispensasi Kawin",
      "_homogenVer": 2,
      "_oldAnsHash": "w3rxuv"
    },
    {
      "id": "aph4_33",
      "q": "<span style=\"display:inline-block;background:#fef3c7;color:#b45309;border:1px solid #fde68a;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">SJT Integritas & Pimpinan Hakim</span><br>Ketika Anda ditugaskan menjadi hakim pengawas bidang keuangan perkara, Anda mendapati selisih pencatatan buku kas bantu panjar perkara sebesar Rp50.000 yang belum direkonsiliasi. Sikap Anda adalah...",
      "options": [
        "Memaklumi selisih pencatatan kas tersebut karena nilainya relatif kecil dan tidak mengganggu operasional layanan sidang.",
        "Menunggu pemeriksaan reguler tim auditor eksternal akhir tahun untuk menelusuri penyebab selisih pencatatan buku kas.",
        "Menelusuri bukti transaksi secara teliti bersama kasir perkara hingga penyebab selisih ditemukan dan direkonsiliasi akurat.",
        "Meminta kasir menyesuaikan angka saldo buku kas bantu secara administratif supaya sesuai dengan laporan bulanan.",
        "Menutup kekurangan selisih kas tersebut menggunakan dana pribadi secara sukarela agar laporan keuangan lekas seimbang."
      ],
      "answer": 2,
      "jawabanBenarTeks": "Menelusuri bukti transaksi secara teliti bersama kasir perkara hingga penyebab selisih ditemukan dan direkonsiliasi akurat.",
      "explanation": "Ketelitian detail (D) dan akuntabilitas keuangan perkara tidak mengenal istilah \"nominal kecil\" dalam pengawasan.",
      "cite": "SJT Hakim Pengawas • Ketelitian Keuangan",
      "_homogenVer": 2,
      "_oldAnsHash": "p2p87b"
    },
    {
      "id": "aph4_34",
      "q": "<span style=\"display:inline-block;background:#fef3c7;color:#b45309;border:1px solid #fde68a;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">SJT Integritas & Pimpinan Hakim</span><br>Seorang jurnalis meminta wawancara eksklusif tentang kehidupan pribadi dan gaya hidup Anda beserta keluarga setelah Anda memutus perkara besar. Sikap Anda adalah...",
      "options": [
        "Menerima sesi wawancara gaya hidup keluarga tersebut dengan syarat materi tayangan diperiksa lebih dulu sebelumnya.",
        "Menerima tawaran wawancara eksklusif tersebut untuk membangun citra positif pribadi hakim di hadapan masyarakat luas.",
        "Mengizinkan peliputan aktivitas keluarga di rumah sepanjang jurnalis tidak menanyakan substansi pertimbangan perkara yang diputus.",
        "Menolak permintaan wawancara pribadi secara santun demi menjaga marwah profesi serta menghindari sorotan publik berlebihan.",
        "Menyarankan jurnalis mengutip unggahan aktivitas keseharian keluarga pada akun media sosial pribadi milik hakim saja."
      ],
      "answer": 3,
      "jawabanBenarTeks": "Menolak permintaan wawancara pribadi secara santun demi menjaga marwah profesi serta menghindari sorotan publik berlebihan.",
      "explanation": "Selaras dengan aspek X rendah pada PAPI Kostick dan KEPPH: hakim bekerja untuk keadilan, bukan panggung popularitas.",
      "cite": "SJT Integritas Hakim • Kerendahan Hati (Aspek X Rendah)",
      "_homogenVer": 2,
      "_oldAnsHash": "1iwla2q"
    },
    {
      "id": "aph4_35",
      "q": "<span style=\"display:inline-block;background:#fef3c7;color:#b45309;border:1px solid #fde68a;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">SJT Integritas & Pimpinan Hakim</span><br>Atasan Anda di tingkat banding secara informal menyarankan agar Anda mempertimbangkan \"keseimbangan sosial\" sehingga tidak perlu terlalu kaku pada aturan formal dalam suatu perkara tertentu. Sikap Anda adalah...",
      "options": [
        "Menyampaikan keberatan secara terbuka melalui forum komunikasi lintas satuan kerja agar menjadi perhatian bersama rekan.",
        "Menunda pembacaan putusan perkara hingga memperoleh petunjuk tertulis meskipun di luar mekanisme hukum acara resmi.",
        "Menghormati atasan secara santun namun tetap memutus perkara secara mandiri berdasarkan hukum dan fakta persidangan.",
        "Mengikuti saran informal atasan tersebut demi menjaga keselarasan hubungan struktural pada lingkungan peradilan tingkat banding.",
        "Meminta arahan lebih rinci dari atasan mengenai rumusan amar putusan yang dinilai paling menjaga stabilitas."
      ],
      "answer": 2,
      "jawabanBenarTeks": "Menghormati atasan secara santun namun tetap memutus perkara secara mandiri berdasarkan hukum dan fakta persidangan.",
      "explanation": "Kemandirian fungsional hakim (independensi internal & eksternal) harus tetap dijaga sambil tetap santun dalam struktur organisasi (F seimbang, W tinggi).",
      "cite": "SJT Integritas Hakim • Independensi Yustisial",
      "_homogenVer": 2,
      "_oldAnsHash": "10rajxp"
    },
    {
      "id": "aph4_36",
      "q": "<span style=\"display:inline-block;background:#f3e8ff;color:#7e22ce;border:1px solid #d8b4fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Verbal Asesmen Pimpinan MA</span><br>Pilihlah kata yang memiliki <b>ejaan BAKU</b> sesuai KBBI:",
      "options": [
        "Triliyun",
        "Teoritis",
        "Aktifitas",
        "Persuasif",
        "Partisifasi"
      ],
      "answer": 3,
      "jawabanBenarTeks": "Persuasif",
      "explanation": "Bentuk bakunya adalah \"persuasif\". Pilihan lain bentuk bakunya: triliun, teoretis, aktivitas, partisipasi.",
      "cite": "Asesmen Pimpinan MA 2018 • Ejaan Kata",
      "_homogenVer": 2,
      "_oldAnsHash": "1t8t9ef"
    },
    {
      "id": "aph4_37",
      "q": "<span style=\"display:inline-block;background:#f3e8ff;color:#7e22ce;border:1px solid #d8b4fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Verbal Asesmen Pimpinan MA</span><br>Tentukan satu kata di bawah ini yang penulisannya <b>TIDAK BAKU</b> menurut KBBI:",
      "options": [
        "Kualitas",
        "Materei",
        "Kuantitas",
        "Telantar",
        "Teknologi"
      ],
      "answer": 1,
      "jawabanBenarTeks": "Materei",
      "explanation": "Menurut KBBI, bentuk baku yang benar adalah \"meterai\" (bukan materei atau materai).",
      "cite": "Asesmen Pimpinan MA 2018 • Ejaan Kata",
      "_homogenVer": 2,
      "_oldAnsHash": "60tbik"
    },
    {
      "id": "aph4_38",
      "q": "<span style=\"display:inline-block;background:#f3e8ff;color:#7e22ce;border:1px solid #d8b4fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Verbal Asesmen Pimpinan MA</span><br>Tentukan satu kata yang <b>BERBEDA KELOMPOK</b> dari keempat kata lainnya pada daftar berikut:",
      "options": [
        "Kamboja",
        "Melati",
        "Lili",
        "Mawar",
        "Jati"
      ],
      "answer": 4,
      "jawabanBenarTeks": "Jati",
      "explanation": "Lili, Melati, Mawar, dan Kamboja adalah nama bunga, sedangkan Jati adalah nama pohon kayu.",
      "cite": "Asesmen Pimpinan MA 2018 • Perbendaharaan Kata",
      "_homogenVer": 2,
      "_oldAnsHash": "yjvpu5"
    },
    {
      "id": "aph4_39",
      "q": "<span style=\"display:inline-block;background:#f3e8ff;color:#7e22ce;border:1px solid #d8b4fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Verbal Asesmen Pimpinan MA</span><br>Pilihlah satu nama wilayah yang <b>TIDAK SEJENIS</b> kelompoknya dengan empat nama lainnya:",
      "options": [
        "Maluku",
        "Banten",
        "Surabaya",
        "Lampung",
        "Bengkulu"
      ],
      "answer": 2,
      "jawabanBenarTeks": "Surabaya",
      "explanation": "Bengkulu, Lampung, Banten, dan Maluku adalah nama provinsi, sedangkan Surabaya adalah nama kota (ibu kota provinsi).",
      "cite": "Asesmen Pimpinan MA 2018 • Perbendaharaan Kata",
      "_homogenVer": 2,
      "_oldAnsHash": "nf3se5"
    },
    {
      "id": "aph4_40",
      "q": "<span style=\"display:inline-block;background:#f3e8ff;color:#7e22ce;border:1px solid #d8b4fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Verbal Asesmen Pimpinan MA</span><br><b>KONVENSI</b> = ... (Sinonim)",
      "options": [
        "Perpindahan",
        "Perundingan",
        "Musyawarah",
        "Ketentuan",
        "Kesepakatan"
      ],
      "answer": 4,
      "jawabanBenarTeks": "Kesepakatan",
      "explanation": "Konvensi berarti permufakatan atau kesepakatan (terutama mengenai adat, tradisi, atau perjanjian internasional).",
      "cite": "Asesmen Pimpinan MA 2018 • Sinonim",
      "_homogenVer": 2,
      "_oldAnsHash": "1etcnfx"
    },
    {
      "id": "aph4_41",
      "q": "<span style=\"display:inline-block;background:#f3e8ff;color:#7e22ce;border:1px solid #d8b4fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Verbal Asesmen Pimpinan MA</span><br><b>KONTINU</b> &gt;&lt; ... (Antonim)",
      "options": [
        "Terputus",
        "Terangkat",
        "Tersebar",
        "Terbagi",
        "Sinambung"
      ],
      "answer": 0,
      "jawabanBenarTeks": "Terputus",
      "explanation": "Kontinu berarti berkesinambungan atau terus-menerus (sinambung). Lawan katanya yang tepat adalah Terputus.",
      "cite": "Asesmen Pimpinan MA 2018 • Antonim",
      "_homogenVer": 2,
      "_oldAnsHash": "vnyr8x"
    },
    {
      "id": "aph4_42",
      "q": "<span style=\"display:inline-block;background:#f3e8ff;color:#7e22ce;border:1px solid #d8b4fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Verbal Asesmen Pimpinan MA</span><br><b>KOLEKTIF</b> &gt;&lt; ... (Antonim)",
      "options": [
        "Komunal",
        "Personal",
        "Individual",
        "Sendiri",
        "Selektif"
      ],
      "answer": 2,
      "jawabanBenarTeks": "Individual",
      "explanation": "Kolektif (bersama-sama/kelompok) berlawanan tepat dengan Individual (perseorangan).",
      "cite": "Asesmen Pimpinan MA 2018 • Antonim",
      "_homogenVer": 2,
      "_oldAnsHash": "r10ssu"
    },
    {
      "id": "aph4_43",
      "q": "<span style=\"display:inline-block;background:#f3e8ff;color:#7e22ce;border:1px solid #d8b4fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Verbal Asesmen Pimpinan MA</span><br><b>BAWANG : SIUNG = ...</b> (Analogi)",
      "options": [
        "Pakaian : Kodi",
        "Kain : Meter",
        "Buku : Lembar",
        "Telur : Butir",
        "Jarak : Kilometer"
      ],
      "answer": 3,
      "jawabanBenarTeks": "Telur : Butir",
      "explanation": "Bawang dihitung dengan satuan alami per unit \"siung\", sebagaimana telur dihitung per \"butir\".",
      "cite": "Asesmen Pimpinan MA 2018 • Analogi",
      "_homogenVer": 2,
      "_oldAnsHash": "3c5epd"
    },
    {
      "id": "aph4_44",
      "q": "<span style=\"display:inline-block;background:#fee2e2;color:#b91c1c;border:1px solid #fecaca;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Numerik & Deret Pimpinan MA</span><br>Lanjutkan deret angka berikut:<br><b>1 &nbsp; 5 &nbsp; 11 &nbsp; 19 &nbsp; 29 &nbsp; ... &nbsp; 55 &nbsp; ...</b>",
      "options": [
        "41 dan 71",
        "40 dan 71",
        "39 dan 69",
        "39 dan 65",
        "35 dan 65"
      ],
      "answer": 0,
      "jawabanBenarTeks": "41 dan 71",
      "explanation": "Selisih bertambah +2 tiap langkah: +4, +6, +8, +10, +12, +14, +16. Maka 29 + 12 = 41, dan 55 + 16 = 71.",
      "cite": "Asesmen Pimpinan MA 2018 • Deret Angka",
      "_homogenVer": 2,
      "_oldAnsHash": "rn5rs5"
    },
    {
      "id": "aph4_45",
      "q": "<span style=\"display:inline-block;background:#fee2e2;color:#b91c1c;border:1px solid #fecaca;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Numerik & Deret Pimpinan MA</span><br>Lanjutkan deret angka berikut:<br><b>4 &nbsp; 6 &nbsp; 8 &nbsp; 18 &nbsp; 16 &nbsp; 54 &nbsp; ...</b>",
      "options": [
        "162",
        "64",
        "150",
        "142",
        "32"
      ],
      "answer": 4,
      "jawabanBenarTeks": "32",
      "explanation": "Dua deret selang-seling: suku ganjil (4, 8, 16, ... -> ×2) sehingga berikutnya 16 × 2 = 32. (Suku genap: 6, 18, 54 -> ×3).",
      "cite": "Asesmen Pimpinan MA 2018 • Deret Angka",
      "_homogenVer": 2,
      "_oldAnsHash": "3hmve"
    },
    {
      "id": "aph4_46",
      "q": "<span style=\"display:inline-block;background:#fee2e2;color:#b91c1c;border:1px solid #fecaca;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Numerik & Deret Pimpinan MA</span><br>Lanjutkan deret huruf berikut:<br><b>G &nbsp; H &nbsp; K &nbsp; L &nbsp; O &nbsp; ... &nbsp; ... &nbsp; T</b>",
      "options": [
        "G dan Y",
        "P dan S",
        "J dan K",
        "K dan L",
        "P dan Y"
      ],
      "answer": 1,
      "jawabanBenarTeks": "P dan S",
      "explanation": "Pasangan berurutan melompati 2 huruf: (G,H) lewati I,J -> (K,L) lewati M,N -> (O,P) lewati Q,R -> (S,T). Jadi isinya P dan S.",
      "cite": "Asesmen Pimpinan MA 2018 • Deret Huruf",
      "_homogenVer": 2,
      "_oldAnsHash": "rpmul7"
    },
    {
      "id": "aph4_47",
      "q": "<span style=\"display:inline-block;background:#fee2e2;color:#b91c1c;border:1px solid #fecaca;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Numerik & Deret Pimpinan MA</span><br>Sebuah truk ekspedisi pengadilan menempuh jarak 120 km pada jam pertama, 60 km pada jam kedua, 30 km pada jam ketiga, dan seterusnya turun menjadi setengahnya setiap jam. Jika terus melaju, berapa jarak maksimal yang dapat ditempuh truk tersebut?",
      "options": [
        "235 km",
        "242,5 km",
        "360 km",
        "240 km",
        "260 km"
      ],
      "answer": 3,
      "jawabanBenarTeks": "240 km",
      "explanation": "Deret geometri tak hingga: S∞ = a / (1 − r) = 120 / (1 − 0,5) = 240 km.",
      "cite": "Asesmen Pimpinan MA 2018 • Deret Tak Hingga",
      "_homogenVer": 2,
      "_oldAnsHash": "zlecc3"
    },
    {
      "id": "aph4_48",
      "q": "<span style=\"display:inline-block;background:#fee2e2;color:#b91c1c;border:1px solid #fecaca;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Numerik & Deret Pimpinan MA</span><br>Sebuah penelitian pada tahun 2014 menemukan naskah kuno berumur 4 abad 9 dekade 7 windu 4 tahun. Pada tahun berapakah naskah tersebut dibuat?",
      "options": [
        "1.464",
        "1.472",
        "1.460",
        "1.477",
        "1.455"
      ],
      "answer": 0,
      "jawabanBenarTeks": "1.464",
      "explanation": "4 abad (400) + 9 dekade (90) + 7 windu (56) + 4 = 550 tahun. Tahun dibuat = 2014 − 550 = 1464.",
      "cite": "Asesmen Pimpinan MA 2018 • Satuan Waktu",
      "_homogenVer": 2,
      "_oldAnsHash": "37hj8i"
    },
    {
      "id": "aph4_49",
      "q": "<span style=\"display:inline-block;background:#fee2e2;color:#b91c1c;border:1px solid #fecaca;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Numerik & Deret Pimpinan MA</span><br>Luas persegi P adalah 36 cm². Jika keliling persegi Q adalah 4/3 kali keliling persegi P, maka luas persegi Q adalah...",
      "options": [
        "81 cm²",
        "64 cm²",
        "121 cm²",
        "49 cm²",
        "144 cm²"
      ],
      "answer": 1,
      "jawabanBenarTeks": "64 cm²",
      "explanation": "Sisi P = √36 = 6 cm, Keliling P = 24 cm. Keliling Q = (4/3) × 24 = 32 cm -> Sisi Q = 8 cm -> Luas Q = 8² = 64 cm².",
      "cite": "Asesmen Pimpinan MA 2018 • Geometri",
      "_homogenVer": 2,
      "_oldAnsHash": "126atbl"
    },
    {
      "id": "aph4_50",
      "q": "<span style=\"display:inline-block;background:#fee2e2;color:#b91c1c;border:1px solid #fecaca;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Numerik & Deret Pimpinan MA</span><br><b>[Tes Hafalan Cepat IST]</b> BUNGA (Soka–Larat–Flamboyan–Yasmin–Dahlia), PERKAKAS (Wajan–Jarum–Kikir–Cangkul–Palu), BURUNG (Itik–Elang–Walet–Tekukur–Nuri), KESENIAN (Quintet–Arca–Opera–Gamelan–Ukiran), BINATANG (Musang–Rusa–Beruang–Zebra–Harimau).<br><br>Kata yang mempunyai huruf permulaan <b>-F-</b> termasuk kelompok...",
      "options": [
        "Binatang",
        "Perkakas",
        "Burung",
        "Kesenian",
        "Bunga"
      ],
      "answer": 4,
      "jawabanBenarTeks": "Bunga",
      "explanation": "Kata berawalan huruf F adalah \"Flamboyan\", yang termasuk kelompok BUNGA.",
      "cite": "Asesmen Pimpinan MA 2018 • Tes Hafalan",
      "_homogenVer": 2,
      "_oldAnsHash": "3l1q36"
    }
  ],
  "modul_asesmen_pimpinan_5": [
    {
      "id": "aph5_01",
      "q": "<span style=\"display:inline-block;background:#eef2ff;color:#3730a3;border:1px solid #c7d2fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Figural Matriks 3×3 Visual</span><br><div style=\"text-align:center;margin:10px 0;\"><svg width=\"214\" height=\"214\" viewBox=\"0 0 210 210\" style=\"background:#ffffff;border:2px solid #1e293b;border-radius:8px;box-shadow:0 3px 10px rgba(0,0,0,0.08);\"><g transform=\"translate(0,0)\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">X</text></g><g transform=\"translate(70,0)\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">Y</text></g><g transform=\"translate(140,0)\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">Z</text></g><g transform=\"translate(0,70)\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">Y</text></g><g transform=\"translate(70,70)\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">Z</text></g><g transform=\"translate(140,70)\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">X</text></g><g transform=\"translate(0,140)\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">Z</text></g><g transform=\"translate(70,140)\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">X</text></g><rect x=\"146\" y=\"146\" width=\"58\" height=\"58\" fill=\"#f8fafc\" stroke=\"#64748b\" stroke-width=\"2\" stroke-dasharray=\"5,4\" rx=\"6\"/><text x=\"175\" y=\"183\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"800\" fill=\"#475569\">?</text></svg></div><div style=\"font-weight:700;color:#1e293b;\">Pilih gambar yang paling tepat melengkapi kotak tanda tanya (?):</div>",
      "options": [
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">X</text></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">Y</text></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">Z</text></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">XY</text></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">XZ</text></svg>"
      ],
      "answer": 1,
      "jawabanBenarTeks": "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">Y</text></svg>",
      "explanation": "Setiap baris dan kolom memuat X, Y, dan Z tepat satu kali (Latin Square). Baris 3 sudah ada Z dan X, maka kotak terakhir adalah Y.",
      "cite": "Asesmen Pimpinan MA 2018 • Figural No. 1",
      "_homogenVer": 2,
      "_oldAnsHash": "vgc7nj"
    },
    {
      "id": "aph5_02",
      "q": "<span style=\"display:inline-block;background:#eef2ff;color:#3730a3;border:1px solid #c7d2fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Figural Matriks 3×3 Visual</span><br><div style=\"text-align:center;margin:10px 0;\"><svg width=\"214\" height=\"214\" viewBox=\"0 0 210 210\" style=\"background:#ffffff;border:2px solid #1e293b;border-radius:8px;box-shadow:0 3px 10px rgba(0,0,0,0.08);\"><g transform=\"translate(0,0)\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"21\" y1=\"26\" x2=\"49\" y2=\"26\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><line x1=\"17\" y1=\"35\" x2=\"53\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><line x1=\"21\" y1=\"44\" x2=\"49\" y2=\"44\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><line x1=\"26\" y1=\"18\" x2=\"26\" y2=\"52\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><line x1=\"44\" y1=\"18\" x2=\"44\" y2=\"52\" stroke=\"#0f172a\" stroke-width=\"1.5\"/></g><g transform=\"translate(70,0)\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#0f172a\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(140,0)\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(0,70)\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#0f172a\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(70,70)\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(140,70)\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"21\" y1=\"26\" x2=\"49\" y2=\"26\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><line x1=\"17\" y1=\"35\" x2=\"53\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><line x1=\"21\" y1=\"44\" x2=\"49\" y2=\"44\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><line x1=\"26\" y1=\"18\" x2=\"26\" y2=\"52\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><line x1=\"44\" y1=\"18\" x2=\"44\" y2=\"52\" stroke=\"#0f172a\" stroke-width=\"1.5\"/></g><g transform=\"translate(0,140)\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(70,140)\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"21\" y1=\"26\" x2=\"49\" y2=\"26\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><line x1=\"17\" y1=\"35\" x2=\"53\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><line x1=\"21\" y1=\"44\" x2=\"49\" y2=\"44\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><line x1=\"26\" y1=\"18\" x2=\"26\" y2=\"52\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><line x1=\"44\" y1=\"18\" x2=\"44\" y2=\"52\" stroke=\"#0f172a\" stroke-width=\"1.5\"/></g><rect x=\"146\" y=\"146\" width=\"58\" height=\"58\" fill=\"#f8fafc\" stroke=\"#64748b\" stroke-width=\"2\" stroke-dasharray=\"5,4\" rx=\"6\"/><text x=\"175\" y=\"183\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"800\" fill=\"#475569\">?</text></svg></div><div style=\"font-weight:700;color:#1e293b;\">Pilih gambar yang paling tepat melengkapi kotak tanda tanya (?):</div>",
      "options": [
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#0f172a\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"15\" x2=\"35\" y2=\"55\" stroke=\"#0f172a\" stroke-width=\"3\"/><line x1=\"15\" y1=\"35\" x2=\"55\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"3\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"21\" y1=\"26\" x2=\"49\" y2=\"26\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><line x1=\"17\" y1=\"35\" x2=\"53\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><line x1=\"21\" y1=\"44\" x2=\"49\" y2=\"44\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><line x1=\"26\" y1=\"18\" x2=\"26\" y2=\"52\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"1.5\"/><line x1=\"44\" y1=\"18\" x2=\"44\" y2=\"52\" stroke=\"#0f172a\" stroke-width=\"1.5\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"21\" y1=\"26\" x2=\"49\" y2=\"26\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><line x1=\"17\" y1=\"35\" x2=\"53\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><line x1=\"21\" y1=\"44\" x2=\"49\" y2=\"44\" stroke=\"#0f172a\" stroke-width=\"1.8\"/></svg>"
      ],
      "answer": 0,
      "jawabanBenarTeks": "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#0f172a\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
      "explanation": "Setiap baris memuat 3 jenis lingkaran (arsir grid, hitam penuh, putih polos). Baris 3 sudah punya putih dan grid, maka jawabannya lingkaran hitam penuh.",
      "cite": "Asesmen Pimpinan MA 2018 • Figural No. 2",
      "_homogenVer": 2,
      "_oldAnsHash": "p69k3g"
    },
    {
      "id": "aph5_03",
      "q": "<span style=\"display:inline-block;background:#eef2ff;color:#3730a3;border:1px solid #c7d2fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Figural Matriks 3×3 Visual</span><br><div style=\"text-align:center;margin:10px 0;\"><svg width=\"214\" height=\"214\" viewBox=\"0 0 210 210\" style=\"background:#ffffff;border:2px solid #1e293b;border-radius:8px;box-shadow:0 3px 10px rgba(0,0,0,0.08);\"><g transform=\"translate(0,0)\"><line x1=\"35\" y1=\"15\" x2=\"35\" y2=\"55\" stroke=\"#0f172a\" stroke-width=\"3\"/><line x1=\"15\" y1=\"35\" x2=\"55\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"3\"/></g><g transform=\"translate(70,0)\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(140,0)\"><line x1=\"17\" y1=\"17\" x2=\"53\" y2=\"53\" stroke=\"#0f172a\" stroke-width=\"3\"/><line x1=\"53\" y1=\"17\" x2=\"17\" y2=\"53\" stroke=\"#0f172a\" stroke-width=\"3\"/></g><g transform=\"translate(0,70)\"><line x1=\"17\" y1=\"17\" x2=\"53\" y2=\"53\" stroke=\"#0f172a\" stroke-width=\"3\"/><line x1=\"53\" y1=\"17\" x2=\"17\" y2=\"53\" stroke=\"#0f172a\" stroke-width=\"3\"/></g><g transform=\"translate(70,70)\"><line x1=\"35\" y1=\"15\" x2=\"35\" y2=\"55\" stroke=\"#0f172a\" stroke-width=\"3\"/><line x1=\"15\" y1=\"35\" x2=\"55\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"3\"/></g><g transform=\"translate(140,70)\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(0,140)\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(70,140)\"><line x1=\"17\" y1=\"17\" x2=\"53\" y2=\"53\" stroke=\"#0f172a\" stroke-width=\"3\"/><line x1=\"53\" y1=\"17\" x2=\"17\" y2=\"53\" stroke=\"#0f172a\" stroke-width=\"3\"/></g><rect x=\"146\" y=\"146\" width=\"58\" height=\"58\" fill=\"#f8fafc\" stroke=\"#64748b\" stroke-width=\"2\" stroke-dasharray=\"5,4\" rx=\"6\"/><text x=\"175\" y=\"183\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"800\" fill=\"#475569\">?</text></svg></div><div style=\"font-weight:700;color:#1e293b;\">Pilih gambar yang paling tepat melengkapi kotak tanda tanya (?):</div>",
      "options": [
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><line x1=\"17\" y1=\"17\" x2=\"53\" y2=\"53\" stroke=\"#0f172a\" stroke-width=\"3\"/><line x1=\"53\" y1=\"17\" x2=\"17\" y2=\"53\" stroke=\"#0f172a\" stroke-width=\"3\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><line x1=\"35\" y1=\"15\" x2=\"35\" y2=\"55\" stroke=\"#0f172a\" stroke-width=\"3\"/><line x1=\"15\" y1=\"35\" x2=\"55\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"3\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"15\" x2=\"35\" y2=\"55\" stroke=\"#0f172a\" stroke-width=\"3\"/><line x1=\"15\" y1=\"35\" x2=\"55\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"3\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"17\" y1=\"17\" x2=\"53\" y2=\"53\" stroke=\"#0f172a\" stroke-width=\"3\"/><line x1=\"53\" y1=\"17\" x2=\"17\" y2=\"53\" stroke=\"#0f172a\" stroke-width=\"3\"/></svg>"
      ],
      "answer": 2,
      "jawabanBenarTeks": "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><line x1=\"35\" y1=\"15\" x2=\"35\" y2=\"55\" stroke=\"#0f172a\" stroke-width=\"3\"/><line x1=\"15\" y1=\"35\" x2=\"55\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"3\"/></svg>",
      "explanation": "Setiap baris memuat simbol (+), (○), dan (×). Baris 3 sudah ada (○) dan (×), maka yang kurang adalah (+).",
      "cite": "Asesmen Pimpinan MA 2018 • Figural No. 3",
      "_homogenVer": 2,
      "_oldAnsHash": "15o7xml"
    },
    {
      "id": "aph5_04",
      "q": "<span style=\"display:inline-block;background:#eef2ff;color:#3730a3;border:1px solid #c7d2fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Figural Matriks 3×3 Visual</span><br><div style=\"text-align:center;margin:10px 0;\"><svg width=\"214\" height=\"214\" viewBox=\"0 0 210 210\" style=\"background:#ffffff;border:2px solid #1e293b;border-radius:8px;box-shadow:0 3px 10px rgba(0,0,0,0.08);\"><g transform=\"translate(0,0)\"><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></g><g transform=\"translate(70,0)\"><line x1=\"16\" y1=\"30\" x2=\"54\" y2=\"30\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"16\" y1=\"40\" x2=\"54\" y2=\"40\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></g><g transform=\"translate(140,0)\"><line x1=\"9\" y1=\"18\" x2=\"43\" y2=\"52\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"18\" y1=\"18\" x2=\"52\" y2=\"52\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"27\" y1=\"18\" x2=\"61\" y2=\"52\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></g><g transform=\"translate(0,70)\"><line x1=\"13.5\" y1=\"18\" x2=\"47.5\" y2=\"52\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"22.5\" y1=\"18\" x2=\"56.5\" y2=\"52\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></g><g transform=\"translate(70,70)\"><line x1=\"25\" y1=\"16\" x2=\"25\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"45\" y1=\"16\" x2=\"45\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></g><g transform=\"translate(140,70)\"><line x1=\"16\" y1=\"35\" x2=\"54\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></g><g transform=\"translate(0,140)\"><line x1=\"16\" y1=\"25\" x2=\"54\" y2=\"25\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"16\" y1=\"35\" x2=\"54\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"16\" y1=\"45\" x2=\"54\" y2=\"45\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></g><g transform=\"translate(70,140)\"><line x1=\"18\" y1=\"18\" x2=\"52\" y2=\"52\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></g><rect x=\"146\" y=\"146\" width=\"58\" height=\"58\" fill=\"#f8fafc\" stroke=\"#64748b\" stroke-width=\"2\" stroke-dasharray=\"5,4\" rx=\"6\"/><text x=\"175\" y=\"183\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"800\" fill=\"#475569\">?</text></svg></div><div style=\"font-weight:700;color:#1e293b;\">Pilih gambar yang paling tepat melengkapi kotak tanda tanya (?):</div>",
      "options": [
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><line x1=\"25\" y1=\"16\" x2=\"25\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"45\" y1=\"16\" x2=\"45\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><line x1=\"16\" y1=\"25\" x2=\"54\" y2=\"25\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"16\" y1=\"35\" x2=\"54\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"16\" y1=\"45\" x2=\"54\" y2=\"45\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><line x1=\"16\" y1=\"30\" x2=\"54\" y2=\"30\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"16\" y1=\"40\" x2=\"54\" y2=\"40\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><line x1=\"30\" y1=\"16\" x2=\"30\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"40\" y1=\"16\" x2=\"40\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><line x1=\"13.5\" y1=\"18\" x2=\"47.5\" y2=\"52\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"22.5\" y1=\"18\" x2=\"56.5\" y2=\"52\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></svg>"
      ],
      "answer": 3,
      "jawabanBenarTeks": "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><line x1=\"30\" y1=\"16\" x2=\"30\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"40\" y1=\"16\" x2=\"40\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></svg>",
      "explanation": "Setiap baris memuat jumlah 1, 2, dan 3 garis serta 3 arah (vertikal, horizontal, miring). Baris 3 punya 3 horizontal dan 1 miring, maka kurang 2 vertikal.",
      "cite": "Asesmen Pimpinan MA 2018 • Figural No. 4",
      "_homogenVer": 2,
      "_oldAnsHash": "1svwlx"
    },
    {
      "id": "aph5_05",
      "q": "<span style=\"display:inline-block;background:#eef2ff;color:#3730a3;border:1px solid #c7d2fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Figural Matriks 3×3 Visual</span><br><div style=\"text-align:center;margin:10px 0;\"><svg width=\"214\" height=\"214\" viewBox=\"0 0 210 210\" style=\"background:#ffffff;border:2px solid #1e293b;border-radius:8px;box-shadow:0 3px 10px rgba(0,0,0,0.08);\"><g transform=\"translate(0,0)\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">1</text></g><g transform=\"translate(70,0)\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">2</text></g><g transform=\"translate(140,0)\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">3</text></g><g transform=\"translate(0,70)\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">2</text></g><g transform=\"translate(70,70)\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">4</text></g><g transform=\"translate(140,70)\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">6</text></g><g transform=\"translate(0,140)\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">3</text></g><g transform=\"translate(70,140)\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">6</text></g><rect x=\"146\" y=\"146\" width=\"58\" height=\"58\" fill=\"#f8fafc\" stroke=\"#64748b\" stroke-width=\"2\" stroke-dasharray=\"5,4\" rx=\"6\"/><text x=\"175\" y=\"183\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"800\" fill=\"#475569\">?</text></svg></div><div style=\"font-weight:700;color:#1e293b;\">Pilih angka yang paling tepat melengkapi kotak tanda tanya (?):</div>",
      "options": [
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">8</text></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">12</text></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">9</text></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">11</text></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">7</text></svg>"
      ],
      "answer": 2,
      "jawabanBenarTeks": "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">9</text></svg>",
      "explanation": "Pola kelipatan: Baris 1 (1, 2, 3), Baris 2 (2, 4, 6), Baris 3 (3, 6, 9) — atau Kolom 1 + Kolom 2 = Kolom 3 (3 + 6 = 9).",
      "cite": "Asesmen Pimpinan MA 2018 • Figural No. 5",
      "_homogenVer": 2,
      "_oldAnsHash": "2l8bkv"
    },
    {
      "id": "aph5_06",
      "q": "<span style=\"display:inline-block;background:#eef2ff;color:#3730a3;border:1px solid #c7d2fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Figural Matriks 3×3 Visual</span><br><div style=\"text-align:center;margin:10px 0;\"><svg width=\"214\" height=\"214\" viewBox=\"0 0 210 210\" style=\"background:#ffffff;border:2px solid #1e293b;border-radius:8px;box-shadow:0 3px 10px rgba(0,0,0,0.08);\"><g transform=\"translate(0,0)\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(70,0)\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"15\" x2=\"35\" y2=\"55\" stroke=\"#0f172a\" stroke-width=\"3\"/><line x1=\"15\" y1=\"35\" x2=\"55\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"3\"/></g><g transform=\"translate(140,0)\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"16\" y1=\"35\" x2=\"54\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"2\"/><rect x=\"35\" y=\"16\" width=\"19\" height=\"19\" fill=\"#0f172a\"/></g><g transform=\"translate(0,70)\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#0f172a\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(70,70)\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><circle cx=\"35\" cy=\"35\" r=\"4.5\" fill=\"#0f172a\"/></g><g transform=\"translate(140,70)\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><rect x=\"16\" y=\"16\" width=\"19\" height=\"38\" fill=\"#0f172a\"/><circle cx=\"44\" cy=\"35\" r=\"4\" fill=\"#0f172a\"/></g><g transform=\"translate(0,140)\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><rect x=\"16\" y=\"35\" width=\"38\" height=\"19\" fill=\"#0f172a\"/></g><g transform=\"translate(70,140)\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"44\" cy=\"44\" r=\"4\" fill=\"#0f172a\"/></g><rect x=\"146\" y=\"146\" width=\"58\" height=\"58\" fill=\"#f8fafc\" stroke=\"#64748b\" stroke-width=\"2\" stroke-dasharray=\"5,4\" rx=\"6\"/><text x=\"175\" y=\"183\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"800\" fill=\"#475569\">?</text></svg></div><div style=\"font-weight:700;color:#1e293b;\">Pilih gambar yang paling tepat melengkapi kotak tanda tanya (?):</div>",
      "options": [
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#0f172a\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><circle cx=\"35\" cy=\"45\" r=\"4\" fill=\"#ffffff\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><rect x=\"16\" y=\"16\" width=\"19\" height=\"38\" fill=\"#0f172a\"/><rect x=\"35\" y=\"16\" width=\"19\" height=\"19\" fill=\"#0f172a\"/><circle cx=\"44\" cy=\"44\" r=\"4\" fill=\"#0f172a\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><rect x=\"16\" y=\"16\" width=\"19\" height=\"19\" fill=\"#0f172a\"/><circle cx=\"44\" cy=\"44\" r=\"4\" fill=\"#0f172a\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"16\" y1=\"35\" x2=\"54\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"44\" cy=\"44\" r=\"4\" fill=\"#0f172a\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><rect x=\"16\" y=\"35\" width=\"38\" height=\"19\" fill=\"#0f172a\"/><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"44\" cy=\"25\" r=\"4\" fill=\"#0f172a\"/></svg>"
      ],
      "answer": 4,
      "jawabanBenarTeks": "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><rect x=\"16\" y=\"35\" width=\"38\" height=\"19\" fill=\"#0f172a\"/><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2\"/><circle cx=\"44\" cy=\"25\" r=\"4\" fill=\"#0f172a\"/></svg>",
      "explanation": "Kolom 3 adalah penggabungan elemen Kolom 1 dan Kolom 2: alas bawah hitam (dari kolom 1) + garis vertikal & titik (dari kolom 2).",
      "cite": "Asesmen Pimpinan MA 2018 • Figural No. 6",
      "_homogenVer": 2,
      "_oldAnsHash": "zmjesk"
    },
    {
      "id": "aph5_07",
      "q": "<span style=\"display:inline-block;background:#eef2ff;color:#3730a3;border:1px solid #c7d2fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Figural Matriks 3×3 Visual</span><br><div style=\"text-align:center;margin:10px 0;\"><svg width=\"214\" height=\"214\" viewBox=\"0 0 210 210\" style=\"background:#ffffff;border:2px solid #1e293b;border-radius:8px;box-shadow:0 3px 10px rgba(0,0,0,0.08);\"><g transform=\"translate(0,0)\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><g transform=\"rotate(0 35 35)\"><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"35\" y1=\"35\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3.5\"/><circle cx=\"35\" cy=\"35\" r=\"4\" fill=\"#0f172a\"/></g></g><g transform=\"translate(70,0)\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><g transform=\"rotate(90 35 35)\"><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"35\" y1=\"35\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3.5\"/><circle cx=\"35\" cy=\"35\" r=\"4\" fill=\"#0f172a\"/></g></g><g transform=\"translate(140,0)\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><g transform=\"rotate(180 35 35)\"><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"35\" y1=\"35\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3.5\"/><circle cx=\"35\" cy=\"35\" r=\"4\" fill=\"#0f172a\"/></g></g><g transform=\"translate(0,70)\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><g transform=\"rotate(90 35 35)\"><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"35\" y1=\"35\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3.5\"/><circle cx=\"35\" cy=\"35\" r=\"4\" fill=\"#0f172a\"/></g></g><g transform=\"translate(70,70)\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><g transform=\"rotate(180 35 35)\"><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"35\" y1=\"35\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3.5\"/><circle cx=\"35\" cy=\"35\" r=\"4\" fill=\"#0f172a\"/></g></g><g transform=\"translate(140,70)\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><g transform=\"rotate(270 35 35)\"><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"35\" y1=\"35\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3.5\"/><circle cx=\"35\" cy=\"35\" r=\"4\" fill=\"#0f172a\"/></g></g><g transform=\"translate(0,140)\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><g transform=\"rotate(180 35 35)\"><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"35\" y1=\"35\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3.5\"/><circle cx=\"35\" cy=\"35\" r=\"4\" fill=\"#0f172a\"/></g></g><g transform=\"translate(70,140)\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><g transform=\"rotate(270 35 35)\"><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"35\" y1=\"35\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3.5\"/><circle cx=\"35\" cy=\"35\" r=\"4\" fill=\"#0f172a\"/></g></g><rect x=\"146\" y=\"146\" width=\"58\" height=\"58\" fill=\"#f8fafc\" stroke=\"#64748b\" stroke-width=\"2\" stroke-dasharray=\"5,4\" rx=\"6\"/><text x=\"175\" y=\"183\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"800\" fill=\"#475569\">?</text></svg></div><div style=\"font-weight:700;color:#1e293b;\">Pilih gambar yang paling tepat melengkapi kotak tanda tanya (?):</div>",
      "options": [
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><g transform=\"rotate(0 35 35)\"><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"35\" y1=\"35\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3.5\"/><circle cx=\"35\" cy=\"35\" r=\"4\" fill=\"#0f172a\"/></g></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><g transform=\"rotate(90 35 35)\"><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"35\" y1=\"35\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3.5\"/><circle cx=\"35\" cy=\"35\" r=\"4\" fill=\"#0f172a\"/></g></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><g transform=\"rotate(180 35 35)\"><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"35\" y1=\"35\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3.5\"/><circle cx=\"35\" cy=\"35\" r=\"4\" fill=\"#0f172a\"/></g></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><g transform=\"rotate(45 35 35)\"><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"35\" y1=\"35\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3.5\"/><circle cx=\"35\" cy=\"35\" r=\"4\" fill=\"#0f172a\"/></g></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><g transform=\"rotate(270 35 35)\"><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"35\" y1=\"35\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3.5\"/><circle cx=\"35\" cy=\"35\" r=\"4\" fill=\"#0f172a\"/></g></svg>"
      ],
      "answer": 0,
      "jawabanBenarTeks": "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><g transform=\"rotate(0 35 35)\"><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"35\" y1=\"35\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3.5\"/><circle cx=\"35\" cy=\"35\" r=\"4\" fill=\"#0f172a\"/></g></svg>",
      "explanation": "Jarum berputar searah jarum jam sebesar 90° setiap langkah ke kanan/bawah. Dari posisi kiri (270°) + 90° = atas (0°).",
      "cite": "Asesmen Pimpinan MA 2018 • Figural No. 7",
      "_homogenVer": 2,
      "_oldAnsHash": "fi3n1p"
    },
    {
      "id": "aph5_08",
      "q": "<span style=\"display:inline-block;background:#eef2ff;color:#3730a3;border:1px solid #c7d2fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Figural Matriks 3×3 Visual</span><br><div style=\"text-align:center;margin:10px 0;\"><svg width=\"214\" height=\"214\" viewBox=\"0 0 210 210\" style=\"background:#ffffff;border:2px solid #1e293b;border-radius:8px;box-shadow:0 3px 10px rgba(0,0,0,0.08);\"><g transform=\"translate(0,0)\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(70,0)\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(140,0)\"><line x1=\"35\" y1=\"15\" x2=\"35\" y2=\"55\" stroke=\"#0f172a\" stroke-width=\"3\"/><line x1=\"15\" y1=\"35\" x2=\"55\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"3\"/></g><g transform=\"translate(0,70)\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(70,70)\"><line x1=\"35\" y1=\"15\" x2=\"35\" y2=\"55\" stroke=\"#0f172a\" stroke-width=\"3\"/><line x1=\"15\" y1=\"35\" x2=\"55\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"3\"/></g><g transform=\"translate(140,70)\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(0,140)\"><line x1=\"35\" y1=\"15\" x2=\"35\" y2=\"55\" stroke=\"#0f172a\" stroke-width=\"3\"/><line x1=\"15\" y1=\"35\" x2=\"55\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"3\"/></g><g transform=\"translate(70,140)\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><rect x=\"146\" y=\"146\" width=\"58\" height=\"58\" fill=\"#f8fafc\" stroke=\"#64748b\" stroke-width=\"2\" stroke-dasharray=\"5,4\" rx=\"6\"/><text x=\"175\" y=\"183\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"800\" fill=\"#475569\">?</text></svg></div><div style=\"font-weight:700;color:#1e293b;\">Pilih gambar yang paling tepat melengkapi kotak tanda tanya (?):</div>",
      "options": [
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"15\" x2=\"35\" y2=\"55\" stroke=\"#0f172a\" stroke-width=\"3\"/><line x1=\"15\" y1=\"35\" x2=\"55\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"3\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#0f172a\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"15\" x2=\"35\" y2=\"55\" stroke=\"#0f172a\" stroke-width=\"3\"/><line x1=\"15\" y1=\"35\" x2=\"55\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"3\"/></svg>"
      ],
      "answer": 1,
      "jawabanBenarTeks": "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
      "explanation": "Setiap baris dan kolom memuat kotak, lingkaran, dan tanda (+). Baris 3 punya (+) dan kotak, maka yang kurang adalah lingkaran kosong.",
      "cite": "Asesmen Pimpinan MA 2018 • Figural No. 8",
      "_homogenVer": 2,
      "_oldAnsHash": "1pd1yfs"
    },
    {
      "id": "aph5_09",
      "q": "<span style=\"display:inline-block;background:#eef2ff;color:#3730a3;border:1px solid #c7d2fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Figural Matriks 3×3 Visual</span><br><div style=\"text-align:center;margin:10px 0;\"><svg width=\"214\" height=\"214\" viewBox=\"0 0 210 210\" style=\"background:#ffffff;border:2px solid #1e293b;border-radius:8px;box-shadow:0 3px 10px rgba(0,0,0,0.08);\"><g transform=\"translate(0,0)\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(70,0)\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"5\" x2=\"35\" y2=\"13\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><line x1=\"31\" y1=\"9\" x2=\"39\" y2=\"9\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></g><g transform=\"translate(140,0)\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><circle cx=\"35\" cy=\"35\" r=\"4.5\" fill=\"#0f172a\"/></g><g transform=\"translate(0,70)\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><circle cx=\"35\" cy=\"35\" r=\"4.5\" fill=\"#0f172a\"/></g><g transform=\"translate(70,70)\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(140,70)\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"5\" x2=\"35\" y2=\"13\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><line x1=\"31\" y1=\"9\" x2=\"39\" y2=\"9\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></g><g transform=\"translate(0,140)\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"5\" x2=\"35\" y2=\"13\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><line x1=\"31\" y1=\"9\" x2=\"39\" y2=\"9\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></g><g transform=\"translate(70,140)\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><circle cx=\"35\" cy=\"35\" r=\"4.5\" fill=\"#0f172a\"/></g><rect x=\"146\" y=\"146\" width=\"58\" height=\"58\" fill=\"#f8fafc\" stroke=\"#64748b\" stroke-width=\"2\" stroke-dasharray=\"5,4\" rx=\"6\"/><text x=\"175\" y=\"183\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"800\" fill=\"#475569\">?</text></svg></div><div style=\"font-weight:700;color:#1e293b;\">Pilih gambar yang paling tepat melengkapi kotak tanda tanya (?):</div>",
      "options": [
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"5\" x2=\"35\" y2=\"13\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><line x1=\"31\" y1=\"9\" x2=\"39\" y2=\"9\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><circle cx=\"35\" cy=\"35\" r=\"4.5\" fill=\"#0f172a\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"5\" x2=\"35\" y2=\"13\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><line x1=\"31\" y1=\"9\" x2=\"39\" y2=\"9\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><circle cx=\"35\" cy=\"35\" r=\"4.5\" fill=\"#0f172a\"/></svg>"
      ],
      "answer": 2,
      "jawabanBenarTeks": "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
      "explanation": "Setiap baris memuat 3 variasi kotak: polos, tanda + di atas, dan titik di dalam. Baris 3 kurang kotak polos.",
      "cite": "Asesmen Pimpinan MA 2018 • Figural No. 9",
      "_homogenVer": 2,
      "_oldAnsHash": "2hvhz4"
    },
    {
      "id": "aph5_10",
      "q": "<span style=\"display:inline-block;background:#eef2ff;color:#3730a3;border:1px solid #c7d2fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Figural Matriks 3×3 Visual</span><br><div style=\"text-align:center;margin:10px 0;\"><svg width=\"214\" height=\"214\" viewBox=\"0 0 210 210\" style=\"background:#ffffff;border:2px solid #1e293b;border-radius:8px;box-shadow:0 3px 10px rgba(0,0,0,0.08);\"><g transform=\"translate(0,0)\"><line x1=\"35\" y1=\"55\" x2=\"35\" y2=\"25\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><path d=\"M35,25 A10,10 0 0,1 52,25\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(70,0)\"><line x1=\"35\" y1=\"55\" x2=\"35\" y2=\"25\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><path d=\"M35,25 A10,10 0 0,0 18,25\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(140,0)\"><line x1=\"35\" y1=\"55\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><circle cx=\"35\" cy=\"18\" r=\"3.5\" fill=\"#0f172a\"/></g><g transform=\"translate(0,70)\"><line x1=\"35\" y1=\"55\" x2=\"35\" y2=\"25\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><path d=\"M35,25 A10,10 0 0,0 18,25\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(70,70)\"><line x1=\"35\" y1=\"55\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><circle cx=\"35\" cy=\"18\" r=\"3.5\" fill=\"#0f172a\"/></g><g transform=\"translate(140,70)\"><line x1=\"35\" y1=\"55\" x2=\"35\" y2=\"25\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><path d=\"M35,25 A10,10 0 0,1 52,25\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(0,140)\"><line x1=\"35\" y1=\"55\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><circle cx=\"35\" cy=\"18\" r=\"3.5\" fill=\"#0f172a\"/></g><g transform=\"translate(70,140)\"><line x1=\"35\" y1=\"55\" x2=\"35\" y2=\"25\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><path d=\"M35,25 A10,10 0 0,1 52,25\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><rect x=\"146\" y=\"146\" width=\"58\" height=\"58\" fill=\"#f8fafc\" stroke=\"#64748b\" stroke-width=\"2\" stroke-dasharray=\"5,4\" rx=\"6\"/><text x=\"175\" y=\"183\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"800\" fill=\"#475569\">?</text></svg></div><div style=\"font-weight:700;color:#1e293b;\">Pilih gambar yang paling tepat melengkapi kotak tanda tanya (?):</div>",
      "options": [
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><line x1=\"35\" y1=\"55\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><circle cx=\"35\" cy=\"18\" r=\"3.5\" fill=\"#0f172a\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><line x1=\"35\" y1=\"55\" x2=\"35\" y2=\"25\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><path d=\"M35,25 A10,10 0 0,1 52,25\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><path d=\"M35,25 A10,10 0 0,0 18,25\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><line x1=\"35\" y1=\"55\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"25\" y1=\"28\" x2=\"45\" y2=\"28\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><line x1=\"35\" y1=\"55\" x2=\"35\" y2=\"25\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><path d=\"M35,25 A10,10 0 0,1 52,25\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><line x1=\"35\" y1=\"55\" x2=\"35\" y2=\"25\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><path d=\"M35,25 A10,10 0 0,0 18,25\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>"
      ],
      "answer": 4,
      "jawabanBenarTeks": "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><line x1=\"35\" y1=\"55\" x2=\"35\" y2=\"25\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><path d=\"M35,25 A10,10 0 0,0 18,25\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
      "explanation": "Setiap baris memuat lengkung kanan, lengkung kiri, dan batang lurus bertitik. Baris 3 kurang lengkung kiri.",
      "cite": "Asesmen Pimpinan MA 2018 • Figural No. 10",
      "_homogenVer": 2,
      "_oldAnsHash": "f7wwyv"
    },
    {
      "id": "aph5_11",
      "q": "<span style=\"display:inline-block;background:#eef2ff;color:#3730a3;border:1px solid #c7d2fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Figural Matriks 3×3 Visual</span><br><div style=\"text-align:center;margin:10px 0;\"><svg width=\"214\" height=\"214\" viewBox=\"0 0 210 210\" style=\"background:#ffffff;border:2px solid #1e293b;border-radius:8px;box-shadow:0 3px 10px rgba(0,0,0,0.08);\"><g transform=\"translate(0,0)\"><polygon points=\"35,14 52,24 52,46 35,56 18,46 18,24\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(70,0)\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(140,0)\"><polygon points=\"35,14 55,53 15,53\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(0,70)\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(70,70)\"><polygon points=\"35,14 55,53 15,53\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(140,70)\"><polygon points=\"35,14 52,24 52,46 35,56 18,46 18,24\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(0,140)\"><polygon points=\"35,14 55,53 15,53\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(70,140)\"><polygon points=\"35,14 52,24 52,46 35,56 18,46 18,24\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><rect x=\"146\" y=\"146\" width=\"58\" height=\"58\" fill=\"#f8fafc\" stroke=\"#64748b\" stroke-width=\"2\" stroke-dasharray=\"5,4\" rx=\"6\"/><text x=\"175\" y=\"183\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"800\" fill=\"#475569\">?</text></svg></div><div style=\"font-weight:700;color:#1e293b;\">Pilih gambar yang paling tepat melengkapi kotak tanda tanya (?):</div>",
      "options": [
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><polygon points=\"35,14 55,53 15,53\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><polygon points=\"35,14 53,29 53,54 17,54 17,29\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><polygon points=\"35,14 55,53 15,53\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><polygon points=\"35,14 52,24 52,46 35,56 18,46 18,24\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>"
      ],
      "answer": 3,
      "jawabanBenarTeks": "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
      "explanation": "Setiap baris memuat heksagon, persegi, dan segitiga berarsir abu-abu. Baris 3 kurang persegi berarsir.",
      "cite": "Asesmen Pimpinan MA 2018 • Figural No. 11",
      "_homogenVer": 2,
      "_oldAnsHash": "1pbt2yv"
    },
    {
      "id": "aph5_12",
      "q": "<span style=\"display:inline-block;background:#eef2ff;color:#3730a3;border:1px solid #c7d2fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Figural Matriks 3×3 Visual</span><br><div style=\"text-align:center;margin:10px 0;\"><svg width=\"214\" height=\"214\" viewBox=\"0 0 210 210\" style=\"background:#ffffff;border:2px solid #1e293b;border-radius:8px;box-shadow:0 3px 10px rgba(0,0,0,0.08);\"><g transform=\"translate(0,0)\"><line x1=\"9\" y1=\"52\" x2=\"43\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"18\" y1=\"52\" x2=\"52\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"27\" y1=\"52\" x2=\"61\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></g><g transform=\"translate(70,0)\"><line x1=\"25\" y1=\"16\" x2=\"25\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"45\" y1=\"16\" x2=\"45\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></g><g transform=\"translate(140,0)\"><line x1=\"16\" y1=\"25\" x2=\"54\" y2=\"25\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"16\" y1=\"35\" x2=\"54\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"16\" y1=\"45\" x2=\"54\" y2=\"45\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></g><g transform=\"translate(0,70)\"><line x1=\"25\" y1=\"16\" x2=\"25\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"45\" y1=\"16\" x2=\"45\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></g><g transform=\"translate(70,70)\"><line x1=\"16\" y1=\"25\" x2=\"54\" y2=\"25\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"16\" y1=\"35\" x2=\"54\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"16\" y1=\"45\" x2=\"54\" y2=\"45\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></g><g transform=\"translate(140,70)\"><line x1=\"9\" y1=\"52\" x2=\"43\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"18\" y1=\"52\" x2=\"52\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"27\" y1=\"52\" x2=\"61\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></g><g transform=\"translate(0,140)\"><line x1=\"16\" y1=\"25\" x2=\"54\" y2=\"25\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"16\" y1=\"35\" x2=\"54\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"16\" y1=\"45\" x2=\"54\" y2=\"45\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></g><g transform=\"translate(70,140)\"><line x1=\"9\" y1=\"52\" x2=\"43\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"18\" y1=\"52\" x2=\"52\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"27\" y1=\"52\" x2=\"61\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></g><rect x=\"146\" y=\"146\" width=\"58\" height=\"58\" fill=\"#f8fafc\" stroke=\"#64748b\" stroke-width=\"2\" stroke-dasharray=\"5,4\" rx=\"6\"/><text x=\"175\" y=\"183\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"800\" fill=\"#475569\">?</text></svg></div><div style=\"font-weight:700;color:#1e293b;\">Pilih gambar yang paling tepat melengkapi kotak tanda tanya (?):</div>",
      "options": [
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><line x1=\"16\" y1=\"25\" x2=\"54\" y2=\"25\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"16\" y1=\"35\" x2=\"54\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"16\" y1=\"45\" x2=\"54\" y2=\"45\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><line x1=\"35\" y1=\"15\" x2=\"35\" y2=\"55\" stroke=\"#0f172a\" stroke-width=\"3\"/><line x1=\"15\" y1=\"35\" x2=\"55\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"3\"/><line x1=\"17\" y1=\"17\" x2=\"53\" y2=\"53\" stroke=\"#0f172a\" stroke-width=\"3\"/><line x1=\"53\" y1=\"17\" x2=\"17\" y2=\"53\" stroke=\"#0f172a\" stroke-width=\"3\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><line x1=\"9\" y1=\"52\" x2=\"43\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"18\" y1=\"52\" x2=\"52\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"27\" y1=\"52\" x2=\"61\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><line x1=\"25\" y1=\"16\" x2=\"25\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"45\" y1=\"16\" x2=\"45\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"16\" y1=\"25\" x2=\"54\" y2=\"25\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"16\" y1=\"35\" x2=\"54\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"16\" y1=\"45\" x2=\"54\" y2=\"45\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><line x1=\"25\" y1=\"16\" x2=\"25\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"45\" y1=\"16\" x2=\"45\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></svg>"
      ],
      "answer": 4,
      "jawabanBenarTeks": "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><line x1=\"25\" y1=\"16\" x2=\"25\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"45\" y1=\"16\" x2=\"45\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></svg>",
      "explanation": "Latin Square 3 arah garis (miring, vertikal, horizontal). Baris 3 kurang 3 garis vertikal.",
      "cite": "Asesmen Pimpinan MA 2018 • Figural No. 12",
      "_homogenVer": 2,
      "_oldAnsHash": "cgwu9b"
    },
    {
      "id": "aph5_13",
      "q": "<span style=\"display:inline-block;background:#eef2ff;color:#3730a3;border:1px solid #c7d2fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Figural Matriks 3×3 Visual</span><br><div style=\"text-align:center;margin:10px 0;\"><svg width=\"214\" height=\"214\" viewBox=\"0 0 210 210\" style=\"background:#ffffff;border:2px solid #1e293b;border-radius:8px;box-shadow:0 3px 10px rgba(0,0,0,0.08);\"><g transform=\"translate(0,0)\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#0f172a\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(70,0)\"><polygon points=\"35,14 55,53 15,53\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(140,0)\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#e2e8f0\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(0,70)\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#e2e8f0\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(70,70)\"><polygon points=\"35,14 55,53 15,53\" fill=\"#0f172a\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(140,70)\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(0,140)\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(70,140)\"><polygon points=\"35,14 55,53 15,53\" fill=\"#e2e8f0\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><rect x=\"146\" y=\"146\" width=\"58\" height=\"58\" fill=\"#f8fafc\" stroke=\"#64748b\" stroke-width=\"2\" stroke-dasharray=\"5,4\" rx=\"6\"/><text x=\"175\" y=\"183\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"800\" fill=\"#475569\">?</text></svg></div><div style=\"font-weight:700;color:#1e293b;\">Pilih gambar yang paling tepat melengkapi kotak tanda tanya (?):</div>",
      "options": [
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#0f172a\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#e2e8f0\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#0f172a\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><polygon points=\"35,14 55,53 15,53\" fill=\"#0f172a\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>"
      ],
      "answer": 3,
      "jawabanBenarTeks": "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#0f172a\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
      "explanation": "Kolom 1=persegi, Kolom 2=segitiga, Kolom 3=lingkaran. Setiap baris memakai 3 warna (hitam, abu tua, abu muda). Baris 3 kurang lingkaran hitam.",
      "cite": "Asesmen Pimpinan MA 2018 • Figural No. 13",
      "_homogenVer": 2,
      "_oldAnsHash": "p69k3g"
    },
    {
      "id": "aph5_14",
      "q": "<span style=\"display:inline-block;background:#eef2ff;color:#3730a3;border:1px solid #c7d2fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Figural Matriks 3×3 Visual</span><br><div style=\"text-align:center;margin:10px 0;\"><svg width=\"214\" height=\"214\" viewBox=\"0 0 210 210\" style=\"background:#ffffff;border:2px solid #1e293b;border-radius:8px;box-shadow:0 3px 10px rgba(0,0,0,0.08);\"><g transform=\"translate(0,0)\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(70,0)\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"5\" x2=\"35\" y2=\"13\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><line x1=\"31\" y1=\"9\" x2=\"39\" y2=\"9\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></g><g transform=\"translate(140,0)\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><circle cx=\"35\" cy=\"35\" r=\"4.5\" fill=\"#0f172a\"/></g><g transform=\"translate(0,70)\"><polygon points=\"35,14 55,53 15,53\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><circle cx=\"35\" cy=\"35\" r=\"4.5\" fill=\"#0f172a\"/></g><g transform=\"translate(70,70)\"><polygon points=\"35,14 55,53 15,53\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(140,70)\"><polygon points=\"35,14 55,53 15,53\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"5\" x2=\"35\" y2=\"13\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><line x1=\"31\" y1=\"9\" x2=\"39\" y2=\"9\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></g><g transform=\"translate(0,140)\"><polygon points=\"35,14 53,29 53,54 17,54 17,29\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"5\" x2=\"35\" y2=\"13\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><line x1=\"31\" y1=\"9\" x2=\"39\" y2=\"9\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></g><g transform=\"translate(70,140)\"><polygon points=\"35,14 53,29 53,54 17,54 17,29\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><circle cx=\"35\" cy=\"35\" r=\"4.5\" fill=\"#0f172a\"/></g><rect x=\"146\" y=\"146\" width=\"58\" height=\"58\" fill=\"#f8fafc\" stroke=\"#64748b\" stroke-width=\"2\" stroke-dasharray=\"5,4\" rx=\"6\"/><text x=\"175\" y=\"183\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"800\" fill=\"#475569\">?</text></svg></div><div style=\"font-weight:700;color:#1e293b;\">Pilih gambar yang paling tepat melengkapi kotak tanda tanya (?):</div>",
      "options": [
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><polygon points=\"35,14 53,29 53,54 17,54 17,29\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"5\" x2=\"35\" y2=\"13\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><line x1=\"31\" y1=\"9\" x2=\"39\" y2=\"9\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><polygon points=\"35,14 53,29 53,54 17,54 17,29\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><polygon points=\"35,14 55,53 15,53\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"5\" x2=\"35\" y2=\"13\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><line x1=\"31\" y1=\"9\" x2=\"39\" y2=\"9\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"5\" x2=\"35\" y2=\"13\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><line x1=\"31\" y1=\"9\" x2=\"39\" y2=\"9\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><circle cx=\"35\" cy=\"35\" r=\"4.5\" fill=\"#0f172a\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><polygon points=\"35,14 53,29 53,54 17,54 17,29\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><circle cx=\"35\" cy=\"35\" r=\"4.5\" fill=\"#0f172a\"/></svg>"
      ],
      "answer": 1,
      "jawabanBenarTeks": "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><polygon points=\"35,14 53,29 53,54 17,54 17,29\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
      "explanation": "Baris 1=persegi, Baris 2=segitiga, Baris 3=segilima (rumah). Masing-masing baris punya 1 polos, 1 tanda + atas, dan 1 titik dalam. Baris 3 kurang segilima polos.",
      "cite": "Asesmen Pimpinan MA 2018 • Figural No. 14",
      "_homogenVer": 2,
      "_oldAnsHash": "apyavr"
    },
    {
      "id": "aph5_15",
      "q": "<span style=\"display:inline-block;background:#eef2ff;color:#3730a3;border:1px solid #c7d2fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Figural Matriks 3×3 Visual</span><br><div style=\"text-align:center;margin:10px 0;\"><svg width=\"214\" height=\"214\" viewBox=\"0 0 210 210\" style=\"background:#ffffff;border:2px solid #1e293b;border-radius:8px;box-shadow:0 3px 10px rgba(0,0,0,0.08);\"><g transform=\"translate(0,0)\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#0f172a\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(70,0)\"><polygon points=\"35,14 55,53 15,53\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(140,0)\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(0,70)\"><polygon points=\"35,14 55,53 15,53\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(70,70)\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#0f172a\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(140,70)\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(0,140)\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(70,140)\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><rect x=\"146\" y=\"146\" width=\"58\" height=\"58\" fill=\"#f8fafc\" stroke=\"#64748b\" stroke-width=\"2\" stroke-dasharray=\"5,4\" rx=\"6\"/><text x=\"175\" y=\"183\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"800\" fill=\"#475569\">?</text></svg></div><div style=\"font-weight:700;color:#1e293b;\">Pilih gambar yang paling tepat melengkapi kotak tanda tanya (?):</div>",
      "options": [
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><polygon points=\"35,14 55,53 15,53\" fill=\"#0f172a\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#0f172a\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><polygon points=\"35,14 55,53 15,53\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>"
      ],
      "answer": 2,
      "jawabanBenarTeks": "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><polygon points=\"35,14 55,53 15,53\" fill=\"#0f172a\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
      "explanation": "Setiap baris memuat 3 bentuk (persegi, segitiga, lingkaran) dan 3 warna (hitam, abu-abu, putih). Baris 3 kurang segitiga hitam.",
      "cite": "Asesmen Pimpinan MA 2018 • Figural No. 15",
      "_homogenVer": 2,
      "_oldAnsHash": "1vv5fdn"
    },
    {
      "id": "aph5_16",
      "q": "<span style=\"display:inline-block;background:#eef2ff;color:#3730a3;border:1px solid #c7d2fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Figural Matriks 3×3 Visual</span><br><div style=\"text-align:center;margin:10px 0;\"><svg width=\"214\" height=\"214\" viewBox=\"0 0 210 210\" style=\"background:#ffffff;border:2px solid #1e293b;border-radius:8px;box-shadow:0 3px 10px rgba(0,0,0,0.08);\"><g transform=\"translate(0,0)\"><circle cx=\"35\" cy=\"35\" r=\"20\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"15\" x2=\"35\" y2=\"55\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><line x1=\"15\" y1=\"35\" x2=\"55\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><path d=\"M35,35 L35,15 A20,20 0 0,1 55,35 Z\" fill=\"#0f172a\"/></g><g transform=\"translate(70,0)\"><circle cx=\"35\" cy=\"35\" r=\"20\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"15\" x2=\"35\" y2=\"55\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><line x1=\"15\" y1=\"35\" x2=\"55\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><path d=\"M35,35 L55,35 A20,20 0 0,1 35,55 Z\" fill=\"#0f172a\"/></g><g transform=\"translate(140,0)\"><circle cx=\"35\" cy=\"35\" r=\"20\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"15\" x2=\"35\" y2=\"55\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><line x1=\"15\" y1=\"35\" x2=\"55\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><path d=\"M35,35 L35,55 A20,20 0 0,1 15,35 Z\" fill=\"#0f172a\"/></g><g transform=\"translate(0,70)\"><circle cx=\"35\" cy=\"35\" r=\"20\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"15\" x2=\"35\" y2=\"55\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><line x1=\"15\" y1=\"35\" x2=\"55\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><path d=\"M35,35 L55,35 A20,20 0 0,1 35,55 Z\" fill=\"#0f172a\"/></g><g transform=\"translate(70,70)\"><circle cx=\"35\" cy=\"35\" r=\"20\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"15\" x2=\"35\" y2=\"55\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><line x1=\"15\" y1=\"35\" x2=\"55\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><path d=\"M35,35 L35,55 A20,20 0 0,1 15,35 Z\" fill=\"#0f172a\"/></g><g transform=\"translate(140,70)\"><circle cx=\"35\" cy=\"35\" r=\"20\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"15\" x2=\"35\" y2=\"55\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><line x1=\"15\" y1=\"35\" x2=\"55\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><path d=\"M35,35 L15,35 A20,20 0 0,1 35,15 Z\" fill=\"#0f172a\"/></g><g transform=\"translate(0,140)\"><circle cx=\"35\" cy=\"35\" r=\"20\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"15\" x2=\"35\" y2=\"55\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><line x1=\"15\" y1=\"35\" x2=\"55\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><path d=\"M35,35 L35,55 A20,20 0 0,1 15,35 Z\" fill=\"#0f172a\"/></g><g transform=\"translate(70,140)\"><circle cx=\"35\" cy=\"35\" r=\"20\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"15\" x2=\"35\" y2=\"55\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><line x1=\"15\" y1=\"35\" x2=\"55\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><path d=\"M35,35 L15,35 A20,20 0 0,1 35,15 Z\" fill=\"#0f172a\"/></g><rect x=\"146\" y=\"146\" width=\"58\" height=\"58\" fill=\"#f8fafc\" stroke=\"#64748b\" stroke-width=\"2\" stroke-dasharray=\"5,4\" rx=\"6\"/><text x=\"175\" y=\"183\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"800\" fill=\"#475569\">?</text></svg></div><div style=\"font-weight:700;color:#1e293b;\">Pilih gambar yang paling tepat melengkapi kotak tanda tanya (?):</div>",
      "options": [
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><circle cx=\"35\" cy=\"35\" r=\"20\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"15\" x2=\"35\" y2=\"55\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><line x1=\"15\" y1=\"35\" x2=\"55\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><path d=\"M35,35 L35,55 A20,20 0 0,1 15,35 Z\" fill=\"#0f172a\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><circle cx=\"35\" cy=\"35\" r=\"20\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"15\" x2=\"35\" y2=\"55\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><line x1=\"15\" y1=\"35\" x2=\"55\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><path d=\"M35,35 L55,35 A20,20 0 0,1 35,55 Z\" fill=\"#0f172a\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#0f172a\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><circle cx=\"35\" cy=\"35\" r=\"20\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"15\" x2=\"35\" y2=\"55\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><line x1=\"15\" y1=\"35\" x2=\"55\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><path d=\"M35,35 L35,15 A20,20 0 0,1 55,35 Z\" fill=\"#0f172a\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><circle cx=\"35\" cy=\"35\" r=\"20\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"15\" x2=\"35\" y2=\"55\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><line x1=\"15\" y1=\"35\" x2=\"55\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><path d=\"M35,35 L15,35 A20,20 0 0,1 35,15 Z\" fill=\"#0f172a\"/></svg>"
      ],
      "answer": 3,
      "jawabanBenarTeks": "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><circle cx=\"35\" cy=\"35\" r=\"20\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"15\" x2=\"35\" y2=\"55\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><line x1=\"15\" y1=\"35\" x2=\"55\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><path d=\"M35,35 L35,15 A20,20 0 0,1 55,35 Z\" fill=\"#0f172a\"/></svg>",
      "explanation": "Juring hitam pada lingkaran berputar searah jarum jam 90° tiap langkah. Dari kiri-atas (kuadran 3) berputar ke kanan-atas (kuadran 0).",
      "cite": "Asesmen Pimpinan MA 2018 • Figural No. 19",
      "_homogenVer": 2,
      "_oldAnsHash": "n4n5t"
    },
    {
      "id": "aph5_17",
      "q": "<span style=\"display:inline-block;background:#eef2ff;color:#3730a3;border:1px solid #c7d2fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Figural Matriks 3×3 Visual</span><br><div style=\"text-align:center;margin:10px 0;\"><svg width=\"214\" height=\"214\" viewBox=\"0 0 210 210\" style=\"background:#ffffff;border:2px solid #1e293b;border-radius:8px;box-shadow:0 3px 10px rgba(0,0,0,0.08);\"><g transform=\"translate(0,0)\"><rect x=\"14\" y=\"14\" width=\"42\" height=\"42\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/></g><g transform=\"translate(70,0)\"><rect x=\"14\" y=\"14\" width=\"21\" height=\"42\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"35\" y=\"14\" width=\"21\" height=\"42\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/></g><g transform=\"translate(140,0)\"><rect x=\"14\" y=\"14\" width=\"14\" height=\"42\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"28\" y=\"14\" width=\"14\" height=\"42\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"42\" y=\"14\" width=\"14\" height=\"42\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.8\"/></g><g transform=\"translate(0,70)\"><rect x=\"14\" y=\"14\" width=\"42\" height=\"21\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"14\" y=\"35\" width=\"42\" height=\"21\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/></g><g transform=\"translate(70,70)\"><rect x=\"14\" y=\"14\" width=\"21\" height=\"21\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"35\" y=\"14\" width=\"21\" height=\"21\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"14\" y=\"35\" width=\"21\" height=\"21\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"35\" y=\"35\" width=\"21\" height=\"21\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/></g><g transform=\"translate(140,70)\"><rect x=\"14\" y=\"14\" width=\"14\" height=\"21\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"28\" y=\"14\" width=\"14\" height=\"21\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"42\" y=\"14\" width=\"14\" height=\"21\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"14\" y=\"35\" width=\"14\" height=\"21\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"28\" y=\"35\" width=\"14\" height=\"21\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"42\" y=\"35\" width=\"14\" height=\"21\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.8\"/></g><g transform=\"translate(0,140)\"><rect x=\"14\" y=\"14\" width=\"42\" height=\"14\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"14\" y=\"28\" width=\"42\" height=\"14\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"14\" y=\"42\" width=\"42\" height=\"14\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/></g><g transform=\"translate(70,140)\"><rect x=\"14\" y=\"14\" width=\"21\" height=\"14\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"35\" y=\"14\" width=\"21\" height=\"14\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"14\" y=\"28\" width=\"21\" height=\"14\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"35\" y=\"28\" width=\"21\" height=\"14\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"14\" y=\"42\" width=\"21\" height=\"14\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"35\" y=\"42\" width=\"21\" height=\"14\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/></g><rect x=\"146\" y=\"146\" width=\"58\" height=\"58\" fill=\"#f8fafc\" stroke=\"#64748b\" stroke-width=\"2\" stroke-dasharray=\"5,4\" rx=\"6\"/><text x=\"175\" y=\"183\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"800\" fill=\"#475569\">?</text></svg></div><div style=\"font-weight:700;color:#1e293b;\">Pilih gambar yang paling tepat melengkapi kotak tanda tanya (?):</div>",
      "options": [
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><rect x=\"14\" y=\"14\" width=\"42\" height=\"42\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><rect x=\"14\" y=\"14\" width=\"21\" height=\"21\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"35\" y=\"14\" width=\"21\" height=\"21\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"14\" y=\"35\" width=\"21\" height=\"21\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"35\" y=\"35\" width=\"21\" height=\"21\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><rect x=\"14\" y=\"14\" width=\"14\" height=\"14\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"28\" y=\"14\" width=\"14\" height=\"14\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"42\" y=\"14\" width=\"14\" height=\"14\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"14\" y=\"28\" width=\"14\" height=\"14\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"28\" y=\"28\" width=\"14\" height=\"14\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"42\" y=\"28\" width=\"14\" height=\"14\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"14\" y=\"42\" width=\"14\" height=\"14\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"28\" y=\"42\" width=\"14\" height=\"14\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"42\" y=\"42\" width=\"14\" height=\"14\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.8\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><rect x=\"14\" y=\"14\" width=\"10.5\" height=\"14\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"24.5\" y=\"14\" width=\"10.5\" height=\"14\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"35\" y=\"14\" width=\"10.5\" height=\"14\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"45.5\" y=\"14\" width=\"10.5\" height=\"14\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"14\" y=\"28\" width=\"10.5\" height=\"14\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"24.5\" y=\"28\" width=\"10.5\" height=\"14\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"35\" y=\"28\" width=\"10.5\" height=\"14\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"45.5\" y=\"28\" width=\"10.5\" height=\"14\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"14\" y=\"42\" width=\"10.5\" height=\"14\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"24.5\" y=\"42\" width=\"10.5\" height=\"14\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"35\" y=\"42\" width=\"10.5\" height=\"14\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"45.5\" y=\"42\" width=\"10.5\" height=\"14\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><rect x=\"14\" y=\"14\" width=\"14\" height=\"42\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"28\" y=\"14\" width=\"14\" height=\"42\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"42\" y=\"14\" width=\"14\" height=\"42\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/></svg>"
      ],
      "answer": 2,
      "jawabanBenarTeks": "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><rect x=\"14\" y=\"14\" width=\"14\" height=\"14\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"28\" y=\"14\" width=\"14\" height=\"14\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"42\" y=\"14\" width=\"14\" height=\"14\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"14\" y=\"28\" width=\"14\" height=\"14\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"28\" y=\"28\" width=\"14\" height=\"14\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"42\" y=\"28\" width=\"14\" height=\"14\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"14\" y=\"42\" width=\"14\" height=\"14\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"28\" y=\"42\" width=\"14\" height=\"14\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"42\" y=\"42\" width=\"14\" height=\"14\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.8\"/></svg>",
      "explanation": "Baris menentukan jumlah baris kotak (1, 2, 3), Kolom menentukan jumlah kolom kotak (1, 2, 3), dan kolom 3 berarsir. Jadi jawabannya grid 3×3 berarsir.",
      "cite": "Asesmen Pimpinan MA 2018 • Figural No. 25",
      "_homogenVer": 2,
      "_oldAnsHash": "4xeb1p"
    },
    {
      "id": "aph5_18",
      "q": "<span style=\"display:inline-block;background:#eef2ff;color:#3730a3;border:1px solid #c7d2fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Figural Matriks 3×3 Visual</span><br><div style=\"text-align:center;margin:10px 0;\"><svg width=\"214\" height=\"214\" viewBox=\"0 0 210 210\" style=\"background:#ffffff;border:2px solid #1e293b;border-radius:8px;box-shadow:0 3px 10px rgba(0,0,0,0.08);\"><g transform=\"translate(0,0)\"><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></g><g transform=\"translate(70,0)\"><line x1=\"30\" y1=\"16\" x2=\"30\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"40\" y1=\"16\" x2=\"40\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></g><g transform=\"translate(140,0)\"><line x1=\"25\" y1=\"16\" x2=\"25\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"45\" y1=\"16\" x2=\"45\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></g><g transform=\"translate(0,70)\"><line x1=\"16\" y1=\"35\" x2=\"54\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></g><g transform=\"translate(70,70)\"><line x1=\"16\" y1=\"30\" x2=\"54\" y2=\"30\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"16\" y1=\"40\" x2=\"54\" y2=\"40\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></g><g transform=\"translate(140,70)\"><line x1=\"16\" y1=\"25\" x2=\"54\" y2=\"25\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"16\" y1=\"35\" x2=\"54\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"16\" y1=\"45\" x2=\"54\" y2=\"45\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></g><g transform=\"translate(0,140)\"><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"16\" y1=\"35\" x2=\"54\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></g><g transform=\"translate(70,140)\"><line x1=\"30\" y1=\"16\" x2=\"30\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"40\" y1=\"16\" x2=\"40\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"16\" y1=\"30\" x2=\"54\" y2=\"30\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"16\" y1=\"40\" x2=\"54\" y2=\"40\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></g><rect x=\"146\" y=\"146\" width=\"58\" height=\"58\" fill=\"#f8fafc\" stroke=\"#64748b\" stroke-width=\"2\" stroke-dasharray=\"5,4\" rx=\"6\"/><text x=\"175\" y=\"183\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"800\" fill=\"#475569\">?</text></svg></div><div style=\"font-weight:700;color:#1e293b;\">Pilih gambar yang paling tepat melengkapi kotak tanda tanya (?):</div>",
      "options": [
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><line x1=\"30\" y1=\"16\" x2=\"30\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"40\" y1=\"16\" x2=\"40\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><line x1=\"30\" y1=\"16\" x2=\"30\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"40\" y1=\"16\" x2=\"40\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"16\" y1=\"30\" x2=\"54\" y2=\"30\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"16\" y1=\"40\" x2=\"54\" y2=\"40\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><line x1=\"25\" y1=\"16\" x2=\"25\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"45\" y1=\"16\" x2=\"45\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"16\" y1=\"35\" x2=\"54\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><line x1=\"25\" y1=\"16\" x2=\"25\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"45\" y1=\"16\" x2=\"45\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"16\" y1=\"25\" x2=\"54\" y2=\"25\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"16\" y1=\"35\" x2=\"54\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"16\" y1=\"45\" x2=\"54\" y2=\"45\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><line x1=\"25\" y1=\"16\" x2=\"25\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"45\" y1=\"16\" x2=\"45\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></svg>"
      ],
      "answer": 3,
      "jawabanBenarTeks": "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><line x1=\"25\" y1=\"16\" x2=\"25\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"45\" y1=\"16\" x2=\"45\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"16\" y1=\"25\" x2=\"54\" y2=\"25\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"16\" y1=\"35\" x2=\"54\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"16\" y1=\"45\" x2=\"54\" y2=\"45\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></svg>",
      "explanation": "Baris 3 adalah gabungan Baris 1 (vertikal) dan Baris 2 (horizontal) pada setiap kolom. Kolom 3 menggabungkan 3 vertikal + 3 horizontal (grid 3×3).",
      "cite": "Asesmen Pimpinan MA 2018 • Figural No. 26",
      "_homogenVer": 2,
      "_oldAnsHash": "tts3bb"
    },
    {
      "id": "aph5_19",
      "q": "<span style=\"display:inline-block;background:#eef2ff;color:#3730a3;border:1px solid #c7d2fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Figural Matriks 3×3 Visual</span><br><div style=\"text-align:center;margin:10px 0;\"><svg width=\"214\" height=\"214\" viewBox=\"0 0 210 210\" style=\"background:#ffffff;border:2px solid #1e293b;border-radius:8px;box-shadow:0 3px 10px rgba(0,0,0,0.08);\"><g transform=\"translate(0,0)\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#0f172a\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"8\" x2=\"35\" y2=\"62\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(70,0)\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#0f172a\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"8\" y1=\"35\" x2=\"62\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(140,0)\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#0f172a\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"8\" x2=\"35\" y2=\"62\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"8\" y1=\"35\" x2=\"62\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(0,70)\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"8\" x2=\"35\" y2=\"62\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(70,70)\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"8\" y1=\"35\" x2=\"62\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(140,70)\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"8\" x2=\"35\" y2=\"62\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"8\" y1=\"35\" x2=\"62\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(0,140)\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"8\" x2=\"35\" y2=\"62\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(70,140)\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"8\" y1=\"35\" x2=\"62\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><rect x=\"146\" y=\"146\" width=\"58\" height=\"58\" fill=\"#f8fafc\" stroke=\"#64748b\" stroke-width=\"2\" stroke-dasharray=\"5,4\" rx=\"6\"/><text x=\"175\" y=\"183\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"800\" fill=\"#475569\">?</text></svg></div><div style=\"font-weight:700;color:#1e293b;\">Pilih gambar yang paling tepat melengkapi kotak tanda tanya (?):</div>",
      "options": [
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#0f172a\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"8\" x2=\"35\" y2=\"62\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"8\" y1=\"35\" x2=\"62\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"8\" x2=\"35\" y2=\"62\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"8\" y1=\"35\" x2=\"62\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"8\" x2=\"35\" y2=\"62\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"8\" y1=\"35\" x2=\"62\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"8\" y1=\"35\" x2=\"62\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>"
      ],
      "answer": 2,
      "jawabanBenarTeks": "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"8\" x2=\"35\" y2=\"62\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"8\" y1=\"35\" x2=\"62\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
      "explanation": "Kolom 3 menggabungkan garis vertikal (Kolom 1) dan horizontal (Kolom 2) dengan warna lingkaran mengikuti baris (Baris 3 = abu-abu).",
      "cite": "Asesmen Pimpinan MA 2018 • Figural No. 28",
      "_homogenVer": 2,
      "_oldAnsHash": "12eh5k9"
    },
    {
      "id": "aph5_20",
      "q": "<span style=\"display:inline-block;background:#eef2ff;color:#3730a3;border:1px solid #c7d2fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Figural Matriks 3×3 Visual</span><br><div style=\"text-align:center;margin:10px 0;\"><svg width=\"214\" height=\"214\" viewBox=\"0 0 210 210\" style=\"background:#ffffff;border:2px solid #1e293b;border-radius:8px;box-shadow:0 3px 10px rgba(0,0,0,0.08);\"><g transform=\"translate(0,0)\"><line x1=\"35\" y1=\"15\" x2=\"35\" y2=\"55\" stroke=\"#0f172a\" stroke-width=\"3\"/><line x1=\"15\" y1=\"35\" x2=\"55\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"3\"/><rect x=\"29\" y=\"29\" width=\"12\" height=\"12\" fill=\"#0f172a\"/></g><g transform=\"translate(70,0)\"><line x1=\"35\" y1=\"15\" x2=\"35\" y2=\"55\" stroke=\"#0f172a\" stroke-width=\"3\"/><line x1=\"15\" y1=\"35\" x2=\"55\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"3\"/><rect x=\"27\" y=\"27\" width=\"16\" height=\"16\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2\"/></g><g transform=\"translate(140,0)\"><rect x=\"20\" y=\"20\" width=\"30\" height=\"30\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"15\" x2=\"35\" y2=\"55\" stroke=\"#0f172a\" stroke-width=\"3\"/><line x1=\"15\" y1=\"35\" x2=\"55\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"3\"/></g><g transform=\"translate(0,70)\"><line x1=\"17\" y1=\"17\" x2=\"53\" y2=\"53\" stroke=\"#0f172a\" stroke-width=\"3\"/><line x1=\"53\" y1=\"17\" x2=\"17\" y2=\"53\" stroke=\"#0f172a\" stroke-width=\"3\"/><circle cx=\"35\" cy=\"35\" r=\"7\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2\"/></g><g transform=\"translate(70,70)\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"17\" y1=\"17\" x2=\"53\" y2=\"53\" stroke=\"#0f172a\" stroke-width=\"3\"/><line x1=\"53\" y1=\"17\" x2=\"17\" y2=\"53\" stroke=\"#0f172a\" stroke-width=\"3\"/></g><g transform=\"translate(140,70)\"><line x1=\"17\" y1=\"17\" x2=\"53\" y2=\"53\" stroke=\"#0f172a\" stroke-width=\"3\"/><line x1=\"53\" y1=\"17\" x2=\"17\" y2=\"53\" stroke=\"#0f172a\" stroke-width=\"3\"/><circle cx=\"35\" cy=\"35\" r=\"7\" fill=\"#0f172a\"/></g><g transform=\"translate(0,140)\"><polygon points=\"35,13 55,35 35,57 15,35\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"13\" x2=\"35\" y2=\"57\" stroke=\"#0f172a\" stroke-width=\"2\"/></g><g transform=\"translate(70,140)\"><polygon points=\"35,13 55,35 35,57 15,35\" fill=\"#0f172a\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"8\" x2=\"35\" y2=\"62\" stroke=\"#0f172a\" stroke-width=\"2\"/></g><rect x=\"146\" y=\"146\" width=\"58\" height=\"58\" fill=\"#f8fafc\" stroke=\"#64748b\" stroke-width=\"2\" stroke-dasharray=\"5,4\" rx=\"6\"/><text x=\"175\" y=\"183\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"800\" fill=\"#475569\">?</text></svg></div><div style=\"font-weight:700;color:#1e293b;\">Pilih gambar yang paling tepat melengkapi kotak tanda tanya (?):</div>",
      "options": [
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><polygon points=\"35,13 55,35 35,57 15,35\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"15\" y1=\"35\" x2=\"55\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"2\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"15\" x2=\"35\" y2=\"55\" stroke=\"#0f172a\" stroke-width=\"3\"/><line x1=\"15\" y1=\"35\" x2=\"55\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"3\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"17\" y1=\"17\" x2=\"53\" y2=\"53\" stroke=\"#0f172a\" stroke-width=\"3\"/><line x1=\"53\" y1=\"17\" x2=\"17\" y2=\"53\" stroke=\"#0f172a\" stroke-width=\"3\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><circle cx=\"35\" cy=\"35\" r=\"4.5\" fill=\"#0f172a\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><polygon points=\"35,13 55,35 35,57 15,35\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"8\" x2=\"35\" y2=\"62\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>"
      ],
      "answer": 4,
      "jawabanBenarTeks": "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><polygon points=\"35,13 55,35 35,57 15,35\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"8\" x2=\"35\" y2=\"62\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
      "explanation": "Setiap baris memakai 3 jenis isian (hitam kecil/penuh, putih berbingkai, dan abu-abu/garis tengah). Baris 3 belah ketupat abu-abu & hitam sudah ada, maka kurang belah ketupat putih dengan garis vertikal penuh.",
      "cite": "Asesmen Pimpinan MA 2018 • Figural No. 29",
      "_homogenVer": 2,
      "_oldAnsHash": "12xtleq"
    },
    {
      "id": "aph5_21",
      "q": "<span style=\"display:inline-block;background:#eef2ff;color:#3730a3;border:1px solid #c7d2fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Figural Matriks 3×3 Visual</span><br><div style=\"text-align:center;margin:10px 0;\"><svg width=\"214\" height=\"214\" viewBox=\"0 0 210 210\" style=\"background:#ffffff;border:2px solid #1e293b;border-radius:8px;box-shadow:0 3px 10px rgba(0,0,0,0.08);\"><g transform=\"translate(0,0)\"><g transform=\"rotate(0 35 35)\"><line x1=\"35\" y1=\"53\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3\"/><polygon points=\"35,13 27,25 43,25\" fill=\"#0f172a\"/></g></g><g transform=\"translate(70,0)\"><g transform=\"rotate(45 35 35)\"><line x1=\"35\" y1=\"53\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3\"/><polygon points=\"35,13 27,25 43,25\" fill=\"#0f172a\"/></g></g><g transform=\"translate(140,0)\"><g transform=\"rotate(90 35 35)\"><line x1=\"35\" y1=\"53\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3\"/><polygon points=\"35,13 27,25 43,25\" fill=\"#0f172a\"/></g></g><g transform=\"translate(0,70)\"><g transform=\"rotate(45 35 35)\"><line x1=\"35\" y1=\"53\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3\"/><polygon points=\"35,13 27,25 43,25\" fill=\"#0f172a\"/></g></g><g transform=\"translate(70,70)\"><g transform=\"rotate(90 35 35)\"><line x1=\"35\" y1=\"53\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3\"/><polygon points=\"35,13 27,25 43,25\" fill=\"#0f172a\"/></g></g><g transform=\"translate(140,70)\"><g transform=\"rotate(135 35 35)\"><line x1=\"35\" y1=\"53\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3\"/><polygon points=\"35,13 27,25 43,25\" fill=\"#0f172a\"/></g></g><g transform=\"translate(0,140)\"><g transform=\"rotate(90 35 35)\"><line x1=\"35\" y1=\"53\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3\"/><polygon points=\"35,13 27,25 43,25\" fill=\"#0f172a\"/></g></g><g transform=\"translate(70,140)\"><g transform=\"rotate(135 35 35)\"><line x1=\"35\" y1=\"53\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3\"/><polygon points=\"35,13 27,25 43,25\" fill=\"#0f172a\"/></g></g><rect x=\"146\" y=\"146\" width=\"58\" height=\"58\" fill=\"#f8fafc\" stroke=\"#64748b\" stroke-width=\"2\" stroke-dasharray=\"5,4\" rx=\"6\"/><text x=\"175\" y=\"183\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"800\" fill=\"#475569\">?</text></svg></div><div style=\"font-weight:700;color:#1e293b;\">Pilih gambar yang paling tepat melengkapi kotak tanda tanya (?):</div>",
      "options": [
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><g transform=\"rotate(270 35 35)\"><line x1=\"35\" y1=\"53\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3\"/><polygon points=\"35,13 27,25 43,25\" fill=\"#0f172a\"/></g></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><g transform=\"rotate(225 35 35)\"><line x1=\"35\" y1=\"53\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3\"/><polygon points=\"35,13 27,25 43,25\" fill=\"#0f172a\"/></g></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><g transform=\"rotate(0 35 35)\"><line x1=\"35\" y1=\"53\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3\"/><polygon points=\"35,13 27,25 43,25\" fill=\"#0f172a\"/></g></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><g transform=\"rotate(180 35 35)\"><line x1=\"35\" y1=\"53\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3\"/><polygon points=\"35,13 27,25 43,25\" fill=\"#0f172a\"/></g></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><g transform=\"rotate(90 35 35)\"><line x1=\"35\" y1=\"53\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3\"/><polygon points=\"35,13 27,25 43,25\" fill=\"#0f172a\"/></g></svg>"
      ],
      "answer": 3,
      "jawabanBenarTeks": "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><g transform=\"rotate(180 35 35)\"><line x1=\"35\" y1=\"53\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3\"/><polygon points=\"35,13 27,25 43,25\" fill=\"#0f172a\"/></g></svg>",
      "explanation": "Panah berputar 45° searah jarum jam setiap geser 1 langkah ke kanan atau ke bawah. Dari 135° + 45° = 180° (mengarah ke bawah).",
      "cite": "Asesmen Pimpinan • Rotasi 45°",
      "_homogenVer": 2,
      "_oldAnsHash": "a65dm3"
    },
    {
      "id": "aph5_22",
      "q": "<span style=\"display:inline-block;background:#eef2ff;color:#3730a3;border:1px solid #c7d2fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Figural Matriks 3×3 Visual</span><br><div style=\"text-align:center;margin:10px 0;\"><svg width=\"214\" height=\"214\" viewBox=\"0 0 210 210\" style=\"background:#ffffff;border:2px solid #1e293b;border-radius:8px;box-shadow:0 3px 10px rgba(0,0,0,0.08);\"><g transform=\"translate(0,0)\"><polygon points=\"35,14 55,53 15,53\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(70,0)\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(140,0)\"><polygon points=\"35,14 52,24 52,46 35,56 18,46 18,24\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(0,70)\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(70,70)\"><polygon points=\"35,14 52,24 52,46 35,56 18,46 18,24\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(140,70)\"><polygon points=\"35,14 55,53 15,53\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(0,140)\"><polygon points=\"35,14 52,24 52,46 35,56 18,46 18,24\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(70,140)\"><polygon points=\"35,14 55,53 15,53\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><rect x=\"146\" y=\"146\" width=\"58\" height=\"58\" fill=\"#f8fafc\" stroke=\"#64748b\" stroke-width=\"2\" stroke-dasharray=\"5,4\" rx=\"6\"/><text x=\"175\" y=\"183\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"800\" fill=\"#475569\">?</text></svg></div><div style=\"font-weight:700;color:#1e293b;\">Pilih gambar yang paling tepat melengkapi kotak tanda tanya (?):</div>",
      "options": [
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><polygon points=\"35,14 55,53 15,53\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><polygon points=\"35,13 55,35 35,57 15,35\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><polygon points=\"35,14 52,24 52,46 35,56 18,46 18,24\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>"
      ],
      "answer": 1,
      "jawabanBenarTeks": "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
      "explanation": "Latin Square jumlah sisi: Segitiga (3 sisi), Persegi (4 sisi), Heksagon (6 sisi). Baris 3 kurang Persegi.",
      "cite": "Asesmen Pimpinan • Poligon Latin Square",
      "_homogenVer": 2,
      "_oldAnsHash": "2hvhz4"
    },
    {
      "id": "aph5_23",
      "q": "<span style=\"display:inline-block;background:#eef2ff;color:#3730a3;border:1px solid #c7d2fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Figural Matriks 3×3 Visual</span><br><div style=\"text-align:center;margin:10px 0;\"><svg width=\"214\" height=\"214\" viewBox=\"0 0 210 210\" style=\"background:#ffffff;border:2px solid #1e293b;border-radius:8px;box-shadow:0 3px 10px rgba(0,0,0,0.08);\"><g transform=\"translate(0,0)\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><circle cx=\"35\" cy=\"35\" r=\"4\" fill=\"#0f172a\"/></g><g transform=\"translate(70,0)\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><circle cx=\"28\" cy=\"35\" r=\"4\" fill=\"#0f172a\"/><circle cx=\"42\" cy=\"35\" r=\"4\" fill=\"#0f172a\"/></g><g transform=\"translate(140,0)\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><circle cx=\"35\" cy=\"26\" r=\"4\" fill=\"#0f172a\"/><circle cx=\"27\" cy=\"41\" r=\"4\" fill=\"#0f172a\"/><circle cx=\"43\" cy=\"41\" r=\"4\" fill=\"#0f172a\"/></g><g transform=\"translate(0,70)\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><circle cx=\"35\" cy=\"35\" r=\"4\" fill=\"#0f172a\"/></g><g transform=\"translate(70,70)\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><circle cx=\"28\" cy=\"35\" r=\"4\" fill=\"#0f172a\"/><circle cx=\"42\" cy=\"35\" r=\"4\" fill=\"#0f172a\"/></g><g transform=\"translate(140,70)\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><circle cx=\"35\" cy=\"26\" r=\"4\" fill=\"#0f172a\"/><circle cx=\"27\" cy=\"41\" r=\"4\" fill=\"#0f172a\"/><circle cx=\"43\" cy=\"41\" r=\"4\" fill=\"#0f172a\"/></g><g transform=\"translate(0,140)\"><polygon points=\"35,13 55,35 35,57 15,35\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><circle cx=\"35\" cy=\"35\" r=\"4\" fill=\"#0f172a\"/></g><g transform=\"translate(70,140)\"><polygon points=\"35,13 55,35 35,57 15,35\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><circle cx=\"28\" cy=\"35\" r=\"4\" fill=\"#0f172a\"/><circle cx=\"42\" cy=\"35\" r=\"4\" fill=\"#0f172a\"/></g><rect x=\"146\" y=\"146\" width=\"58\" height=\"58\" fill=\"#f8fafc\" stroke=\"#64748b\" stroke-width=\"2\" stroke-dasharray=\"5,4\" rx=\"6\"/><text x=\"175\" y=\"183\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"800\" fill=\"#475569\">?</text></svg></div><div style=\"font-weight:700;color:#1e293b;\">Pilih gambar yang paling tepat melengkapi kotak tanda tanya (?):</div>",
      "options": [
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><polygon points=\"35,13 55,35 35,57 15,35\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><circle cx=\"35\" cy=\"26\" r=\"4\" fill=\"#0f172a\"/><circle cx=\"27\" cy=\"41\" r=\"4\" fill=\"#0f172a\"/><circle cx=\"43\" cy=\"41\" r=\"4\" fill=\"#0f172a\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><circle cx=\"35\" cy=\"26\" r=\"4\" fill=\"#0f172a\"/><circle cx=\"27\" cy=\"41\" r=\"4\" fill=\"#0f172a\"/><circle cx=\"43\" cy=\"41\" r=\"4\" fill=\"#0f172a\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><polygon points=\"35,13 55,35 35,57 15,35\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><circle cx=\"28\" cy=\"35\" r=\"4\" fill=\"#0f172a\"/><circle cx=\"42\" cy=\"35\" r=\"4\" fill=\"#0f172a\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><polygon points=\"35,13 55,35 35,57 15,35\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><circle cx=\"35\" cy=\"35\" r=\"4\" fill=\"#0f172a\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><circle cx=\"35\" cy=\"26\" r=\"4\" fill=\"#0f172a\"/><circle cx=\"27\" cy=\"41\" r=\"4\" fill=\"#0f172a\"/><circle cx=\"43\" cy=\"41\" r=\"4\" fill=\"#0f172a\"/></svg>"
      ],
      "answer": 0,
      "jawabanBenarTeks": "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><polygon points=\"35,13 55,35 35,57 15,35\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><circle cx=\"35\" cy=\"26\" r=\"4\" fill=\"#0f172a\"/><circle cx=\"27\" cy=\"41\" r=\"4\" fill=\"#0f172a\"/><circle cx=\"43\" cy=\"41\" r=\"4\" fill=\"#0f172a\"/></svg>",
      "explanation": "Bentuk mengikuti baris (Baris 3 = Belah ketupat), jumlah titik mengikuti kolom (Kolom 1=1, Kolom 2=2, Kolom 3=3 titik).",
      "cite": "Asesmen Pimpinan • Hitungan Elemen",
      "_homogenVer": 2,
      "_oldAnsHash": "s5o670"
    },
    {
      "id": "aph5_24",
      "q": "<span style=\"display:inline-block;background:#eef2ff;color:#3730a3;border:1px solid #c7d2fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Figural Matriks 3×3 Visual</span><br><div style=\"text-align:center;margin:10px 0;\"><svg width=\"214\" height=\"214\" viewBox=\"0 0 210 210\" style=\"background:#ffffff;border:2px solid #1e293b;border-radius:8px;box-shadow:0 3px 10px rgba(0,0,0,0.08);\"><g transform=\"translate(0,0)\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"16\" y1=\"16\" x2=\"54\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(70,0)\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"54\" y1=\"16\" x2=\"16\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(140,0)\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"17\" y1=\"17\" x2=\"53\" y2=\"53\" stroke=\"#0f172a\" stroke-width=\"3\"/><line x1=\"53\" y1=\"17\" x2=\"17\" y2=\"53\" stroke=\"#0f172a\" stroke-width=\"3\"/></g><g transform=\"translate(0,70)\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(70,70)\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"16\" y1=\"35\" x2=\"54\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(140,70)\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"15\" x2=\"35\" y2=\"55\" stroke=\"#0f172a\" stroke-width=\"3\"/><line x1=\"15\" y1=\"35\" x2=\"55\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"3\"/></g><g transform=\"translate(0,140)\"><polygon points=\"35,13 55,35 35,57 15,35\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"13\" x2=\"35\" y2=\"57\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(70,140)\"><polygon points=\"35,13 55,35 35,57 15,35\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"15\" y1=\"35\" x2=\"55\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><rect x=\"146\" y=\"146\" width=\"58\" height=\"58\" fill=\"#f8fafc\" stroke=\"#64748b\" stroke-width=\"2\" stroke-dasharray=\"5,4\" rx=\"6\"/><text x=\"175\" y=\"183\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"800\" fill=\"#475569\">?</text></svg></div><div style=\"font-weight:700;color:#1e293b;\">Pilih gambar yang paling tepat melengkapi kotak tanda tanya (?):</div>",
      "options": [
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"15\" x2=\"35\" y2=\"55\" stroke=\"#0f172a\" stroke-width=\"3\"/><line x1=\"15\" y1=\"35\" x2=\"55\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"3\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><polygon points=\"35,13 55,35 35,57 15,35\" fill=\"#0f172a\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><polygon points=\"35,13 55,35 35,57 15,35\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"15\" x2=\"35\" y2=\"55\" stroke=\"#0f172a\" stroke-width=\"3\"/><line x1=\"15\" y1=\"35\" x2=\"55\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"3\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><polygon points=\"35,13 55,35 35,57 15,35\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"13\" x2=\"35\" y2=\"57\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"15\" y1=\"35\" x2=\"55\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>"
      ],
      "answer": 4,
      "jawabanBenarTeks": "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><polygon points=\"35,13 55,35 35,57 15,35\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"13\" x2=\"35\" y2=\"57\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"15\" y1=\"35\" x2=\"55\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
      "explanation": "Superposisi: Kolom 3 adalah gabungan garis dari Kolom 1 dan Kolom 2 di dalam bentuk barisnya (Belah ketupat dengan garis vertikal + horizontal).",
      "cite": "Asesmen Pimpinan • Superposisi Garis",
      "_homogenVer": 2,
      "_oldAnsHash": "o18agn"
    },
    {
      "id": "aph5_25",
      "q": "<span style=\"display:inline-block;background:#eef2ff;color:#3730a3;border:1px solid #c7d2fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Figural Matriks 3×3 Visual</span><br><div style=\"text-align:center;margin:10px 0;\"><svg width=\"214\" height=\"214\" viewBox=\"0 0 210 210\" style=\"background:#ffffff;border:2px solid #1e293b;border-radius:8px;box-shadow:0 3px 10px rgba(0,0,0,0.08);\"><g transform=\"translate(0,0)\"><g transform=\"rotate(0 35 35)\"><line x1=\"35\" y1=\"53\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3\"/><polygon points=\"35,13 27,25 43,25\" fill=\"#0f172a\"/></g></g><g transform=\"translate(70,0)\"><g transform=\"rotate(90 35 35)\"><line x1=\"35\" y1=\"53\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3\"/><polygon points=\"35,13 27,25 43,25\" fill=\"#0f172a\"/></g></g><g transform=\"translate(140,0)\"><g transform=\"rotate(180 35 35)\"><line x1=\"35\" y1=\"53\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3\"/><polygon points=\"35,13 27,25 43,25\" fill=\"#0f172a\"/></g></g><g transform=\"translate(0,70)\"><g transform=\"rotate(180 35 35)\"><line x1=\"35\" y1=\"53\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3\"/><polygon points=\"35,13 27,25 43,25\" fill=\"#0f172a\"/></g></g><g transform=\"translate(70,70)\"><g transform=\"rotate(270 35 35)\"><line x1=\"35\" y1=\"53\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3\"/><polygon points=\"35,13 27,25 43,25\" fill=\"#0f172a\"/></g></g><g transform=\"translate(140,70)\"><g transform=\"rotate(0 35 35)\"><line x1=\"35\" y1=\"53\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3\"/><polygon points=\"35,13 27,25 43,25\" fill=\"#0f172a\"/></g></g><g transform=\"translate(0,140)\"><g transform=\"rotate(90 35 35)\"><line x1=\"35\" y1=\"53\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3\"/><polygon points=\"35,13 27,25 43,25\" fill=\"#0f172a\"/></g></g><g transform=\"translate(70,140)\"><g transform=\"rotate(180 35 35)\"><line x1=\"35\" y1=\"53\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3\"/><polygon points=\"35,13 27,25 43,25\" fill=\"#0f172a\"/></g></g><rect x=\"146\" y=\"146\" width=\"58\" height=\"58\" fill=\"#f8fafc\" stroke=\"#64748b\" stroke-width=\"2\" stroke-dasharray=\"5,4\" rx=\"6\"/><text x=\"175\" y=\"183\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"800\" fill=\"#475569\">?</text></svg></div><div style=\"font-weight:700;color:#1e293b;\">Pilih gambar yang paling tepat melengkapi kotak tanda tanya (?):</div>",
      "options": [
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><g transform=\"rotate(270 35 35)\"><line x1=\"35\" y1=\"53\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3\"/><polygon points=\"35,13 27,25 43,25\" fill=\"#0f172a\"/></g></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><g transform=\"rotate(45 35 35)\"><line x1=\"35\" y1=\"53\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3\"/><polygon points=\"35,13 27,25 43,25\" fill=\"#0f172a\"/></g></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><g transform=\"rotate(90 35 35)\"><line x1=\"35\" y1=\"53\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3\"/><polygon points=\"35,13 27,25 43,25\" fill=\"#0f172a\"/></g></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><g transform=\"rotate(180 35 35)\"><line x1=\"35\" y1=\"53\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3\"/><polygon points=\"35,13 27,25 43,25\" fill=\"#0f172a\"/></g></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><g transform=\"rotate(0 35 35)\"><line x1=\"35\" y1=\"53\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3\"/><polygon points=\"35,13 27,25 43,25\" fill=\"#0f172a\"/></g></svg>"
      ],
      "answer": 0,
      "jawabanBenarTeks": "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><g transform=\"rotate(270 35 35)\"><line x1=\"35\" y1=\"53\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3\"/><polygon points=\"35,13 27,25 43,25\" fill=\"#0f172a\"/></g></svg>",
      "explanation": "Dalam setiap baris, panah berputar searah jarum jam +90° per kolom. Pada Baris 3: kanan (90°) -> bawah (180°) -> kiri (270°).",
      "cite": "Asesmen Pimpinan • Rotasi Baris",
      "_homogenVer": 2,
      "_oldAnsHash": "4bdr9n"
    },
    {
      "id": "aph5_26",
      "q": "<span style=\"display:inline-block;background:#eef2ff;color:#3730a3;border:1px solid #c7d2fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Figural Matriks 3×3 Visual</span><br><div style=\"text-align:center;margin:10px 0;\"><svg width=\"214\" height=\"214\" viewBox=\"0 0 210 210\" style=\"background:#ffffff;border:2px solid #1e293b;border-radius:8px;box-shadow:0 3px 10px rgba(0,0,0,0.08);\"><g transform=\"translate(0,0)\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">A</text></g><g transform=\"translate(70,0)\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">B</text></g><g transform=\"translate(140,0)\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">C</text></g><g transform=\"translate(0,70)\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">B</text></g><g transform=\"translate(70,70)\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">C</text></g><g transform=\"translate(140,70)\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">D</text></g><g transform=\"translate(0,140)\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">C</text></g><g transform=\"translate(70,140)\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">D</text></g><rect x=\"146\" y=\"146\" width=\"58\" height=\"58\" fill=\"#f8fafc\" stroke=\"#64748b\" stroke-width=\"2\" stroke-dasharray=\"5,4\" rx=\"6\"/><text x=\"175\" y=\"183\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"800\" fill=\"#475569\">?</text></svg></div><div style=\"font-weight:700;color:#1e293b;\">Pilih gambar yang paling tepat melengkapi kotak tanda tanya (?):</div>",
      "options": [
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">A</text></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">F</text></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">B</text></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">G</text></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">E</text></svg>"
      ],
      "answer": 4,
      "jawabanBenarTeks": "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">E</text></svg>",
      "explanation": "Setiap langkah ke kanan dan ke bawah huruf maju 1 urutan alfabet: C, D, E.",
      "cite": "Asesmen Pimpinan • Matriks Huruf",
      "_homogenVer": 2,
      "_oldAnsHash": "1lt3bcb"
    },
    {
      "id": "aph5_27",
      "q": "<span style=\"display:inline-block;background:#eef2ff;color:#3730a3;border:1px solid #c7d2fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Figural Matriks 3×3 Visual</span><br><div style=\"text-align:center;margin:10px 0;\"><svg width=\"214\" height=\"214\" viewBox=\"0 0 210 210\" style=\"background:#ffffff;border:2px solid #1e293b;border-radius:8px;box-shadow:0 3px 10px rgba(0,0,0,0.08);\"><g transform=\"translate(0,0)\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">2</text></g><g transform=\"translate(70,0)\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">4</text></g><g transform=\"translate(140,0)\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">6</text></g><g transform=\"translate(0,70)\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">3</text></g><g transform=\"translate(70,70)\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">6</text></g><g transform=\"translate(140,70)\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">9</text></g><g transform=\"translate(0,140)\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">4</text></g><g transform=\"translate(70,140)\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">8</text></g><rect x=\"146\" y=\"146\" width=\"58\" height=\"58\" fill=\"#f8fafc\" stroke=\"#64748b\" stroke-width=\"2\" stroke-dasharray=\"5,4\" rx=\"6\"/><text x=\"175\" y=\"183\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"800\" fill=\"#475569\">?</text></svg></div><div style=\"font-weight:700;color:#1e293b;\">Pilih gambar yang paling tepat melengkapi kotak tanda tanya (?):</div>",
      "options": [
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">16</text></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">14</text></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">12</text></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">10</text></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">24</text></svg>"
      ],
      "answer": 2,
      "jawabanBenarTeks": "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">12</text></svg>",
      "explanation": "Kolom 1 + Kolom 2 = Kolom 3 (atau kelipatan 4: 4, 8, 12). Jadi 4 + 8 = 12.",
      "cite": "Asesmen Pimpinan • Matriks Bilangan",
      "_homogenVer": 2,
      "_oldAnsHash": "z31kax"
    },
    {
      "id": "aph5_28",
      "q": "<span style=\"display:inline-block;background:#eef2ff;color:#3730a3;border:1px solid #c7d2fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Figural Matriks 3×3 Visual</span><br><div style=\"text-align:center;margin:10px 0;\"><svg width=\"214\" height=\"214\" viewBox=\"0 0 210 210\" style=\"background:#ffffff;border:2px solid #1e293b;border-radius:8px;box-shadow:0 3px 10px rgba(0,0,0,0.08);\"><g transform=\"translate(0,0)\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><circle cx=\"35\" cy=\"35\" r=\"10\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\"/></g><g transform=\"translate(70,0)\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><circle cx=\"35\" cy=\"35\" r=\"10\" fill=\"#0f172a\"/></g><g transform=\"translate(140,0)\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#0f172a\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><circle cx=\"35\" cy=\"35\" r=\"10\" fill=\"#ffffff\"/></g><g transform=\"translate(0,70)\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><rect x=\"25\" y=\"25\" width=\"20\" height=\"20\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\"/></g><g transform=\"translate(70,70)\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><rect x=\"25\" y=\"25\" width=\"20\" height=\"20\" fill=\"#0f172a\"/></g><g transform=\"translate(140,70)\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#0f172a\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><rect x=\"25\" y=\"25\" width=\"20\" height=\"20\" fill=\"#ffffff\"/></g><g transform=\"translate(0,140)\"><polygon points=\"35,14 55,53 15,53\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><polygon points=\"35,25 45,47 25,47\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\"/></g><g transform=\"translate(70,140)\"><polygon points=\"35,14 55,53 15,53\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><polygon points=\"35,25 45,47 25,47\" fill=\"#0f172a\"/></g><rect x=\"146\" y=\"146\" width=\"58\" height=\"58\" fill=\"#f8fafc\" stroke=\"#64748b\" stroke-width=\"2\" stroke-dasharray=\"5,4\" rx=\"6\"/><text x=\"175\" y=\"183\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"800\" fill=\"#475569\">?</text></svg></div><div style=\"font-weight:700;color:#1e293b;\">Pilih gambar yang paling tepat melengkapi kotak tanda tanya (?):</div>",
      "options": [
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><polygon points=\"35,14 55,53 15,53\" fill=\"#0f172a\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><polygon points=\"35,25 45,47 25,47\" fill=\"#ffffff\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#0f172a\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><rect x=\"25\" y=\"25\" width=\"20\" height=\"20\" fill=\"#ffffff\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><polygon points=\"35,14 55,53 15,53\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><polygon points=\"35,14 55,53 15,53\" fill=\"#0f172a\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><polygon points=\"35,14 55,53 15,53\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><polygon points=\"35,25 45,47 25,47\" fill=\"#0f172a\"/></svg>"
      ],
      "answer": 0,
      "jawabanBenarTeks": "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><polygon points=\"35,14 55,53 15,53\" fill=\"#0f172a\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><polygon points=\"35,25 45,47 25,47\" fill=\"#ffffff\"/></svg>",
      "explanation": "Kolom 1: luar putih dalam putih; Kolom 2: luar putih dalam hitam; Kolom 3: luar hitam dalam putih. Baris 3 berbentuk segitiga.",
      "cite": "Asesmen Pimpinan • Inversi Warna Dalam-Luar",
      "_homogenVer": 2,
      "_oldAnsHash": "166oboy"
    },
    {
      "id": "aph5_29",
      "q": "<span style=\"display:inline-block;background:#eef2ff;color:#3730a3;border:1px solid #c7d2fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Figural Matriks 3×3 Visual</span><br><div style=\"text-align:center;margin:10px 0;\"><svg width=\"214\" height=\"214\" viewBox=\"0 0 210 210\" style=\"background:#ffffff;border:2px solid #1e293b;border-radius:8px;box-shadow:0 3px 10px rgba(0,0,0,0.08);\"><g transform=\"translate(0,0)\"><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></g><g transform=\"translate(70,0)\"><line x1=\"30\" y1=\"16\" x2=\"30\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"40\" y1=\"16\" x2=\"40\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></g><g transform=\"translate(140,0)\"><line x1=\"25\" y1=\"16\" x2=\"25\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"45\" y1=\"16\" x2=\"45\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></g><g transform=\"translate(0,70)\"><line x1=\"30\" y1=\"16\" x2=\"30\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"40\" y1=\"16\" x2=\"40\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></g><g transform=\"translate(70,70)\"><line x1=\"25\" y1=\"16\" x2=\"25\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"45\" y1=\"16\" x2=\"45\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></g><g transform=\"translate(140,70)\"><line x1=\"20\" y1=\"16\" x2=\"20\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"30\" y1=\"16\" x2=\"30\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"40\" y1=\"16\" x2=\"40\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"50\" y1=\"16\" x2=\"50\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></g><g transform=\"translate(0,140)\"><line x1=\"25\" y1=\"16\" x2=\"25\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"45\" y1=\"16\" x2=\"45\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></g><g transform=\"translate(70,140)\"><line x1=\"20\" y1=\"16\" x2=\"20\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"30\" y1=\"16\" x2=\"30\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"40\" y1=\"16\" x2=\"40\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"50\" y1=\"16\" x2=\"50\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></g><rect x=\"146\" y=\"146\" width=\"58\" height=\"58\" fill=\"#f8fafc\" stroke=\"#64748b\" stroke-width=\"2\" stroke-dasharray=\"5,4\" rx=\"6\"/><text x=\"175\" y=\"183\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"800\" fill=\"#475569\">?</text></svg></div><div style=\"font-weight:700;color:#1e293b;\">Pilih gambar yang paling tepat melengkapi kotak tanda tanya (?):</div>",
      "options": [
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><line x1=\"25\" y1=\"16\" x2=\"25\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"45\" y1=\"16\" x2=\"45\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><line x1=\"16\" y1=\"15\" x2=\"54\" y2=\"15\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"16\" y1=\"25\" x2=\"54\" y2=\"25\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"16\" y1=\"35\" x2=\"54\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"16\" y1=\"45\" x2=\"54\" y2=\"45\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"16\" y1=\"55\" x2=\"54\" y2=\"55\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><line x1=\"20\" y1=\"16\" x2=\"20\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"30\" y1=\"16\" x2=\"30\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"40\" y1=\"16\" x2=\"40\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"50\" y1=\"16\" x2=\"50\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><line x1=\"15\" y1=\"16\" x2=\"15\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"25\" y1=\"16\" x2=\"25\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"45\" y1=\"16\" x2=\"45\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"55\" y1=\"16\" x2=\"55\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><line x1=\"30\" y1=\"16\" x2=\"30\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"40\" y1=\"16\" x2=\"40\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></svg>"
      ],
      "answer": 3,
      "jawabanBenarTeks": "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><line x1=\"15\" y1=\"16\" x2=\"15\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"25\" y1=\"16\" x2=\"25\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"45\" y1=\"16\" x2=\"45\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"55\" y1=\"16\" x2=\"55\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></svg>",
      "explanation": "Jumlah garis vertikal bertambah 1 tiap langkah ke kanan dan ke bawah: Baris 3 = 3, 4, 5 garis vertikal.",
      "cite": "Asesmen Pimpinan • Deret Garis",
      "_homogenVer": 2,
      "_oldAnsHash": "rix3jz"
    },
    {
      "id": "aph5_30",
      "q": "<span style=\"display:inline-block;background:#eef2ff;color:#3730a3;border:1px solid #c7d2fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Figural Matriks 3×3 Visual</span><br><div style=\"text-align:center;margin:10px 0;\"><svg width=\"214\" height=\"214\" viewBox=\"0 0 210 210\" style=\"background:#ffffff;border:2px solid #1e293b;border-radius:8px;box-shadow:0 3px 10px rgba(0,0,0,0.08);\"><g transform=\"translate(0,0)\"><circle cx=\"35\" cy=\"35\" r=\"20\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"15\" x2=\"35\" y2=\"55\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><line x1=\"15\" y1=\"35\" x2=\"55\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><path d=\"M35,35 L35,15 A20,20 0 0,1 55,35 Z\" fill=\"#0f172a\"/></g><g transform=\"translate(70,0)\"><circle cx=\"35\" cy=\"35\" r=\"20\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"15\" x2=\"35\" y2=\"55\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><line x1=\"15\" y1=\"35\" x2=\"55\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><path d=\"M35,35 L35,55 A20,20 0 0,1 15,35 Z\" fill=\"#0f172a\"/></g><g transform=\"translate(140,0)\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><path d=\"M35,35 L35,15 A20,20 0 0,1 55,35 Z\" fill=\"#0f172a\"/><path d=\"M35,35 L35,55 A20,20 0 0,1 15,35 Z\" fill=\"#0f172a\"/></g><g transform=\"translate(0,70)\"><circle cx=\"35\" cy=\"35\" r=\"20\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"15\" x2=\"35\" y2=\"55\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><line x1=\"15\" y1=\"35\" x2=\"55\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><path d=\"M35,35 L55,35 A20,20 0 0,1 35,55 Z\" fill=\"#0f172a\"/></g><g transform=\"translate(70,70)\"><circle cx=\"35\" cy=\"35\" r=\"20\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"15\" x2=\"35\" y2=\"55\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><line x1=\"15\" y1=\"35\" x2=\"55\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><path d=\"M35,35 L15,35 A20,20 0 0,1 35,15 Z\" fill=\"#0f172a\"/></g><g transform=\"translate(140,70)\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><path d=\"M35,35 L55,35 A20,20 0 0,1 35,55 Z\" fill=\"#0f172a\"/><path d=\"M35,35 L15,35 A20,20 0 0,1 35,15 Z\" fill=\"#0f172a\"/></g><g transform=\"translate(0,140)\"><circle cx=\"35\" cy=\"35\" r=\"20\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"15\" x2=\"35\" y2=\"55\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><line x1=\"15\" y1=\"35\" x2=\"55\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><path d=\"M35,35 L35,15 A20,20 0 0,1 55,35 Z\" fill=\"#0f172a\"/></g><g transform=\"translate(70,140)\"><circle cx=\"35\" cy=\"35\" r=\"20\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"15\" x2=\"35\" y2=\"55\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><line x1=\"15\" y1=\"35\" x2=\"55\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><path d=\"M35,35 L55,35 A20,20 0 0,1 35,55 Z\" fill=\"#0f172a\"/></g><rect x=\"146\" y=\"146\" width=\"58\" height=\"58\" fill=\"#f8fafc\" stroke=\"#64748b\" stroke-width=\"2\" stroke-dasharray=\"5,4\" rx=\"6\"/><text x=\"175\" y=\"183\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"800\" fill=\"#475569\">?</text></svg></div><div style=\"font-weight:700;color:#1e293b;\">Pilih gambar yang paling tepat melengkapi kotak tanda tanya (?):</div>",
      "options": [
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><path d=\"M35,15 A20,20 0 0,1 35,55 Z\" fill=\"#0f172a\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><circle cx=\"35\" cy=\"35\" r=\"20\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"15\" x2=\"35\" y2=\"55\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><line x1=\"15\" y1=\"35\" x2=\"55\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><path d=\"M35,35 L15,35 A20,20 0 0,1 35,15 Z\" fill=\"#0f172a\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><circle cx=\"35\" cy=\"35\" r=\"20\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"15\" x2=\"35\" y2=\"55\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><line x1=\"15\" y1=\"35\" x2=\"55\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><path d=\"M35,35 L35,55 A20,20 0 0,1 15,35 Z\" fill=\"#0f172a\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><path d=\"M35,15 A20,20 0 0,0 35,55 Z\" fill=\"#0f172a\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#0f172a\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>"
      ],
      "answer": 0,
      "jawabanBenarTeks": "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><path d=\"M35,15 A20,20 0 0,1 35,55 Z\" fill=\"#0f172a\"/></svg>",
      "explanation": "Kolom 3 adalah gabungan juring hitam Kolom 1 (kanan-atas) dan Kolom 2 (kanan-bawah) -> membentuk setengah lingkaran kanan hitam.",
      "cite": "Asesmen Pimpinan • Gabungan Juring",
      "_homogenVer": 2,
      "_oldAnsHash": "yt759v"
    },
    {
      "id": "aph5_31",
      "q": "<span style=\"display:inline-block;background:#eef2ff;color:#3730a3;border:1px solid #c7d2fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Figural Matriks 3×3 Visual</span><br><div style=\"text-align:center;margin:10px 0;\"><svg width=\"214\" height=\"214\" viewBox=\"0 0 210 210\" style=\"background:#ffffff;border:2px solid #1e293b;border-radius:8px;box-shadow:0 3px 10px rgba(0,0,0,0.08);\"><g transform=\"translate(0,0)\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">P</text></g><g transform=\"translate(70,0)\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">Q</text></g><g transform=\"translate(140,0)\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">R</text></g><g transform=\"translate(0,70)\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">Q</text></g><g transform=\"translate(70,70)\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">R</text></g><g transform=\"translate(140,70)\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">P</text></g><g transform=\"translate(0,140)\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">R</text></g><g transform=\"translate(70,140)\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">P</text></g><rect x=\"146\" y=\"146\" width=\"58\" height=\"58\" fill=\"#f8fafc\" stroke=\"#64748b\" stroke-width=\"2\" stroke-dasharray=\"5,4\" rx=\"6\"/><text x=\"175\" y=\"183\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"800\" fill=\"#475569\">?</text></svg></div><div style=\"font-weight:700;color:#1e293b;\">Pilih gambar yang paling tepat melengkapi kotak tanda tanya (?):</div>",
      "options": [
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">R</text></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">Q</text></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">S</text></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">PQ</text></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">P</text></svg>"
      ],
      "answer": 1,
      "jawabanBenarTeks": "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">Q</text></svg>",
      "explanation": "Latin Square P, Q, R. Baris 3 sudah memiliki R dan P, sehingga kotak terakhir adalah Q.",
      "cite": "Asesmen Pimpinan • Latin Square",
      "_homogenVer": 2,
      "_oldAnsHash": "15zu94n"
    },
    {
      "id": "aph5_32",
      "q": "<span style=\"display:inline-block;background:#eef2ff;color:#3730a3;border:1px solid #c7d2fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Figural Matriks 3×3 Visual</span><br><div style=\"text-align:center;margin:10px 0;\"><svg width=\"214\" height=\"214\" viewBox=\"0 0 210 210\" style=\"background:#ffffff;border:2px solid #1e293b;border-radius:8px;box-shadow:0 3px 10px rgba(0,0,0,0.08);\"><g transform=\"translate(0,0)\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><g transform=\"rotate(45 35 35)\"><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"35\" y1=\"35\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3.5\"/><circle cx=\"35\" cy=\"35\" r=\"4\" fill=\"#0f172a\"/></g></g><g transform=\"translate(70,0)\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><g transform=\"rotate(135 35 35)\"><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"35\" y1=\"35\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3.5\"/><circle cx=\"35\" cy=\"35\" r=\"4\" fill=\"#0f172a\"/></g></g><g transform=\"translate(140,0)\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><g transform=\"rotate(225 35 35)\"><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"35\" y1=\"35\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3.5\"/><circle cx=\"35\" cy=\"35\" r=\"4\" fill=\"#0f172a\"/></g></g><g transform=\"translate(0,70)\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><g transform=\"rotate(135 35 35)\"><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"35\" y1=\"35\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3.5\"/><circle cx=\"35\" cy=\"35\" r=\"4\" fill=\"#0f172a\"/></g></g><g transform=\"translate(70,70)\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><g transform=\"rotate(225 35 35)\"><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"35\" y1=\"35\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3.5\"/><circle cx=\"35\" cy=\"35\" r=\"4\" fill=\"#0f172a\"/></g></g><g transform=\"translate(140,70)\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><g transform=\"rotate(315 35 35)\"><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"35\" y1=\"35\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3.5\"/><circle cx=\"35\" cy=\"35\" r=\"4\" fill=\"#0f172a\"/></g></g><g transform=\"translate(0,140)\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><g transform=\"rotate(225 35 35)\"><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"35\" y1=\"35\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3.5\"/><circle cx=\"35\" cy=\"35\" r=\"4\" fill=\"#0f172a\"/></g></g><g transform=\"translate(70,140)\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><g transform=\"rotate(315 35 35)\"><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"35\" y1=\"35\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3.5\"/><circle cx=\"35\" cy=\"35\" r=\"4\" fill=\"#0f172a\"/></g></g><rect x=\"146\" y=\"146\" width=\"58\" height=\"58\" fill=\"#f8fafc\" stroke=\"#64748b\" stroke-width=\"2\" stroke-dasharray=\"5,4\" rx=\"6\"/><text x=\"175\" y=\"183\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"800\" fill=\"#475569\">?</text></svg></div><div style=\"font-weight:700;color:#1e293b;\">Pilih gambar yang paling tepat melengkapi kotak tanda tanya (?):</div>",
      "options": [
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><g transform=\"rotate(45 35 35)\"><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"35\" y1=\"35\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3.5\"/><circle cx=\"35\" cy=\"35\" r=\"4\" fill=\"#0f172a\"/></g></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><g transform=\"rotate(135 35 35)\"><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"35\" y1=\"35\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3.5\"/><circle cx=\"35\" cy=\"35\" r=\"4\" fill=\"#0f172a\"/></g></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><g transform=\"rotate(0 35 35)\"><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"35\" y1=\"35\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3.5\"/><circle cx=\"35\" cy=\"35\" r=\"4\" fill=\"#0f172a\"/></g></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><g transform=\"rotate(180 35 35)\"><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"35\" y1=\"35\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3.5\"/><circle cx=\"35\" cy=\"35\" r=\"4\" fill=\"#0f172a\"/></g></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><g transform=\"rotate(90 35 35)\"><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"35\" y1=\"35\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3.5\"/><circle cx=\"35\" cy=\"35\" r=\"4\" fill=\"#0f172a\"/></g></svg>"
      ],
      "answer": 0,
      "jawabanBenarTeks": "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><g transform=\"rotate(45 35 35)\"><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2\"/><line x1=\"35\" y1=\"35\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3.5\"/><circle cx=\"35\" cy=\"35\" r=\"4\" fill=\"#0f172a\"/></g></svg>",
      "explanation": "Jarum berputar +90° searah jarum jam tiap langkah. Dari 315° + 90° = 405° ≡ 45° (kanan-atas).",
      "cite": "Asesmen Pimpinan • Rotasi Diagonal",
      "_homogenVer": 2,
      "_oldAnsHash": "ebehie"
    },
    {
      "id": "aph5_33",
      "q": "<span style=\"display:inline-block;background:#eef2ff;color:#3730a3;border:1px solid #c7d2fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Figural Matriks 3×3 Visual</span><br><div style=\"text-align:center;margin:10px 0;\"><svg width=\"214\" height=\"214\" viewBox=\"0 0 210 210\" style=\"background:#ffffff;border:2px solid #1e293b;border-radius:8px;box-shadow:0 3px 10px rgba(0,0,0,0.08);\"><g transform=\"translate(0,0)\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><rect x=\"16\" y=\"16\" width=\"19\" height=\"19\" fill=\"#0f172a\"/></g><g transform=\"translate(70,0)\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><rect x=\"35\" y=\"16\" width=\"19\" height=\"19\" fill=\"#0f172a\"/></g><g transform=\"translate(140,0)\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><rect x=\"16\" y=\"16\" width=\"38\" height=\"19\" fill=\"#0f172a\"/></g><g transform=\"translate(0,70)\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><rect x=\"16\" y=\"35\" width=\"19\" height=\"19\" fill=\"#0f172a\"/></g><g transform=\"translate(70,70)\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><rect x=\"35\" y=\"35\" width=\"19\" height=\"19\" fill=\"#0f172a\"/></g><g transform=\"translate(140,70)\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><rect x=\"16\" y=\"35\" width=\"38\" height=\"19\" fill=\"#0f172a\"/></g><g transform=\"translate(0,140)\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><rect x=\"16\" y=\"16\" width=\"19\" height=\"19\" fill=\"#0f172a\"/></g><g transform=\"translate(70,140)\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><rect x=\"16\" y=\"35\" width=\"19\" height=\"19\" fill=\"#0f172a\"/></g><rect x=\"146\" y=\"146\" width=\"58\" height=\"58\" fill=\"#f8fafc\" stroke=\"#64748b\" stroke-width=\"2\" stroke-dasharray=\"5,4\" rx=\"6\"/><text x=\"175\" y=\"183\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"800\" fill=\"#475569\">?</text></svg></div><div style=\"font-weight:700;color:#1e293b;\">Pilih gambar yang paling tepat melengkapi kotak tanda tanya (?):</div>",
      "options": [
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><rect x=\"16\" y=\"16\" width=\"19\" height=\"38\" fill=\"#0f172a\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><rect x=\"35\" y=\"16\" width=\"19\" height=\"38\" fill=\"#0f172a\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><rect x=\"16\" y=\"16\" width=\"38\" height=\"19\" fill=\"#0f172a\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#0f172a\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>"
      ],
      "answer": 1,
      "jawabanBenarTeks": "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><rect x=\"16\" y=\"16\" width=\"19\" height=\"38\" fill=\"#0f172a\"/></svg>",
      "explanation": "Kolom 3 adalah gabungan blok hitam Kolom 1 (kiri-atas) dan Kolom 2 (kiri-bawah) -> membentuk setengah kotak sisi kiri hitam.",
      "cite": "Asesmen Pimpinan • Gabungan Blok",
      "_homogenVer": 2,
      "_oldAnsHash": "19fwe8r"
    },
    {
      "id": "aph5_34",
      "q": "<span style=\"display:inline-block;background:#eef2ff;color:#3730a3;border:1px solid #c7d2fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Figural Matriks 3×3 Visual</span><br><div style=\"text-align:center;margin:10px 0;\"><svg width=\"214\" height=\"214\" viewBox=\"0 0 210 210\" style=\"background:#ffffff;border:2px solid #1e293b;border-radius:8px;box-shadow:0 3px 10px rgba(0,0,0,0.08);\"><g transform=\"translate(0,0)\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">1</text></g><g transform=\"translate(70,0)\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">3</text></g><g transform=\"translate(140,0)\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">4</text></g><g transform=\"translate(0,70)\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">2</text></g><g transform=\"translate(70,70)\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">5</text></g><g transform=\"translate(140,70)\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">7</text></g><g transform=\"translate(0,140)\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">6</text></g><g transform=\"translate(70,140)\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">3</text></g><rect x=\"146\" y=\"146\" width=\"58\" height=\"58\" fill=\"#f8fafc\" stroke=\"#64748b\" stroke-width=\"2\" stroke-dasharray=\"5,4\" rx=\"6\"/><text x=\"175\" y=\"183\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"800\" fill=\"#475569\">?</text></svg></div><div style=\"font-weight:700;color:#1e293b;\">Pilih gambar yang paling tepat melengkapi kotak tanda tanya (?):</div>",
      "options": [
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">3</text></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">8</text></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">10</text></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">18</text></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">9</text></svg>"
      ],
      "answer": 4,
      "jawabanBenarTeks": "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">9</text></svg>",
      "explanation": "Kolom 1 + Kolom 2 = Kolom 3 (1+3=4, 2+5=7, 6+3=9).",
      "cite": "Asesmen Pimpinan • Penjumlahan Matriks",
      "_homogenVer": 2,
      "_oldAnsHash": "2l8bkv"
    },
    {
      "id": "aph5_35",
      "q": "<span style=\"display:inline-block;background:#eef2ff;color:#3730a3;border:1px solid #c7d2fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Figural Matriks 3×3 Visual</span><br><div style=\"text-align:center;margin:10px 0;\"><svg width=\"214\" height=\"214\" viewBox=\"0 0 210 210\" style=\"background:#ffffff;border:2px solid #1e293b;border-radius:8px;box-shadow:0 3px 10px rgba(0,0,0,0.08);\"><g transform=\"translate(0,0)\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(70,0)\"><polygon points=\"35,14 55,53 15,53\" fill=\"#0f172a\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(140,0)\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(0,70)\"><polygon points=\"35,14 55,53 15,53\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(70,70)\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(140,70)\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#0f172a\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(0,140)\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#0f172a\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(70,140)\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><rect x=\"146\" y=\"146\" width=\"58\" height=\"58\" fill=\"#f8fafc\" stroke=\"#64748b\" stroke-width=\"2\" stroke-dasharray=\"5,4\" rx=\"6\"/><text x=\"175\" y=\"183\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"800\" fill=\"#475569\">?</text></svg></div><div style=\"font-weight:700;color:#1e293b;\">Pilih gambar yang paling tepat melengkapi kotak tanda tanya (?):</div>",
      "options": [
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><polygon points=\"35,14 55,53 15,53\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><polygon points=\"35,14 55,53 15,53\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><circle cx=\"35\" cy=\"35\" r=\"19\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><polygon points=\"35,14 55,53 15,53\" fill=\"#0f172a\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>"
      ],
      "answer": 1,
      "jawabanBenarTeks": "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><polygon points=\"35,14 55,53 15,53\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
      "explanation": "Setiap baris memiliki 3 bentuk (lingkaran, segitiga, persegi) dan 3 warna (abu-abu, hitam, putih). Baris 3 kurang segitiga abu-abu.",
      "cite": "Asesmen Pimpinan • Matriks Bentuk-Warna",
      "_homogenVer": 2,
      "_oldAnsHash": "1pc2x4u"
    },
    {
      "id": "aph5_36",
      "q": "<span style=\"display:inline-block;background:#eef2ff;color:#3730a3;border:1px solid #c7d2fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Figural Matriks 3×3 Visual</span><br><div style=\"text-align:center;margin:10px 0;\"><svg width=\"214\" height=\"214\" viewBox=\"0 0 210 210\" style=\"background:#ffffff;border:2px solid #1e293b;border-radius:8px;box-shadow:0 3px 10px rgba(0,0,0,0.08);\"><g transform=\"translate(0,0)\"><line x1=\"18\" y1=\"52\" x2=\"52\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></g><g transform=\"translate(70,0)\"><line x1=\"18\" y1=\"18\" x2=\"52\" y2=\"52\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></g><g transform=\"translate(140,0)\"><line x1=\"17\" y1=\"17\" x2=\"53\" y2=\"53\" stroke=\"#0f172a\" stroke-width=\"3\"/><line x1=\"53\" y1=\"17\" x2=\"17\" y2=\"53\" stroke=\"#0f172a\" stroke-width=\"3\"/></g><g transform=\"translate(0,70)\"><line x1=\"35\" y1=\"16\" x2=\"35\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></g><g transform=\"translate(70,70)\"><line x1=\"16\" y1=\"35\" x2=\"54\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></g><g transform=\"translate(140,70)\"><line x1=\"35\" y1=\"15\" x2=\"35\" y2=\"55\" stroke=\"#0f172a\" stroke-width=\"3\"/><line x1=\"15\" y1=\"35\" x2=\"55\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"3\"/></g><g transform=\"translate(0,140)\"><line x1=\"13.5\" y1=\"52\" x2=\"47.5\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"22.5\" y1=\"52\" x2=\"56.5\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></g><g transform=\"translate(70,140)\"><line x1=\"13.5\" y1=\"18\" x2=\"47.5\" y2=\"52\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"22.5\" y1=\"18\" x2=\"56.5\" y2=\"52\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></g><rect x=\"146\" y=\"146\" width=\"58\" height=\"58\" fill=\"#f8fafc\" stroke=\"#64748b\" stroke-width=\"2\" stroke-dasharray=\"5,4\" rx=\"6\"/><text x=\"175\" y=\"183\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"800\" fill=\"#475569\">?</text></svg></div><div style=\"font-weight:700;color:#1e293b;\">Pilih gambar yang paling tepat melengkapi kotak tanda tanya (?):</div>",
      "options": [
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><line x1=\"30\" y1=\"16\" x2=\"30\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"40\" y1=\"16\" x2=\"40\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"16\" y1=\"30\" x2=\"54\" y2=\"30\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"16\" y1=\"40\" x2=\"54\" y2=\"40\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><line x1=\"35\" y1=\"15\" x2=\"35\" y2=\"55\" stroke=\"#0f172a\" stroke-width=\"3\"/><line x1=\"15\" y1=\"35\" x2=\"55\" y2=\"35\" stroke=\"#0f172a\" stroke-width=\"3\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><line x1=\"13.5\" y1=\"52\" x2=\"47.5\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"22.5\" y1=\"52\" x2=\"56.5\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"13.5\" y1=\"18\" x2=\"47.5\" y2=\"52\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"22.5\" y1=\"18\" x2=\"56.5\" y2=\"52\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><line x1=\"17\" y1=\"17\" x2=\"53\" y2=\"53\" stroke=\"#0f172a\" stroke-width=\"3\"/><line x1=\"53\" y1=\"17\" x2=\"17\" y2=\"53\" stroke=\"#0f172a\" stroke-width=\"3\"/></svg>"
      ],
      "answer": 3,
      "jawabanBenarTeks": "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><line x1=\"13.5\" y1=\"52\" x2=\"47.5\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"22.5\" y1=\"52\" x2=\"56.5\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"13.5\" y1=\"18\" x2=\"47.5\" y2=\"52\" stroke=\"#0f172a\" stroke-width=\"2.8\"/><line x1=\"22.5\" y1=\"18\" x2=\"56.5\" y2=\"52\" stroke=\"#0f172a\" stroke-width=\"2.8\"/></svg>",
      "explanation": "Kolom 3 adalah penggabungan garis Kolom 1 (2 miring kanan) dan Kolom 2 (2 miring kiri) -> membentuk silang ganda.",
      "cite": "Asesmen Pimpinan • Penggabungan Garis",
      "_homogenVer": 2,
      "_oldAnsHash": "fbjukr"
    },
    {
      "id": "aph5_37",
      "q": "<span style=\"display:inline-block;background:#eef2ff;color:#3730a3;border:1px solid #c7d2fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Figural Matriks 3×3 Visual</span><br><div style=\"text-align:center;margin:10px 0;\"><svg width=\"214\" height=\"214\" viewBox=\"0 0 210 210\" style=\"background:#ffffff;border:2px solid #1e293b;border-radius:8px;box-shadow:0 3px 10px rgba(0,0,0,0.08);\"><g transform=\"translate(0,0)\"><g transform=\"rotate(270 35 35)\"><line x1=\"35\" y1=\"53\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3\"/><polygon points=\"35,13 27,25 43,25\" fill=\"#0f172a\"/></g></g><g transform=\"translate(70,0)\"><g transform=\"rotate(0 35 35)\"><line x1=\"35\" y1=\"53\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3\"/><polygon points=\"35,13 27,25 43,25\" fill=\"#0f172a\"/></g></g><g transform=\"translate(140,0)\"><g transform=\"rotate(90 35 35)\"><line x1=\"35\" y1=\"53\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3\"/><polygon points=\"35,13 27,25 43,25\" fill=\"#0f172a\"/></g></g><g transform=\"translate(0,70)\"><g transform=\"rotate(180 35 35)\"><line x1=\"35\" y1=\"53\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3\"/><polygon points=\"35,13 27,25 43,25\" fill=\"#0f172a\"/></g></g><g transform=\"translate(70,70)\"><g transform=\"rotate(270 35 35)\"><line x1=\"35\" y1=\"53\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3\"/><polygon points=\"35,13 27,25 43,25\" fill=\"#0f172a\"/></g></g><g transform=\"translate(140,70)\"><g transform=\"rotate(0 35 35)\"><line x1=\"35\" y1=\"53\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3\"/><polygon points=\"35,13 27,25 43,25\" fill=\"#0f172a\"/></g></g><g transform=\"translate(0,140)\"><g transform=\"rotate(90 35 35)\"><line x1=\"35\" y1=\"53\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3\"/><polygon points=\"35,13 27,25 43,25\" fill=\"#0f172a\"/></g></g><g transform=\"translate(70,140)\"><g transform=\"rotate(180 35 35)\"><line x1=\"35\" y1=\"53\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3\"/><polygon points=\"35,13 27,25 43,25\" fill=\"#0f172a\"/></g></g><rect x=\"146\" y=\"146\" width=\"58\" height=\"58\" fill=\"#f8fafc\" stroke=\"#64748b\" stroke-width=\"2\" stroke-dasharray=\"5,4\" rx=\"6\"/><text x=\"175\" y=\"183\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"800\" fill=\"#475569\">?</text></svg></div><div style=\"font-weight:700;color:#1e293b;\">Pilih gambar yang paling tepat melengkapi kotak tanda tanya (?):</div>",
      "options": [
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><g transform=\"rotate(0 35 35)\"><line x1=\"35\" y1=\"53\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3\"/><polygon points=\"35,13 27,25 43,25\" fill=\"#0f172a\"/></g></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><g transform=\"rotate(270 35 35)\"><line x1=\"35\" y1=\"53\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3\"/><polygon points=\"35,13 27,25 43,25\" fill=\"#0f172a\"/></g></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><g transform=\"rotate(90 35 35)\"><line x1=\"35\" y1=\"53\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3\"/><polygon points=\"35,13 27,25 43,25\" fill=\"#0f172a\"/></g></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><g transform=\"rotate(180 35 35)\"><line x1=\"35\" y1=\"53\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3\"/><polygon points=\"35,13 27,25 43,25\" fill=\"#0f172a\"/></g></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><g transform=\"rotate(315 35 35)\"><line x1=\"35\" y1=\"53\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3\"/><polygon points=\"35,13 27,25 43,25\" fill=\"#0f172a\"/></g></svg>"
      ],
      "answer": 1,
      "jawabanBenarTeks": "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><g transform=\"rotate(270 35 35)\"><line x1=\"35\" y1=\"53\" x2=\"35\" y2=\"18\" stroke=\"#0f172a\" stroke-width=\"3\"/><polygon points=\"35,13 27,25 43,25\" fill=\"#0f172a\"/></g></svg>",
      "explanation": "Setiap baris panah berputar +90° searah jarum jam: Baris 3 dari kanan (90°) -> bawah (180°) -> kiri (270°).",
      "cite": "Asesmen Pimpinan • Rotasi Panah",
      "_homogenVer": 2,
      "_oldAnsHash": "4bdr9n"
    },
    {
      "id": "aph5_38",
      "q": "<span style=\"display:inline-block;background:#eef2ff;color:#3730a3;border:1px solid #c7d2fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Figural Matriks 3×3 Visual</span><br><div style=\"text-align:center;margin:10px 0;\"><svg width=\"214\" height=\"214\" viewBox=\"0 0 210 210\" style=\"background:#ffffff;border:2px solid #1e293b;border-radius:8px;box-shadow:0 3px 10px rgba(0,0,0,0.08);\"><g transform=\"translate(0,0)\"><polygon points=\"35,14 53,29 53,54 17,54 17,29\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(70,0)\"><polygon points=\"35,14 53,29 53,54 17,54 17,29\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><circle cx=\"35\" cy=\"35\" r=\"4.5\" fill=\"#0f172a\"/></g><g transform=\"translate(140,0)\"><polygon points=\"35,14 53,29 53,54 17,54 17,29\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"5\" x2=\"35\" y2=\"13\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><line x1=\"31\" y1=\"9\" x2=\"39\" y2=\"9\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></g><g transform=\"translate(0,70)\"><polygon points=\"35,13 55,35 35,57 15,35\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(70,70)\"><polygon points=\"35,13 55,35 35,57 15,35\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><circle cx=\"35\" cy=\"35\" r=\"4.5\" fill=\"#0f172a\"/></g><g transform=\"translate(140,70)\"><polygon points=\"35,13 55,35 35,57 15,35\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"5\" x2=\"35\" y2=\"13\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><line x1=\"31\" y1=\"9\" x2=\"39\" y2=\"9\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></g><g transform=\"translate(0,140)\"><polygon points=\"35,14 52,24 52,46 35,56 18,46 18,24\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></g><g transform=\"translate(70,140)\"><polygon points=\"35,14 52,24 52,46 35,56 18,46 18,24\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><circle cx=\"35\" cy=\"35\" r=\"4.5\" fill=\"#0f172a\"/></g><rect x=\"146\" y=\"146\" width=\"58\" height=\"58\" fill=\"#f8fafc\" stroke=\"#64748b\" stroke-width=\"2\" stroke-dasharray=\"5,4\" rx=\"6\"/><text x=\"175\" y=\"183\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"800\" fill=\"#475569\">?</text></svg></div><div style=\"font-weight:700;color:#1e293b;\">Pilih gambar yang paling tepat melengkapi kotak tanda tanya (?):</div>",
      "options": [
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><polygon points=\"35,14 53,29 53,54 17,54 17,29\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"5\" x2=\"35\" y2=\"13\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><line x1=\"31\" y1=\"9\" x2=\"39\" y2=\"9\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><rect x=\"16\" y=\"16\" width=\"38\" height=\"38\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"5\" x2=\"35\" y2=\"13\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><line x1=\"31\" y1=\"9\" x2=\"39\" y2=\"9\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><polygon points=\"35,14 52,24 52,46 35,56 18,46 18,24\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"5\" x2=\"35\" y2=\"13\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><line x1=\"31\" y1=\"9\" x2=\"39\" y2=\"9\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><polygon points=\"35,14 52,24 52,46 35,56 18,46 18,24\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2.5\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><polygon points=\"35,14 52,24 52,46 35,56 18,46 18,24\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><circle cx=\"35\" cy=\"35\" r=\"4.5\" fill=\"#0f172a\"/></svg>"
      ],
      "answer": 2,
      "jawabanBenarTeks": "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><polygon points=\"35,14 52,24 52,46 35,56 18,46 18,24\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"35\" y1=\"5\" x2=\"35\" y2=\"13\" stroke=\"#0f172a\" stroke-width=\"2.2\"/><line x1=\"31\" y1=\"9\" x2=\"39\" y2=\"9\" stroke=\"#0f172a\" stroke-width=\"2.2\"/></svg>",
      "explanation": "Kolom 1 polos, Kolom 2 titik tengah, Kolom 3 tanda + di atas. Baris 3 berbentuk heksagon.",
      "cite": "Asesmen Pimpinan • Atribut Kolom",
      "_homogenVer": 2,
      "_oldAnsHash": "1d2hr3o"
    },
    {
      "id": "aph5_39",
      "q": "<span style=\"display:inline-block;background:#eef2ff;color:#3730a3;border:1px solid #c7d2fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Figural Matriks 3×3 Visual</span><br><div style=\"text-align:center;margin:10px 0;\"><svg width=\"214\" height=\"214\" viewBox=\"0 0 210 210\" style=\"background:#ffffff;border:2px solid #1e293b;border-radius:8px;box-shadow:0 3px 10px rgba(0,0,0,0.08);\"><g transform=\"translate(0,0)\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">5</text></g><g transform=\"translate(70,0)\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">10</text></g><g transform=\"translate(140,0)\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">15</text></g><g transform=\"translate(0,70)\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">10</text></g><g transform=\"translate(70,70)\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">20</text></g><g transform=\"translate(140,70)\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">30</text></g><g transform=\"translate(0,140)\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">15</text></g><g transform=\"translate(70,140)\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">30</text></g><rect x=\"146\" y=\"146\" width=\"58\" height=\"58\" fill=\"#f8fafc\" stroke=\"#64748b\" stroke-width=\"2\" stroke-dasharray=\"5,4\" rx=\"6\"/><text x=\"175\" y=\"183\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"800\" fill=\"#475569\">?</text></svg></div><div style=\"font-weight:700;color:#1e293b;\">Pilih gambar yang paling tepat melengkapi kotak tanda tanya (?):</div>",
      "options": [
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">35</text></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">40</text></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">60</text></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">50</text></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">45</text></svg>"
      ],
      "answer": 4,
      "jawabanBenarTeks": "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><text x=\"35\" y=\"44\" text-anchor=\"middle\" font-size=\"28\" font-weight=\"800\" fill=\"#0f172a\" font-family=\"Arial,sans-serif\">45</text></svg>",
      "explanation": "Kelipatan baris: Baris 3 (15, 30, 45) — atau Kolom 1 + Kolom 2 = Kolom 3 (15 + 30 = 45).",
      "cite": "Asesmen Pimpinan • Matriks Kelipatan",
      "_homogenVer": 2,
      "_oldAnsHash": "782mgf"
    },
    {
      "id": "aph5_40",
      "q": "<span style=\"display:inline-block;background:#eef2ff;color:#3730a3;border:1px solid #c7d2fe;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">Figural Matriks 3×3 Visual</span><br><div style=\"text-align:center;margin:10px 0;\"><svg width=\"214\" height=\"214\" viewBox=\"0 0 210 210\" style=\"background:#ffffff;border:2px solid #1e293b;border-radius:8px;box-shadow:0 3px 10px rgba(0,0,0,0.08);\"><g transform=\"translate(0,0)\"><rect x=\"14\" y=\"14\" width=\"21\" height=\"21\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"35\" y=\"14\" width=\"21\" height=\"21\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"14\" y=\"35\" width=\"21\" height=\"21\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"35\" y=\"35\" width=\"21\" height=\"21\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/></g><g transform=\"translate(70,0)\"><rect x=\"14\" y=\"14\" width=\"21\" height=\"21\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"35\" y=\"14\" width=\"21\" height=\"21\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"14\" y=\"35\" width=\"21\" height=\"21\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"35\" y=\"35\" width=\"21\" height=\"21\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.8\"/></g><g transform=\"translate(140,0)\"><rect x=\"14\" y=\"14\" width=\"14\" height=\"21\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"28\" y=\"14\" width=\"14\" height=\"21\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"42\" y=\"14\" width=\"14\" height=\"21\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"14\" y=\"35\" width=\"14\" height=\"21\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"28\" y=\"35\" width=\"14\" height=\"21\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"42\" y=\"35\" width=\"14\" height=\"21\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/></g><g transform=\"translate(0,70)\"><rect x=\"14\" y=\"14\" width=\"21\" height=\"21\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"35\" y=\"14\" width=\"21\" height=\"21\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"14\" y=\"35\" width=\"21\" height=\"21\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"35\" y=\"35\" width=\"21\" height=\"21\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.8\"/></g><g transform=\"translate(70,70)\"><rect x=\"14\" y=\"14\" width=\"14\" height=\"21\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"28\" y=\"14\" width=\"14\" height=\"21\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"42\" y=\"14\" width=\"14\" height=\"21\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"14\" y=\"35\" width=\"14\" height=\"21\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"28\" y=\"35\" width=\"14\" height=\"21\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"42\" y=\"35\" width=\"14\" height=\"21\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/></g><g transform=\"translate(140,70)\"><rect x=\"14\" y=\"14\" width=\"21\" height=\"21\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"35\" y=\"14\" width=\"21\" height=\"21\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"14\" y=\"35\" width=\"21\" height=\"21\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"35\" y=\"35\" width=\"21\" height=\"21\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/></g><g transform=\"translate(0,140)\"><rect x=\"14\" y=\"14\" width=\"14\" height=\"21\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"28\" y=\"14\" width=\"14\" height=\"21\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"42\" y=\"14\" width=\"14\" height=\"21\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"14\" y=\"35\" width=\"14\" height=\"21\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"28\" y=\"35\" width=\"14\" height=\"21\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"42\" y=\"35\" width=\"14\" height=\"21\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/></g><g transform=\"translate(70,140)\"><rect x=\"14\" y=\"14\" width=\"21\" height=\"21\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"35\" y=\"14\" width=\"21\" height=\"21\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"14\" y=\"35\" width=\"21\" height=\"21\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"35\" y=\"35\" width=\"21\" height=\"21\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/></g><rect x=\"146\" y=\"146\" width=\"58\" height=\"58\" fill=\"#f8fafc\" stroke=\"#64748b\" stroke-width=\"2\" stroke-dasharray=\"5,4\" rx=\"6\"/><text x=\"175\" y=\"183\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"800\" fill=\"#475569\">?</text></svg></div><div style=\"font-weight:700;color:#1e293b;\">Pilih gambar yang paling tepat melengkapi kotak tanda tanya (?):</div>",
      "options": [
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><rect x=\"14\" y=\"14\" width=\"21\" height=\"21\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"35\" y=\"14\" width=\"21\" height=\"21\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"14\" y=\"35\" width=\"21\" height=\"21\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"35\" y=\"35\" width=\"21\" height=\"21\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.8\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><rect x=\"14\" y=\"14\" width=\"14\" height=\"21\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"28\" y=\"14\" width=\"14\" height=\"21\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"42\" y=\"14\" width=\"14\" height=\"21\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"14\" y=\"35\" width=\"14\" height=\"21\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"28\" y=\"35\" width=\"14\" height=\"21\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"42\" y=\"35\" width=\"14\" height=\"21\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><rect x=\"14\" y=\"14\" width=\"42\" height=\"42\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><rect x=\"14\" y=\"14\" width=\"14\" height=\"14\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"28\" y=\"14\" width=\"14\" height=\"14\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"42\" y=\"14\" width=\"14\" height=\"14\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"14\" y=\"28\" width=\"14\" height=\"14\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"28\" y=\"28\" width=\"14\" height=\"14\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"42\" y=\"28\" width=\"14\" height=\"14\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"14\" y=\"42\" width=\"14\" height=\"14\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"28\" y=\"42\" width=\"14\" height=\"14\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"42\" y=\"42\" width=\"14\" height=\"14\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/></svg>",
        "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><rect x=\"14\" y=\"14\" width=\"21\" height=\"21\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"35\" y=\"14\" width=\"21\" height=\"21\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"14\" y=\"35\" width=\"21\" height=\"21\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"35\" y=\"35\" width=\"21\" height=\"21\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"1.8\"/></svg>"
      ],
      "answer": 0,
      "jawabanBenarTeks": "<svg width=\"64\" height=\"64\" viewBox=\"0 0 70 70\" style=\"vertical-align:middle;background:#ffffff;border:1.5px solid #cbd5e1;border-radius:8px;\"><rect x=\"14\" y=\"14\" width=\"21\" height=\"21\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"35\" y=\"14\" width=\"21\" height=\"21\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"14\" y=\"35\" width=\"21\" height=\"21\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.8\"/><rect x=\"35\" y=\"35\" width=\"21\" height=\"21\" fill=\"#cbd5e1\" stroke=\"#0f172a\" stroke-width=\"1.8\"/></svg>",
      "explanation": "Latin Square 3 gambar grid: 2×2 polos, 2×2 arsir, 3×2 polos. Baris 3 sudah punya 3×2 polos dan 2×2 polos, maka kurang 2×2 arsir.",
      "cite": "Asesmen Pimpinan • Latin Square Grid",
      "_homogenVer": 2,
      "_oldAnsHash": "vfhirf"
    }
  ],
  "modul_asesmen_pimpinan_6": [
    {
      "id": "aph6_01",
      "q": "<span style=\"display:inline-block;background:#ecfeff;color:#0e7490;border:1px solid #a5f3fc;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">KEPPH, Psikotes LGD/HTP & Wawancara</span><br>Keputusan Bersama Ketua Mahkamah Agung RI dan Ketua Komisi Yudisial RI tentang Kode Etik dan Pedoman Perilaku Hakim (KEPPH) ditetapkan melalui nomor...",
      "options": [
        "012/KMA/SKB/I/2010 dan 01/SKB/P.KY/I/2010",
        "159/KMA/SK/VIII/2022 dan 05/KY/2022",
        "001/KMA/SKB/V/2011 dan 04/SKB/P.KY/V/2011",
        "047/KMA/SKB/IV/2009 dan 02/SKB/P.KY/IV/2009",
        "048/KMA/SK/IV/2009 dan 03/SKB/P.KY/IV/2009"
      ],
      "answer": 3,
      "jawabanBenarTeks": "047/KMA/SKB/IV/2009 dan 02/SKB/P.KY/IV/2009",
      "explanation": "KEPPH ditetapkan melalui Keputusan Bersama Ketua MA dan Ketua KY Nomor 047/KMA/SKB/IV/2009; 02/SKB/P.KY/IV/2009.",
      "cite": "KEPPH SKB MA-KY 2009",
      "_homogenVer": 2,
      "_oldAnsHash": "1mm5xoc"
    },
    {
      "id": "aph6_02",
      "q": "<span style=\"display:inline-block;background:#ecfeff;color:#0e7490;border:1px solid #a5f3fc;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">KEPPH, Psikotes LGD/HTP & Wawancara</span><br>Berikut ini yang <b>TIDAK</b> termasuk dalam 10 Prinsip Kode Etik dan Pedoman Perilaku Hakim (KEPPH) adalah...",
      "options": [
        "Bertanggung Jawab dan Berdisiplin Tinggi",
        "Bersikap Mandiri serta Berintegritas Tinggi",
        "Prinsip Berperilaku Adil serta Bersikap Jujur",
        "Berperilaku Rendah Hati dan Bersikap Profesional",
        "Berambisi Mengejar Popularitas dan Citra Publik"
      ],
      "answer": 4,
      "jawabanBenarTeks": "Berambisi Mengejar Popularitas dan Citra Publik",
      "explanation": "10 Prinsip KEPPH adalah: Adil, Jujur, Arif dan Bijaksana, Mandiri, Berintegritas Tinggi, Bertanggung Jawab, Menjunjung Tinggi Harga Diri, Berdisiplin Tinggi, Berperilaku Rendah Hati, dan Bersikap Profesional.",
      "cite": "KEPPH SKB MA-KY 2009",
      "_homogenVer": 2,
      "_oldAnsHash": "mq1wrb"
    },
    {
      "id": "aph6_03",
      "q": "<span style=\"display:inline-block;background:#ecfeff;color:#0e7490;border:1px solid #a5f3fc;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">KEPPH, Psikotes LGD/HTP & Wawancara</span><br>Dalam KEPPH, prinsip yang bermakna <i>\"kesediaan melaksanakan sebaik-baiknya segala sesuatu yang menjadi wewenang dan tugasnya, serta keberanian menanggung segala akibatnya\"</i> adalah...",
      "options": [
        "Prinsip Bersikap Mandiri",
        "Prinsip Bertanggung Jawab",
        "Prinsip Rendah Hati",
        "Prinsip Berperilaku Jujur",
        "Prinsip Arif Bijaksana"
      ],
      "answer": 1,
      "jawabanBenarTeks": "Prinsip Bertanggung Jawab",
      "explanation": "Definisi tersebut adalah makna prinsip Bertanggung Jawab dalam Pedoman Perilaku Hakim.",
      "cite": "KEPPH • 10 Prinsip",
      "_homogenVer": 2,
      "_oldAnsHash": "994ece"
    },
    {
      "id": "aph6_04",
      "q": "<span style=\"display:inline-block;background:#ecfeff;color:#0e7490;border:1px solid #a5f3fc;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">KEPPH, Psikotes LGD/HTP & Wawancara</span><br>Dalam KEPPH, prinsip yang bermakna <i>\"kesadaran akan keterbatasan kemampuan diri, jauh dari kesempurnaan dan terhindar dari setiap bentuk keangkuhan\"</i> adalah...",
      "options": [
        "Menjunjung Tinggi Harga Diri",
        "Prinsip Bersikap Profesional",
        "Prinsip Bersikap Mandiri",
        "Prinsip Berdisiplin Tinggi",
        "Berperilaku Rendah Hati"
      ],
      "answer": 4,
      "jawabanBenarTeks": "Berperilaku Rendah Hati",
      "explanation": "Berperilaku Rendah Hati mendorong sikap realistis, mau terus belajar, dan menghargai pendapat orang lain.",
      "cite": "KEPPH • 10 Prinsip",
      "_homogenVer": 2,
      "_oldAnsHash": "vhmn6b"
    },
    {
      "id": "aph6_05",
      "q": "<span style=\"display:inline-block;background:#ecfeff;color:#0e7490;border:1px solid #a5f3fc;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">KEPPH, Psikotes LGD/HTP & Wawancara</span><br>Dalam Tes Profile Assessment (LGD) Calon Hakim MA (kasus <i>Pegawai Teladan Award</i>), aturan mutlak yang dilarang dilakukan saat mengambil keputusan peringkat 1–8 kelompok adalah...",
      "options": [
        "Menunjuk seorang pengatur waktu diskusi kelompok",
        "Mengambil keputusan melalui mekanisme voting suara",
        "Menyampaikan argumentasi penilaian yang objektif",
        "Mengambil inisiatif awal untuk membuka diskusi",
        "Menghargai perbedaan pandangan dari peserta lain"
      ],
      "answer": 1,
      "jawabanBenarTeks": "Mengambil keputusan melalui mekanisme voting suara",
      "explanation": "Dalam LGD asesmen MA, kelompok wajib mencapai kesepakatan/mufakat melalui argumentasi logis dalam 15 menit dan DILARANG menggunakan voting.",
      "cite": "Tips Psikotest Cakim MA 2023 • LGD",
      "_homogenVer": 2,
      "_oldAnsHash": "ow9svt"
    },
    {
      "id": "aph6_06",
      "q": "<span style=\"display:inline-block;background:#ecfeff;color:#0e7490;border:1px solid #a5f3fc;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">KEPPH, Psikotes LGD/HTP & Wawancara</span><br>Pada studi kasus LGD <i>Pegawai Teladan Award</i>, kandidat bernama <b>Krisna</b> (lulusan MBA luar negeri, energik, pandai mengambil hati atasan) tersandung gosip kuat memiliki hubungan intim dengan sekretaris pimpinan yang sudah bersuami. Penilaian yang paling tepat menurut standar integritas hakim adalah...",
      "options": [
        "Ditempatkan pada peringkat pertama karena keunggulan kualifikasi akademik luar negeri.",
        "Dinilai lebih unggul dibandingkan kandidat berintegritas yang kurang luwes bergaul.",
        "Ditempatkan pada peringkat terbawah karena cacat integritas dan pelanggaran moral.",
        "Diberikan kompensasi peringkat menengah atas kecakapan membangun jejaring kerja.",
        "Tetap layak diajukan sebagai kandidat unggulan selama target kinerja tercapai."
      ],
      "answer": 2,
      "jawabanBenarTeks": "Ditempatkan pada peringkat terbawah karena cacat integritas dan pelanggaran moral.",
      "explanation": "Dalam asesmen hakim, cacat moral/integritas (seperti perselingkuhan) menggugurkan kelayakan meski secara akademis atau citra sosial tampak unggul.",
      "cite": "Tips Psikotest Cakim MA 2023 • Studi Kasus LGD",
      "_homogenVer": 2,
      "_oldAnsHash": "1d0n226"
    },
    {
      "id": "aph6_07",
      "q": "<span style=\"display:inline-block;background:#ecfeff;color:#0e7490;border:1px solid #a5f3fc;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">KEPPH, Psikotes LGD/HTP & Wawancara</span><br>Empat hal utama yang wajib diperhatikan saat menjawab <b>Tes Wawancara Tertulis (TWT)</b> agar bernilai tinggi adalah...",
      "options": [
        "Menonjolkan kelemahan rekan kerja lama demi menunjukkan keunggulan",
        "Ringkas, lugas, terstruktur (SPOK), serta didasarkan pada fakta nyata",
        "Mengutip pasal undang-undang secara lengkap tanpa contoh pengalaman",
        "Menggunakan ragam bahasa percakapan santai agar terkesan komunikatif",
        "Uraian panjang lebar, gaya bahasa puitis, emosional, serta normatif"
      ],
      "answer": 1,
      "jawabanBenarTeks": "Ringkas, lugas, terstruktur (SPOK), serta didasarkan pada fakta nyata",
      "explanation": "Dalam TWT dibatasi waktu dan jumlah kata; jawaban harus Ringkas, Lugas, Terstruktur (SPOK), dan Berbasis Fakta nyata.",
      "cite": "Tips TBS & HTP Cakim MA 2023 • TWT",
      "_homogenVer": 2,
      "_oldAnsHash": "1aosf8u"
    },
    {
      "id": "aph6_08",
      "q": "<span style=\"display:inline-block;background:#ecfeff;color:#0e7490;border:1px solid #a5f3fc;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">KEPPH, Psikotes LGD/HTP & Wawancara</span><br>Dalam interpretasi Tes <b>House, Tree, Person (HTP)</b> menurut J.N. Buck, komponen <b>GAMBAR RUMAH</b> terutama bagian <i>Dinding</i> dan <i>Jendela</i> melambangkan...",
      "options": [
        "Dinding = pengalaman masa lampau; Jendela = kemapanan ekonomi keluarga",
        "Dinding = orientasi ambisi karier; Jendela = stabilitas emosi sesaat",
        "Dinding = fungsi otoritas peran ayah; Jendela = ketahanan fisik individu",
        "Dinding = kekuatan self ego; Jendela = keterbukaan kontak dengan lingkungan",
        "Dinding = dorongan imajinasi batin; Jendela = kapasitas penalaran numerik"
      ],
      "answer": 3,
      "jawabanBenarTeks": "Dinding = kekuatan self ego; Jendela = keterbukaan kontak dengan lingkungan",
      "explanation": "Menurut JN Buck: pada gambar rumah, Dinding = self ego, Atap = fantasi/suara batin, Pintu = kemudahan mengakses sesuatu, Jendela = keterbukaan & kontak lingkungan.",
      "cite": "Tips TBS & HTP Cakim MA 2023 • HTP JN Buck",
      "_homogenVer": 2,
      "_oldAnsHash": "io4a06"
    },
    {
      "id": "aph6_09",
      "q": "<span style=\"display:inline-block;background:#ecfeff;color:#0e7490;border:1px solid #a5f3fc;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">KEPPH, Psikotes LGD/HTP & Wawancara</span><br>Berikut ini yang merupakan <b>ciri gambar HTP yang sehat</b> menurut panduan psikotest Cakim MA adalah...",
      "options": [
        "Menggunakan penghapus berulang kali pada seluruh garis tepi agar sketsa tampak sangat halus",
        "Menampilkan siluet tubuh manusia secara abstrak tanpa detail wajah maupun kedua belah tangan",
        "Mengutamakan ketebalan garis berulang menggunakan penggaris agar seluruh bidang tampak kaku",
        "Digambar berukuran dua sentimeter pada sudut kanan atas kertas dengan arsiran sangat tipis",
        "Proporsional 8–11 cm di tengah kertas, diawali kepala, bergender jelas, dan minim hapusan"
      ],
      "answer": 4,
      "jawabanBenarTeks": "Proporsional 8–11 cm di tengah kertas, diawali kepala, bergender jelas, dan minim hapusan",
      "explanation": "Gambar HTP sehat: ukuran proporsional 8–11 cm, posisi sentral/tengah kertas, waktu 10–12 menit, kepala/muka digambar di awal, jenis kelamin jelas, detail, dan hindari banyak menghapus.",
      "cite": "Tips TBS & HTP Cakim MA 2023 • HTP",
      "_homogenVer": 2,
      "_oldAnsHash": "tms58x"
    },
    {
      "id": "aph6_10",
      "q": "<span style=\"display:inline-block;background:#ecfeff;color:#0e7490;border:1px solid #a5f3fc;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">KEPPH, Psikotes LGD/HTP & Wawancara</span><br>Dalam Tes <b>House, Tree, Person (HTP)</b> menurut J.N. Buck, <b>GAMBAR POHON</b> merefleksikan...",
      "options": [
        "Tingkat penguasaan teknis yudisial peserta terhadap kaidah hukum acara persidangan",
        "Minat estetika peserta terhadap tata ruang lanskap serta perencanaan bangunan fisik",
        "Kemampuan komputasi numerik serta ketelitian peserta dalam mengelola data kuantitatif",
        "Kekuatan serta kelemahan diri, proses pertumbuhan, dan persepsi terhadap figur ayah",
        "Dinamika relasi domestik rumah tangga peserta secara terbatas pada kondisi sekarang"
      ],
      "answer": 3,
      "jawabanBenarTeks": "Kekuatan serta kelemahan diri, proses pertumbuhan, dan persepsi terhadap figur ayah",
      "explanation": "Gambar pohon mencerminkan kekuatan/kelemahan diri, proses pertumbuhan, peran sesuai kemampuan, dan persepsi terhadap figur ayah.",
      "cite": "Tips TBS & HTP Cakim MA 2023 • HTP",
      "_homogenVer": 2,
      "_oldAnsHash": "p336ks"
    },
    {
      "id": "aph6_11",
      "q": "<span style=\"display:inline-block;background:#ecfeff;color:#0e7490;border:1px solid #a5f3fc;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">KEPPH, Psikotes LGD/HTP & Wawancara</span><br>Menurut Notula Pembekalan Ujian Wawancara Cakim PA (YM. Dr. Fitriyel Hanif), perbandingan bobot penilaian wawancara antara <b>Profil Pribadi/Karakter/NKRI</b> dengan <b>Substansi Hukum Formil & Materiil</b> adalah...",
      "options": [
        "40% Profil Pribadi/Karakter : 60% Substansi Hukum",
        "20% Profil Pribadi/Karakter : 80% Substansi Hukum",
        "50% Profil Pribadi/Karakter : 50% Substansi Hukum",
        "70% Profil Pribadi/Karakter : 30% Substansi Hukum",
        "30% Profil Pribadi/Karakter : 70% Substansi Hukum"
      ],
      "answer": 0,
      "jawabanBenarTeks": "40% Profil Pribadi/Karakter : 60% Substansi Hukum",
      "explanation": "Bobot penilaian wawancara: 40% Profil Pribadi (karakter, pengendalian emosi, motivasi, kesetiaan NKRI) dan 60% Substansi Hukum (Formil & Materiil PA, Jinayat, Eksyar).",
      "cite": "Notula Pembekalan Wawancara Cakim PA",
      "_homogenVer": 2,
      "_oldAnsHash": "127q93l"
    },
    {
      "id": "aph6_12",
      "q": "<span style=\"display:inline-block;background:#ecfeff;color:#0e7490;border:1px solid #a5f3fc;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">KEPPH, Psikotes LGD/HTP & Wawancara</span><br>Saat penguji wawancara menanyakan <i>\"Apa kelebihan diri Anda?\"</i>, jawaban yang paling tepat dan bernilai tambah tinggi adalah...",
      "options": [
        "Mengklaim diri sebagai pegawai paling jujur, paling sabar, serta paling ikhlas di seluruh satuan kerja.",
        "Membandingkan capaian akademik pribadi secara terbuka untuk menunjukkan keunggulan di atas rekan satu angkatan.",
        "Merendah secara berlebihan dengan menyatakan tidak memiliki keunggulan kompetensi apa pun yang layak disampaikan.",
        "Menyebutkan kompetensi konkret dan terukur penunjang tugas hakim, seperti penguasaan SIPP, bahasa asing, atau prestasi.",
        "Menonjolkan luasnya hubungan kekerabatan pribadi dengan sejumlah pejabat di daerah guna mendukung kelancaran tugas."
      ],
      "answer": 3,
      "jawabanBenarTeks": "Menyebutkan kompetensi konkret dan terukur penunjang tugas hakim, seperti penguasaan SIPP, bahasa asing, atau prestasi.",
      "explanation": "Kelebihan diri sebaiknya berupa hal konkrit, terukur, dan dapat dibuktikan yang menunjang tugas hakim—bukan klaim abstrak semata.",
      "cite": "Notula Pembekalan Wawancara Cakim PA",
      "_homogenVer": 2,
      "_oldAnsHash": "vraelt"
    },
    {
      "id": "aph6_13",
      "q": "<span style=\"display:inline-block;background:#ecfeff;color:#0e7490;border:1px solid #a5f3fc;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">KEPPH, Psikotes LGD/HTP & Wawancara</span><br>Jika pewawancara sengaja menyalahkan jawaban Anda untuk menguji pengendalian emosi (misal: <i>\"Pendapat saudara salah, kurang baca!\"</i>), sikap yang paling tepat adalah...",
      "options": [
        "Tetap tenang dan santun memohon bimbingan seraya menyampaikan dasar pemahaman serta kesiapan mempelajari pembaruan.",
        "Mempertahankan pendapat secara reaktif sambil menegaskan bahwa literatur yang dirujuk penguji sudah tidak berlaku.",
        "Mengalihkan pembicaraan dengan melontarkan gurauan santai agar ketegangan suasana ruang ujian segera mencair.",
        "Langsung terdiam tanpa memberikan tanggapan sama sekali hingga pewawancara beralih pada pertanyaan berikutnya.",
        "Segera meralat seluruh jawaban sebelumnya secara tergesa-gesa tanpa mempertahankan dasar argumentasi hukum apa pun."
      ],
      "answer": 0,
      "jawabanBenarTeks": "Tetap tenang dan santun memohon bimbingan seraya menyampaikan dasar pemahaman serta kesiapan mempelajari pembaruan.",
      "explanation": "Penguji terkadang memancing emosi secara sengaja untuk menguji emotional control (40% bobot karakter). Tetap rendah hati, santun, dan terkendali.",
      "cite": "Notula Pembekalan Wawancara Cakim PA",
      "_homogenVer": 2,
      "_oldAnsHash": "bov4iv"
    },
    {
      "id": "aph6_14",
      "q": "<span style=\"display:inline-block;background:#ecfeff;color:#0e7490;border:1px solid #a5f3fc;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">KEPPH, Psikotes LGD/HTP & Wawancara</span><br>Ketika ditanya mengenai <b>kesiapan penempatan di seluruh wilayah Indonesia</b> (daerah 3T/terpencil), jawaban yang paling tepat adalah...",
      "options": [
        "Menyatakan belum dapat memberikan kepastian sebelum berunding lebih lanjut dengan keluarga di rumah.",
        "Menyatakan kesediaan penugasan secara bertahap dimulai dari satuan kerja di wilayah kota besar.",
        "Menyatakan siap mutlak ditempatkan di seluruh wilayah NKRI tanpa syarat sebagai wujud pengabdian.",
        "Menyatakan bersedia ditempatkan di daerah terpencil asalkan dibatasi paling lama satu tahun pertama.",
        "Menyatakan bersedia ditempatkan di mana saja dengan permohonan khusus agar dekat domisili orang tua."
      ],
      "answer": 2,
      "jawabanBenarTeks": "Menyatakan siap mutlak ditempatkan di seluruh wilayah NKRI tanpa syarat sebagai wujud pengabdian.",
      "explanation": "Pertanyaan penempatan adalah jebakan klasik: harus dijawab tegas \"siap ditempatkan di mana saja di seluruh wilayah NKRI\" tanpa kata \"tapi\" atau \"kalau bisa\".",
      "cite": "Notula Pembekalan Wawancara Cakim PA",
      "_homogenVer": 2,
      "_oldAnsHash": "1aze2te"
    },
    {
      "id": "aph6_15",
      "q": "<span style=\"display:inline-block;background:#ecfeff;color:#0e7490;border:1px solid #a5f3fc;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">KEPPH, Psikotes LGD/HTP & Wawancara</span><br>Asas dalam Peradilan Agama yang menyatakan bahwa pihak yang tunduk dan dapat ditundukkan kepada kekuasaan lingkungan Peradilan Agama hanyalah mereka yang beragama Islam disebut asas...",
      "options": [
        "Asas Personalitas Keislaman",
        "Asas Larangan Ultra Petita",
        "Asas Sidang Terbuka Umum",
        "Asas Actor Sequitur Forum",
        "Asas Audi Alteram Partem"
      ],
      "answer": 0,
      "jawabanBenarTeks": "Asas Personalitas Keislaman",
      "explanation": "Asas Personalitas Keislaman menentukan subjek hukum yang tunduk pada yurisdiksi Peradilan Agama.",
      "cite": "Bahan Wawancara Substansi PA",
      "_homogenVer": 2,
      "_oldAnsHash": "128snu7"
    },
    {
      "id": "aph6_16",
      "q": "<span style=\"display:inline-block;background:#ecfeff;color:#0e7490;border:1px solid #a5f3fc;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">KEPPH, Psikotes LGD/HTP & Wawancara</span><br>Pengertian asas <b>Audi et Alteram Partem</b> dalam persidangan perdata adalah...",
      "options": [
        "Majelis hakim berwenang memutus pokok perkara tanpa perlu kehadiran kedua belah pihak",
        "Setiap warga negara dianggap telah mengetahui undang-undang sejak resmi diundangkan",
        "Majelis hakim dilarang menjatuhkan putusan melebihi tuntutan yang dimohonkan penggugat",
        "Aturan hukum yang bersifat khusus selalu mengesampingkan keberlakuan aturan yang umum",
        "Hakim wajib mendengar serta memberi kesempatan seimbang kepada kedua belah pihak"
      ],
      "answer": 4,
      "jawabanBenarTeks": "Hakim wajib mendengar serta memberi kesempatan seimbang kepada kedua belah pihak",
      "explanation": "Audi et Alteram Partem mewajibkan hakim bersikap adil dengan mendengarkan kedua belah pihak secara seimbang.",
      "cite": "Bahan Wawancara Substansi PA",
      "_homogenVer": 2,
      "_oldAnsHash": "1uckn3o"
    },
    {
      "id": "aph6_17",
      "q": "<span style=\"display:inline-block;background:#ecfeff;color:#0e7490;border:1px solid #a5f3fc;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">KEPPH, Psikotes LGD/HTP & Wawancara</span><br>Istilah <b>Judex Facti</b> dan <b>Judex Juris</b> secara berturut-turut merujuk pada...",
      "options": [
        "Mahkamah Agung yang memeriksa fakta perkara, serta PA/PTA yang memeriksa penerapan hukum",
        "PA/PTA yang memeriksa fakta perkara, serta Mahkamah Agung yang memeriksa penerapan hukum",
        "Pejabat kepaniteraan yang mencatat jalannya sidang, serta jurusita yang memanggil pihak",
        "Hakim ad hoc pada pengadilan khusus, serta hakim karier pada pengadilan tingkat pertama",
        "Pihak penggugat yang mengajukan dalil gugatan, serta tergugat yang mengajukan bantahan"
      ],
      "answer": 1,
      "jawabanBenarTeks": "PA/PTA yang memeriksa fakta perkara, serta Mahkamah Agung yang memeriksa penerapan hukum",
      "explanation": "Pengadilan tingkat pertama (PA) dan banding (PTA) adalah Judex Facti, sedangkan tingkat kasasi (MA) adalah Judex Juris.",
      "cite": "Bahan Wawancara Substansi PA",
      "_homogenVer": 2,
      "_oldAnsHash": "1apg3vp"
    },
    {
      "id": "aph6_18",
      "q": "<span style=\"display:inline-block;background:#ecfeff;color:#0e7490;border:1px solid #a5f3fc;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">KEPPH, Psikotes LGD/HTP & Wawancara</span><br>Dalam unsur surat gugatan perdata, istilah <b>Fundamentum Petendi (Posita)</b> memuat dua unsur pokok, yaitu...",
      "options": [
        "Dasar hukum (rechtelijke grond) serta dasar fakta peristiwa (feitelijke grond)",
        "Identitas lengkap para pihak berperkara serta pengesahan tanda tangan panitera",
        "Tangkisan kewenangan mengadili (eksepsi) serta gugatan balik dari tergugat",
        "Tuntutan pokok gugatan (petitum primair) serta tuntutan pengganti (subsidair)",
        "Bukti pembayaran panjar biaya perkara serta pelunasan bea meterai dokumen"
      ],
      "answer": 0,
      "jawabanBenarTeks": "Dasar hukum (rechtelijke grond) serta dasar fakta peristiwa (feitelijke grond)",
      "explanation": "Posita (Fundamentum Petendi) terdiri dari rechtelijke grond (dasar hukum) dan feitelijke grond (uraian fakta/peristiwa).",
      "cite": "Bahan Wawancara Substansi PA",
      "_homogenVer": 2,
      "_oldAnsHash": "33e1sy"
    },
    {
      "id": "aph6_19",
      "q": "<span style=\"display:inline-block;background:#ecfeff;color:#0e7490;border:1px solid #a5f3fc;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">KEPPH, Psikotes LGD/HTP & Wawancara</span><br>Jenis intervensi di mana pihak ketiga ikut serta atas inisiatif sendiri untuk <b>membela kepentingannya sendiri</b> (tidak memihak Penggugat maupun Tergugat) disebut...",
      "options": [
        "Bentuk intervensi Voeging",
        "Bentuk intervensi Vrijwaring",
        "Bentuk intervensi Tussenkomst",
        "Gugatan balik atau Rekonvensi",
        "Upaya perlawanan Derden Verzet"
      ],
      "answer": 2,
      "jawabanBenarTeks": "Bentuk intervensi Tussenkomst",
      "explanation": "Voeging = membela salah satu pihak; Tussenkomst = membela kepentingan sendiri (netral); Vrijwaring = ditarik sebagai penjamin.",
      "cite": "Bahan Wawancara Substansi PA",
      "_homogenVer": 2,
      "_oldAnsHash": "rjigb9"
    },
    {
      "id": "aph6_20",
      "q": "<span style=\"display:inline-block;background:#ecfeff;color:#0e7490;border:1px solid #a5f3fc;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">KEPPH, Psikotes LGD/HTP & Wawancara</span><br>Berdasarkan <b>Pasal 26 ayat (4) PP No. 9 Tahun 1975</b>, panggilan sidang dinyatakan sah dan patut apabila telah diterima oleh pihak/kuasanya selambat-lambatnya ... sebelum sidang dibuka.",
      "options": [
        "1 hari",
        "2 hari",
        "3 hari",
        "7 hari",
        "14 hari"
      ],
      "answer": 2,
      "jawabanBenarTeks": "3 hari",
      "explanation": "Panggilan harus disampaikan oleh Jurusita/Jurusita Pengganti sekurang-kurangnya 3 hari sebelum hari sidang.",
      "cite": "Bahan Wawancara Substansi PA • PP 9/1975",
      "_homogenVer": 2,
      "_oldAnsHash": "zvtfrw"
    },
    {
      "id": "aph6_21",
      "q": "<span style=\"display:inline-block;background:#ecfeff;color:#0e7490;border:1px solid #a5f3fc;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">KEPPH, Psikotes LGD/HTP & Wawancara</span><br>Berdasarkan <b>Pasal 27 PP No. 9 Tahun 1975</b>, pemanggilan terhadap pihak yang tidak diketahui tempat kediamannya (ghaib) dalam perkara perceraian diumumkan sebanyak...",
      "options": [
        "1 kali",
        "2 kali",
        "3 kali",
        "4 kali",
        "5 kali"
      ],
      "answer": 1,
      "jawabanBenarTeks": "2 kali",
      "explanation": "Panggilan ghaib dalam perkara perceraian diumumkan 2 kali melalui media massa (tenggang 1 bulan antar pengumuman, sidang min 3 bulan setelah panggilan terakhir).",
      "cite": "Bahan Wawancara Substansi PA • PP 9/1975",
      "_homogenVer": 2,
      "_oldAnsHash": "z8kxqw"
    },
    {
      "id": "aph6_22",
      "q": "<span style=\"display:inline-block;background:#ecfeff;color:#0e7490;border:1px solid #a5f3fc;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">KEPPH, Psikotes LGD/HTP & Wawancara</span><br>Pengadilan khusus dalam lingkungan Peradilan Agama di Provinsi Aceh berdasarkan Pasal 3A UU No. 50 Tahun 2009 dan UU No. 11 Tahun 2006 adalah...",
      "options": [
        "Pengadilan Tinggi Agama Khusus",
        "Majelis Permusyawaratan Ulama",
        "Pengadilan Niaga Syariah Aceh",
        "Lembaga Pengadilan Adat Aceh",
        "Institusi Mahkamah Syar’iyah"
      ],
      "answer": 4,
      "jawabanBenarTeks": "Institusi Mahkamah Syar’iyah",
      "explanation": "Mahkamah Syar’iyah merupakan pengadilan khusus dalam lingkungan Peradilan Agama (dan Peradilan Umum untuk jinayat tertentu sesuai UU Pemerintahan Aceh).",
      "cite": "Bahan Wawancara Substansi PA",
      "_homogenVer": 2,
      "_oldAnsHash": "ff48dc"
    },
    {
      "id": "aph6_23",
      "q": "<span style=\"display:inline-block;background:#ecfeff;color:#0e7490;border:1px solid #a5f3fc;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">KEPPH, Psikotes LGD/HTP & Wawancara</span><br>Berdasarkan <b>Pasal 66 UU No. 7 Tahun 1989</b>, permohonan Cerai Talak oleh suami pada prinsipnya diajukan kepada Pengadilan Agama yang daerah hukumnya meliputi...",
      "options": [
        "Tempat kediaman Pemohon (Suami), kecuali apabila Pemohon berpindah domisili kerja ke luar provinsi",
        "Tempat kediaman Termohon (Istri), kecuali Termohon sengaja meninggalkan kediaman bersama tanpa izin",
        "Tempat Kantor Urusan Agama pencatatan nikah dilangsungkan tanpa memandang domisili para pihak kini",
        "Tempat kedudukan instansi pekerjaan Pemohon sesuai surat keterangan kepegawaian yang masih berlaku",
        "Pengadilan Tinggi Agama tingkat banding yang membawahi wilayah hukum domisili asal keluarga suami"
      ],
      "answer": 1,
      "jawabanBenarTeks": "Tempat kediaman Termohon (Istri), kecuali Termohon sengaja meninggalkan kediaman bersama tanpa izin",
      "explanation": "Cerai Talak (Pasal 66) diajukan di domisili Termohon (Istri), sedangkan Cerai Gugat (Pasal 73) di domisili Penggugat (Istri), dengan pengecualian jika istri pergi tanpa izin atau berada di luar negeri.",
      "cite": "Bahan Wawancara Substansi PA • UU 7/1989",
      "_homogenVer": 2,
      "_oldAnsHash": "16vf1lq"
    },
    {
      "id": "aph6_24",
      "q": "<span style=\"display:inline-block;background:#ecfeff;color:#0e7490;border:1px solid #a5f3fc;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">KEPPH, Psikotes LGD/HTP & Wawancara</span><br>Berdasarkan <b>Pasal 86 UU No. 7 Tahun 1989</b>, apabila dalam gugatan harta bersama yang dikumulasikan dengan perceraian terdapat tuntutan pihak ketiga mengenai kepemilikan barang, maka Pengadilan Agama...",
      "options": [
        "Menunda pemeriksaan perkara harta bersama sampai ada putusan Peradilan Umum yang berkekuatan hukum tetap",
        "Langsung memeriksa serta memutus sengketa hak milik pihak ketiga tersebut bersama pokok perkara perceraian",
        "Menyatakan gugatan pokok perceraian beserta tuntutan harta bersama tidak dapat diterima secara keseluruhan",
        "Mencoret objek sengketa tersebut secara sepihak tanpa menunggu putusan kepemilikan dari pengadilan lain",
        "Melimpahkan kewenangan mengadili seluruh perkara perceraian dan harta bersama kepada Pengadilan Negeri"
      ],
      "answer": 0,
      "jawabanBenarTeks": "Menunda pemeriksaan perkara harta bersama sampai ada putusan Peradilan Umum yang berkekuatan hukum tetap",
      "explanation": "Pasal 86 UU 7/1989: sengketa hak milik pihak ketiga ditunda sampai ada putusan Peradilan Umum yang inkracht.",
      "cite": "Bahan Wawancara Substansi PA • Pasal 86",
      "_homogenVer": 2,
      "_oldAnsHash": "rh7ttz"
    },
    {
      "id": "aph6_25",
      "q": "<span style=\"display:inline-block;background:#ecfeff;color:#0e7490;border:1px solid #a5f3fc;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">KEPPH, Psikotes LGD/HTP & Wawancara</span><br>Menurut Pasal 132a ayat (2) HIR / Pasal 158 RBg, gugatan <b>Rekonvensi</b> (gugat balik) harus diajukan...",
      "options": [
        "Segera setelah amar putusan akhir dibacakan oleh majelis hakim",
        "Pada saat permohonan pelaksanaan eksekusi diajukan ke pengadilan",
        "Bersama-sama dengan jawaban pertama sebelum memasuki tahap pembuktian",
        "Setelah tahapan penyampaian duplik serta kesimpulan para pihak usai",
        "Bersama-sama dengan penyerahan memori banding pada tingkat kedua"
      ],
      "answer": 2,
      "jawabanBenarTeks": "Bersama-sama dengan jawaban pertama sebelum memasuki tahap pembuktian",
      "explanation": "Jika gugatan rekonvensi tidak diajukan bersama jawaban di tingkat pertama, maka tidak dapat diajukan di tingkat banding.",
      "cite": "Bahan Wawancara Substansi PA • HIR/RBg",
      "_homogenVer": 2,
      "_oldAnsHash": "1uc0al2"
    },
    {
      "id": "aph6_26",
      "q": "<span style=\"display:inline-block;background:#ecfeff;color:#0e7490;border:1px solid #a5f3fc;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">KEPPH, Psikotes LGD/HTP & Wawancara</span><br>Istilah hukum acara <b>Obscuur Libel</b> dan <b>Plurium Litis Consortium</b> berturut-turut berarti...",
      "options": [
        "Gugatan tidak jelas (kabur) dan gugatan kurang pihak",
        "Putusan pelaksanaan serta-merta dan putusan sela majelis",
        "Permohonan sita jaminan harta dan permohonan sita eksekusi",
        "Gugatan lewat waktu dan gugatan salah alamat relatif",
        "Sidang pemeriksaan setempat objek dan akta perdamaian"
      ],
      "answer": 0,
      "jawabanBenarTeks": "Gugatan tidak jelas (kabur) dan gugatan kurang pihak",
      "explanation": "Obscuur libel = posita/petitum gugatan kabur; Plurium litis consortium = pihak yang ditarik dalam gugatan tidak lengkap (kurang pihak).",
      "cite": "Notula & Bahan Substansi PA",
      "_homogenVer": 2,
      "_oldAnsHash": "1k5bots"
    },
    {
      "id": "aph6_27",
      "q": "<span style=\"display:inline-block;background:#ecfeff;color:#0e7490;border:1px solid #a5f3fc;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">KEPPH, Psikotes LGD/HTP & Wawancara</span><br>Jika dalam wawancara substansi pewawancara menanyakan <i>\"Mengapa gugatan pembagian waris tidak boleh dikumulasikan dengan gugatan pembatalan perkawinan?\"</i>, alasan yang paling tepat menurut Yahya Harahap adalah...",
      "options": [
        "Karena permohonan pembatalan perkawinan merupakan kewenangan absolut Pengadilan Tata Usaha Negara",
        "Karena penggabungan dua perkara tersebut menyebabkan perhitungan panjar biaya perkara tidak sah",
        "Karena sengketa pembagian harta waris wajib diselesaikan terlebih dahulu di Pengadilan Negeri",
        "Karena Pengadilan Agama sama sekali tidak memiliki kewenangan absolut mengadili sengketa kewarisan",
        "Karena keduanya tidak memiliki hubungan erat (koneksitas) serta berbeda dasar hukum pemeriksaannya"
      ],
      "answer": 4,
      "jawabanBenarTeks": "Karena keduanya tidak memiliki hubungan erat (koneksitas) serta berbeda dasar hukum pemeriksaannya",
      "explanation": "Syarat kumulasi objektif menurut Yahya Harahap menuntut adanya hubungan erat (koneksitas) dan hubungan hukum yang sejenis.",
      "cite": "Bahan Wawancara Substansi PA",
      "_homogenVer": 2,
      "_oldAnsHash": "13lgcro"
    },
    {
      "id": "aph6_28",
      "q": "<span style=\"display:inline-block;background:#ecfeff;color:#0e7490;border:1px solid #a5f3fc;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">KEPPH, Psikotes LGD/HTP & Wawancara</span><br>Dalam strategi menghadapi diskusi kelompok (<i>Profile Assessment</i>), perilaku yang paling dinilai positif oleh asesor psikologi adalah...",
      "options": [
        "Menyanggah setiap pemaparan peserta lain secara langsung sebelum rekan tersebut menyelesaikan kalimat",
        "Menguasai jalannya pembicaraan sejak awal hingga akhir tanpa memberi ruang tanggapan peserta lain",
        "Mengusulkan pengambilan suara terbanyak pada menit awal agar diskusi kelompok selesai lebih cepat",
        "Berinisiatif mengarahkan diskusi, aktif tanpa mendominasi, fokus topik, menghargai rekan, dan menjaga waktu",
        "Mengambil sikap pasif dan menghindari penyampaian pendapat agar terhindar dari perdebatan terbuka"
      ],
      "answer": 3,
      "jawabanBenarTeks": "Berinisiatif mengarahkan diskusi, aktif tanpa mendominasi, fokus topik, menghargai rekan, dan menjaga waktu",
      "explanation": "Enam kunci sukses LGD: Inisiatif, Aktif tanpa mendominasi, Ber-ide dengan intonasi baik, Tetap pada topik, Menghargai, dan Memperhatikan waktu.",
      "cite": "Tips Psikotest Cakim MA 2023 • LGD",
      "_homogenVer": 2,
      "_oldAnsHash": "15wlxj4"
    },
    {
      "id": "aph6_29",
      "q": "<span style=\"display:inline-block;background:#ecfeff;color:#0e7490;border:1px solid #a5f3fc;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">KEPPH, Psikotes LGD/HTP & Wawancara</span><br>Jika ditanya tentang <b>keterlibatan organisasi saat kuliah</b> dalam wawancara Cakim, hal yang perlu diperhatikan menurut pembekalan adalah...",
      "options": [
        "Menyebutkan riwayat jabatan kepemimpinan fiktif agar terlihat berpengalaman dalam memimpin organisasi",
        "Merendahkan reputasi organisasi kemahasiswaan lain untuk menonjolkan keunggulan organisasi asal sendiri",
        "Menyebutkan organisasi hukum atau prestasi relevan seraya menjaga netralitas dari afiliasi sensitif",
        "Menonjolkan keberpihakan ideologis kelompok ekstra-kampus secara terbuka di hadapan majelis penguji",
        "Menyatakan tidak pernah berinteraksi maupun mengikuti kegiatan kemahasiswaan apa pun selama kuliah"
      ],
      "answer": 2,
      "jawabanBenarTeks": "Menyebutkan organisasi hukum atau prestasi relevan seraya menjaga netralitas dari afiliasi sensitif",
      "explanation": "Organisasi hukum dan prestasi akademik/satker sangat baik ditonjolkan; hindari kesan partisan/ekstrem dan selalu utamakan netralitas hakim.",
      "cite": "Notula Pembekalan Wawancara Cakim PA",
      "_homogenVer": 2,
      "_oldAnsHash": "c1vloh"
    },
    {
      "id": "aph6_30",
      "q": "<span style=\"display:inline-block;background:#ecfeff;color:#0e7490;border:1px solid #a5f3fc;font-size:0.75rem;font-weight:800;padding:2px 8px;border-radius:6px;margin-bottom:8px;\">KEPPH, Psikotes LGD/HTP & Wawancara</span><br>Urutan proses penyelesaian perkara di Peradilan Agama secara garis besar yang wajib dikuasai dari hulu ke hilir dalam wawancara adalah...",
      "options": [
        "Pendaftaran, Penetapan Majelis dan Sidang, Pemanggilan, Jawab-Menjawab, Mediasi, Pembuktian, Kesimpulan, Minutasi, Putusan, serta Upaya Hukum/Eksekusi",
        "Pendaftaran, Penetapan Majelis dan Sidang, Pemanggilan, Pembuktian, Mediasi, Jawab-Menjawab, Kesimpulan, Putusan, Minutasi, serta Upaya Hukum/Eksekusi",
        "Pendaftaran, Penetapan Majelis dan Sidang, Pemanggilan, Mediasi, Kesimpulan, Jawab-Menjawab, Pembuktian, Putusan, Minutasi, serta Upaya Hukum/Eksekusi",
        "Pendaftaran, Penetapan Majelis dan Sidang, Pemanggilan, Mediasi, Jawab-Menjawab, Pembuktian, Kesimpulan, Putusan, Minutasi, serta Upaya Hukum/Eksekusi",
        "Pendaftaran, Pemanggilan, Penetapan Majelis dan Sidang, Mediasi, Jawab-Menjawab, Pembuktian, Putusan, Kesimpulan, Minutasi, serta Upaya Hukum/Eksekusi"
      ],
      "answer": 3,
      "jawabanBenarTeks": "Pendaftaran, Penetapan Majelis dan Sidang, Pemanggilan, Mediasi, Jawab-Menjawab, Pembuktian, Kesimpulan, Putusan, Minutasi, serta Upaya Hukum/Eksekusi",
      "explanation": "Penguasaan alur dari pendaftaran hingga minutasi, upaya hukum, dan eksekusi adalah jantung Hukum Acara Peradilan Agama.",
      "cite": "Notula Pembekalan Wawancara Cakim PA",
      "_homogenVer": 2,
      "_oldAnsHash": "1o4wztc"
    }
  ]
};
  Object.keys(BANKS_DATA).forEach(k => {
    window.PRO_TAMA_PSIKOTES_BANKS[k] = BANKS_DATA[k];
  });
})();
