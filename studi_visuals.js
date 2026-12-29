// ============================================================================
// PUSAT STUDI ASN — 20 ILUSTRASI & DIAGRAM ANIMASI KONTEKSTUAL (SVG)
// Setiap bab TWK, TIU, dan TKP memiliki visualisasi animasi khusus sesuai konsep.
// ============================================================================
window.getStudiVisualHtml = function (topicId) {
    const visuals = {
        // ======================= TWK (7 BAB) =======================
        'twk-nasionalisme': {
            badge: 'VISUAL KONSEP • NASIONALISME',
            caption: 'Nasionalisme adaptif berfokus pada kolaborasi setara & kepentingan rakyat, sedangkan chauvinisme menutup diri dan merendahkan bangsa lain.',
            svg: `<svg viewBox="0 0 640 205" class="studi-svg-anim" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <linearGradient id="gNavy" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0f2847"/><stop offset="100%" stop-color="#1e40af"/></linearGradient>
                    <linearGradient id="gRed" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#991b1b"/><stop offset="100%" stop-color="#dc2626"/></linearGradient>
                </defs>
                <!-- Sisi Kiri: Nasionalisme Adaptif -->
                <rect x="14" y="14" width="290" height="176" rx="14" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.8"/>
                <rect x="14" y="14" width="290" height="34" rx="14" fill="url(#gNavy)"/>
                <text x="159" y="36" text-anchor="middle" fill="#fde047" font-size="12" font-weight="800">NASIONALISME ADAPTIF (BENAR)</text>
                <circle cx="95" cy="108" r="28" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2" class="studi-pulse"/>
                <text x="95" y="112" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="800">NKRI</text>
                <circle cx="222" cy="108" r="26" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
                <text x="222" y="112" text-anchor="middle" fill="#166534" font-size="10.5" font-weight="800">GLOBAL</text>
                <path d="M128 100 L190 100" stroke="#2563eb" stroke-width="3" stroke-dasharray="6 4" class="studi-dash-flow"/>
                <path d="M190 116 L128 116" stroke="#16a34a" stroke-width="3" stroke-dasharray="6 4" class="studi-dash-flow"/>
                <text x="159" y="168" text-anchor="middle" fill="#1e3a8a" font-size="10.5" font-weight="700">Terbuka • Setara • Berdaulat</text>

                <!-- VS Badge -->
                <circle cx="320" cy="102" r="18" fill="#f59e0b" stroke="#ffffff" stroke-width="3"/>
                <text x="320" y="106" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="900">VS</text>

                <!-- Sisi Kanan: Chauvinisme -->
                <rect x="336" y="14" width="290" height="176" rx="14" fill="#fef2f2" stroke="#ef4444" stroke-width="1.8"/>
                <rect x="336" y="14" width="290" height="34" rx="14" fill="url(#gRed)"/>
                <text x="481" y="36" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="800">CHAUVINISME (JEBAKAN)</text>
                <polygon points="481,64 532,142 430,142" fill="#fee2e2" stroke="#dc2626" stroke-width="2" class="studi-float"/>
                <text x="481" y="114" text-anchor="middle" fill="#991b1b" font-size="11" font-weight="800">EGOIS</text>
                <text x="481" y="129" text-anchor="middle" fill="#b91c1c" font-size="9.5" font-weight="700">Merendahkan</text>
                <line x1="418" y1="74" x2="544" y2="146" stroke="#dc2626" stroke-width="2.5" opacity="0.5"/>
                <text x="481" y="168" text-anchor="middle" fill="#991b1b" font-size="10.5" font-weight="700">Menolak Asing • Fanatik Sempit</text>
            </svg>`
        },

        'twk-integritas': {
            badge: 'VISUAL KONSEP • 9 NILAI INTEGRITAS',
            caption: 'Jembatan keledai "Jumat Bersepeda KK": Jujur, Mandiri, Tanggung Jawab, Berani, Sederhana, Peduli, Disiplin, Adil, Kerja Keras.',
            svg: `<svg viewBox="0 0 640 205" class="studi-svg-anim" xmlns="http://www.w3.org/2000/svg">
                <rect x="12" y="12" width="616" height="181" rx="16" fill="#0f2847"/>
                <text x="320" y="38" text-anchor="middle" fill="#fde047" font-size="13" font-weight="800">9 NILAI ANTI-KORUPSI KPK ("JUMAT BERSEPEDA KK")</text>
                <!-- 3 Kelompok Inti -->
                <rect x="28" y="54" width="184" height="122" rx="12" fill="rgba(255,255,255,0.08)" stroke="#38bdf8" stroke-width="1.5"/>
                <text x="120" y="76" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="800">INTI (JUMAT)</text>
                <rect x="42" y="86" width="156" height="24" rx="6" fill="#1e3a8a"/><text x="120" y="102" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="700">1. Jujur • 2. Mandiri</text>
                <rect x="42" y="116" width="156" height="24" rx="6" fill="#1e3a8a"/><text x="120" y="132" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="700">3. Tanggung Jawab</text>
                <circle cx="120" cy="158" r="7" fill="#38bdf8" class="studi-pulse"/>

                <rect x="228" y="54" width="184" height="122" rx="12" fill="rgba(255,255,255,0.08)" stroke="#facc15" stroke-width="1.5"/>
                <text x="320" y="76" text-anchor="middle" fill="#fde047" font-size="11" font-weight="800">SIKAP (BERSEPEDA)</text>
                <rect x="242" y="86" width="156" height="24" rx="6" fill="#854d0e"/><text x="320" y="102" text-anchor="middle" fill="#fef08a" font-size="10.5" font-weight="700">4. Berani • 5. Sederhana</text>
                <rect x="242" y="116" width="156" height="24" rx="6" fill="#854d0e"/><text x="320" y="132" text-anchor="middle" fill="#fef08a" font-size="10.5" font-weight="700">6. Peduli • 7. Disiplin</text>
                <circle cx="320" cy="158" r="7" fill="#fde047" class="studi-pulse"/>

                <rect x="428" y="54" width="184" height="122" rx="12" fill="rgba(255,255,255,0.08)" stroke="#4ade80" stroke-width="1.5"/>
                <text x="520" y="76" text-anchor="middle" fill="#4ade80" font-size="11" font-weight="800">ETOS (ADIL + KK)</text>
                <rect x="442" y="86" width="156" height="24" rx="6" fill="#14532d"/><text x="520" y="102" text-anchor="middle" fill="#dcfce7" font-size="10.5" font-weight="700">8. Adil (Proporsional)</text>
                <rect x="442" y="116" width="156" height="24" rx="6" fill="#14532d"/><text x="520" y="132" text-anchor="middle" fill="#dcfce7" font-size="10.5" font-weight="700">9. Kerja Keras</text>
                <circle cx="520" cy="158" r="7" fill="#4ade80" class="studi-pulse"/>
            </svg>`
        },

        'twk-bela-negara': {
            badge: 'VISUAL KONSEP • LAMBANG GARUDA & 5 NILAI BELA NEGARA',
            caption: 'Pasal 27 Ayat (3) mengatur Bela Negara (hak & kewajiban seluruh warga), sedangkan Pasal 30 Ayat (1) mengatur Pertahanan & Keamanan Negara.',
            svg: `<svg viewBox="0 0 640 215" class="studi-svg-anim" xmlns="http://www.w3.org/2000/svg">
                <rect x="14" y="12" width="612" height="191" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
                <!-- Perisai Tengah + Lambang Garuda Pancasila -->
                <path d="M320 22 L380 42 L370 118 C365 148 342 168 320 179 C298 168 275 148 270 118 L260 42 Z" fill="#0f2847" stroke="#f59e0b" stroke-width="3" class="studi-pulse"/>
                <image href="https://commons.wikimedia.org/wiki/Special:FilePath/National_emblem_of_Indonesia_Garuda_Pancasila.svg" x="292" y="38" width="56" height="56" preserveAspectRatio="xMidYMid meet"/>
                <text x="320" y="114" text-anchor="middle" fill="#fde047" font-size="11.5" font-weight="900">BELA NEGARA</text>
                <text x="320" y="132" text-anchor="middle" fill="#93c5fd" font-size="10" font-weight="700">Pasal 27 (3)</text>

                <!-- 5 Pilar Simetris -->
                <rect x="28" y="30" width="196" height="38" rx="10" fill="#dbeafe" stroke="#2563eb"/>
                <text x="126" y="53" text-anchor="middle" fill="#1e3a8a" font-size="10.5" font-weight="800">1. Cinta Tanah Air</text>
                <line x1="224" y1="49" x2="262" y2="62" stroke="#2563eb" stroke-width="2" stroke-dasharray="5 3" class="studi-dash-flow"/>

                <rect x="28" y="88" width="196" height="38" rx="10" fill="#dbeafe" stroke="#2563eb"/>
                <text x="126" y="111" text-anchor="middle" fill="#1e3a8a" font-size="10.5" font-weight="800">2. Sadar Berbangsa &amp; Negara</text>
                <line x1="224" y1="107" x2="270" y2="107" stroke="#2563eb" stroke-width="2" stroke-dasharray="5 3" class="studi-dash-flow"/>

                <rect x="28" y="146" width="196" height="38" rx="10" fill="#fef3c7" stroke="#d97706"/>
                <text x="126" y="169" text-anchor="middle" fill="#92400e" font-size="10.5" font-weight="800">3. Yakin Pancasila Ideologi</text>
                <line x1="224" y1="162" x2="282" y2="140" stroke="#d97706" stroke-width="2" stroke-dasharray="5 3" class="studi-dash-flow"/>

                <rect x="416" y="52" width="196" height="38" rx="10" fill="#dcfce7" stroke="#16a34a"/>
                <text x="514" y="75" text-anchor="middle" fill="#166534" font-size="10.5" font-weight="800">4. Rela Berkorban Bangsa</text>
                <line x1="416" y1="71" x2="376" y2="78" stroke="#16a34a" stroke-width="2" stroke-dasharray="5 3" class="studi-dash-flow"/>

                <rect x="416" y="122" width="196" height="38" rx="10" fill="#dcfce7" stroke="#16a34a"/>
                <text x="514" y="145" text-anchor="middle" fill="#166534" font-size="10.5" font-weight="800">5. Kemampuan Awal Bela Negara</text>
                <line x1="416" y1="141" x2="368" y2="128" stroke="#16a34a" stroke-width="2" stroke-dasharray="5 3" class="studi-dash-flow"/>
            </svg>`
        },

        'twk-pilar-pancasila': {
            badge: 'VISUAL KONSEP • GARUDA PANCASILA & TOKOH PERUMUS',
            caption: 'Alur perumusan dasar negara: Moh. Yamin (29 Mei), Prof. Soepomo (31 Mei), dan Ir. Soekarno (1 Juni 1945) yang melahirkan istilah Pancasila.',
            svg: `<svg viewBox="0 0 640 230" class="studi-svg-anim" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <clipPath id="clipYamin"><circle cx="115" cy="96" r="24"/></clipPath>
                    <clipPath id="clipSoepomo"><circle cx="320" cy="96" r="24"/></clipPath>
                    <clipPath id="clipSoekarno"><circle cx="525" cy="96" r="24"/></clipPath>
                </defs>
                <rect x="14" y="12" width="612" height="206" rx="16" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.6"/>
                <image href="https://commons.wikimedia.org/wiki/Special:FilePath/National_emblem_of_Indonesia_Garuda_Pancasila.svg" x="48" y="20" width="28" height="28" preserveAspectRatio="xMidYMid meet"/>
                <text x="320" y="39" text-anchor="middle" fill="#92400e" font-size="12" font-weight="800">TIMELINE PERUMUSAN PANCASILA (BPUPKI SIDANG I • 1945)</text>
                <image href="https://commons.wikimedia.org/wiki/Special:FilePath/National_emblem_of_Indonesia_Garuda_Pancasila.svg" x="564" y="20" width="28" height="28" preserveAspectRatio="xMidYMid meet"/>

                <line x1="70" y1="96" x2="570" y2="96" stroke="#d97706" stroke-width="4" stroke-dasharray="8 4" class="studi-dash-flow"/>

                <!-- Moh. Yamin -->
                <circle cx="115" cy="96" r="26" fill="#0f2847" stroke="#f59e0b" stroke-width="2.5"/>
                <image href="https://commons.wikimedia.org/wiki/Special:FilePath/Mohammad_Yamin_(1954).jpg?width=200" x="91" y="72" width="48" height="48" clip-path="url(#clipYamin)" preserveAspectRatio="xMidYMid slice"/>
                <rect x="78" y="54" width="74" height="16" rx="8" fill="#0f2847"/><text x="115" y="65" text-anchor="middle" fill="#fde047" font-size="9" font-weight="800">29 MEI 1945</text>
                <rect x="30" y="130" width="170" height="72" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
                <text x="115" y="150" text-anchor="middle" fill="#0f2847" font-size="11" font-weight="800">Moh. Yamin</text>
                <text x="115" y="167" text-anchor="middle" fill="#475569" font-size="9.5">Peri Kebangsaan, Kemanusiaan,</text>
                <text x="115" y="181" text-anchor="middle" fill="#475569" font-size="9.5">Ketuhanan, Kerakyatan, Kesra</text>

                <!-- Prof. Soepomo -->
                <circle cx="320" cy="96" r="26" fill="#0f2847" stroke="#f59e0b" stroke-width="2.5"/>
                <image href="https://commons.wikimedia.org/wiki/Special:FilePath/Soepomo.jpg?width=200" x="296" y="72" width="48" height="48" clip-path="url(#clipSoepomo)" preserveAspectRatio="xMidYMid slice"/>
                <rect x="283" y="54" width="74" height="16" rx="8" fill="#0f2847"/><text x="320" y="65" text-anchor="middle" fill="#fde047" font-size="9" font-weight="800">31 MEI 1945</text>
                <rect x="235" y="130" width="170" height="72" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
                <text x="320" y="150" text-anchor="middle" fill="#0f2847" font-size="11" font-weight="800">Prof. Soepomo</text>
                <text x="320" y="167" text-anchor="middle" fill="#475569" font-size="9.5">Persatuan, Kekeluargaan,</text>
                <text x="320" y="181" text-anchor="middle" fill="#475569" font-size="9.5">Keseimbangan, Musyawarah, Adil</text>

                <!-- Ir. Soekarno -->
                <circle cx="525" cy="96" r="27" fill="#d97706" stroke="#0f2847" stroke-width="2.5" class="studi-pulse"/>
                <image href="https://commons.wikimedia.org/wiki/Special:FilePath/Presiden_Sukarno_(3x4_cropped).jpg?width=200" x="501" y="72" width="48" height="48" clip-path="url(#clipSoekarno)" preserveAspectRatio="xMidYMid slice"/>
                <rect x="488" y="54" width="74" height="16" rx="8" fill="#d97706"/><text x="525" y="65" text-anchor="middle" fill="#ffffff" font-size="9" font-weight="900">1 JUNI 1945</text>
                <rect x="440" y="130" width="170" height="72" rx="10" fill="#0f2847" stroke="#f59e0b"/>
                <text x="525" y="150" text-anchor="middle" fill="#fde047" font-size="11" font-weight="800">Ir. Soekarno</text>
                <text x="525" y="167" text-anchor="middle" fill="#ffffff" font-size="9.5" font-weight="700">Lahir Nama "PANCASILA"</text>
                <text x="525" y="182" text-anchor="middle" fill="#93c5fd" font-size="9">Trisila → Ekasila (Gotong Royong)</text>
            </svg>`
        },

        'twk-uud-amandemen': {
            badge: 'VISUAL KONSEP • HAK PREROGATIF PRESIDEN (PS 14)',
            caption: 'Kode cepat Pasal 14 UUD 1945: Grasi & Rehabilitasi butuh pertimbangan MA; Amnesti & Abolisi butuh pertimbangan DPR.',
            svg: `<svg viewBox="0 0 640 205" class="studi-svg-anim" xmlns="http://www.w3.org/2000/svg">
                <rect x="14" y="12" width="612" height="181" rx="16" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
                <rect x="220" y="24" width="200" height="38" rx="19" fill="#0f2847" class="studi-pulse"/>
                <text x="320" y="47" text-anchor="middle" fill="#fde047" font-size="12" font-weight="800">PRESIDEN (PASAL 14)</text>

                <path d="M260 62 L160 100" stroke="#1d4ed8" stroke-width="3" stroke-dasharray="6 4" class="studi-dash-flow"/>
                <path d="M380 62 L480 100" stroke="#d97706" stroke-width="3" stroke-dasharray="6 4" class="studi-dash-flow"/>

                <rect x="34" y="102" width="256" height="76" rx="12" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>
                <text x="162" y="124" text-anchor="middle" fill="#1e3a8a" font-size="12" font-weight="800">Pertimbangan MA (Ayat 1)</text>
                <rect x="52" y="135" width="220" height="28" rx="8" fill="#dbeafe"/>
                <text x="162" y="153" text-anchor="middle" fill="#1e40af" font-size="11" font-weight="800">GRASI &amp; REHABILITASI (G-R → MA)</text>

                <rect x="350" y="102" width="256" height="76" rx="12" fill="#ffffff" stroke="#d97706" stroke-width="2"/>
                <text x="478" y="124" text-anchor="middle" fill="#92400e" font-size="12" font-weight="800">Pertimbangan DPR (Ayat 2)</text>
                <rect x="368" y="135" width="220" height="28" rx="8" fill="#fef3c7"/>
                <text x="478" y="153" text-anchor="middle" fill="#b45309" font-size="11" font-weight="800">AMNESTI &amp; ABOLISI (A-A → DPR)</text>
            </svg>`
        },

        'twk-sejarah-konstitusi': {
            badge: 'VISUAL KONSEP • PERIODE KONSTITUSI RI',
            caption: 'Empat fase konstitusi Indonesia: UUD 1945 (1945–49) → Konstitusi RIS (1949–50) → UUDS 1950 (1950–59) → Kembali UUD 1945 (Dekrit 5 Juli 1959).',
            svg: `<svg viewBox="0 0 640 205" class="studi-svg-anim" xmlns="http://www.w3.org/2000/svg">
                <rect x="14" y="12" width="612" height="181" rx="16" fill="#0f2847"/>
                <text x="320" y="36" text-anchor="middle" fill="#fde047" font-size="12" font-weight="800">EVOLUSI KONSTITUSI &amp; BENTUK NEGARA INDONESIA</text>
                <line x1="60" y1="102" x2="580" y2="102" stroke="#38bdf8" stroke-width="3" stroke-dasharray="8 4" class="studi-dash-flow"/>

                <rect x="28" y="56" width="130" height="92" rx="12" fill="#1e3a8a" stroke="#60a5fa"/>
                <text x="93" y="80" text-anchor="middle" fill="#fde047" font-size="11" font-weight="800">1945 – 1949</text>
                <text x="93" y="100" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">UUD 1945</text>
                <text x="93" y="120" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Kesatuan • Presidensial</text>

                <rect x="178" y="56" width="130" height="92" rx="12" fill="#7c2d12" stroke="#fb923c"/>
                <text x="243" y="80" text-anchor="middle" fill="#fde047" font-size="11" font-weight="800">1949 – 1950</text>
                <text x="243" y="100" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">Konstitusi RIS</text>
                <text x="243" y="120" text-anchor="middle" fill="#fed7aa" font-size="9.5">Serikat • Parlementer</text>

                <rect x="328" y="56" width="130" height="92" rx="12" fill="#1e3a8a" stroke="#60a5fa"/>
                <text x="393" y="80" text-anchor="middle" fill="#fde047" font-size="11" font-weight="800">1950 – 1959</text>
                <text x="393" y="100" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">UUDS 1950</text>
                <text x="393" y="120" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Kesatuan • Parlementer</text>

                <rect x="478" y="56" width="134" height="92" rx="12" fill="#14532d" stroke="#4ade80" class="studi-pulse"/>
                <text x="545" y="80" text-anchor="middle" fill="#fde047" font-size="11" font-weight="800">5 Juli 1959 – Kini</text>
                <text x="545" y="100" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">Dekrit Presiden</text>
                <text x="545" y="120" text-anchor="middle" fill="#dcfce7" font-size="9.5">Kembali UUD 1945</text>
            </svg>`
        },

        'twk-bahasa': {
            badge: 'VISUAL KONSEP • RUMUS KALIMAT EFEKTIF',
            caption: 'Cek cepat kalimat efektif: wajib punya Subjek + Predikat jelas, hemat kata (tanpa pleonasme), serta sejajar imbuhannya (paralelisme).',
            svg: `<svg viewBox="0 0 640 205" class="studi-svg-anim" xmlns="http://www.w3.org/2000/svg">
                <rect x="14" y="12" width="612" height="181" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
                <text x="320" y="38" text-anchor="middle" fill="#0f2847" font-size="12" font-weight="800">4 SYARAT MUTLAK KALIMAT EFEKTIF (EYD V)</text>
                <rect x="28" y="56" width="135" height="114" rx="12" fill="#dbeafe" stroke="#2563eb"/>
                <text x="95" y="84" text-anchor="middle" fill="#1e3a8a" font-size="12" font-weight="800">1. S + P Jelas</text>
                <text x="95" y="106" text-anchor="middle" fill="#334155" font-size="9.5">Tanpa kata depan</text>
                <text x="95" y="122" text-anchor="middle" fill="#dc2626" font-size="9.5" font-weight="700">"Bagi/Dalam" di awal S</text>

                <rect x="178" y="56" width="135" height="114" rx="12" fill="#dcfce7" stroke="#16a34a"/>
                <text x="245" y="84" text-anchor="middle" fill="#166534" font-size="12" font-weight="800">2. Hemat Kata</text>
                <text x="245" y="106" text-anchor="middle" fill="#334155" font-size="9.5">Hindari pleonasme:</text>
                <text x="245" y="122" text-anchor="middle" fill="#dc2626" font-size="9.5" font-weight="700">"Para hadirin sekalian"</text>

                <rect x="328" y="56" width="135" height="114" rx="12" fill="#fef3c7" stroke="#d97706"/>
                <text x="395" y="84" text-anchor="middle" fill="#92400e" font-size="12" font-weight="800">3. Paralelisme</text>
                <text x="395" y="106" text-anchor="middle" fill="#334155" font-size="9.5">Imbuhan setara:</text>
                <text x="395" y="122" text-anchor="middle" fill="#15803d" font-size="9.5" font-weight="700">"me-... &amp; me-..."</text>

                <rect x="478" y="56" width="135" height="114" rx="12" fill="#ede9fe" stroke="#7c3aed" class="studi-pulse"/>
                <text x="545" y="84" text-anchor="middle" fill="#5b21b6" font-size="12" font-weight="800">4. Logis &amp; Baku</text>
                <text x="545" y="106" text-anchor="middle" fill="#334155" font-size="9.5">Apotek, Risiko, Izin,</text>
                <text x="545" y="122" text-anchor="middle" fill="#5b21b6" font-size="9.5" font-weight="700">Analisis, Sistem</text>
            </svg>`
        },

        // ======================= TIU (7 BAB) =======================
        'tiu-analogi': {
            badge: 'VISUAL KONSEP • KALIMAT JEMBATAN ANALOGI',
            caption: 'Hubungkan dua kata dengan kalimat jembatan yang spesifik & searah (Arah Kiri → Kanan tidak boleh tertukar).',
            svg: `<svg viewBox="0 0 640 205" class="studi-svg-anim" xmlns="http://www.w3.org/2000/svg">
                <rect x="14" y="12" width="612" height="181" rx="16" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.5"/>
                <rect x="40" y="42" width="140" height="46" rx="12" fill="#0f2847"/>
                <text x="110" y="70" text-anchor="middle" fill="#fde047" font-size="13" font-weight="800">KUAS</text>
                <path d="M186 65 L446 65" stroke="#16a34a" stroke-width="3.5" stroke-dasharray="7 4" class="studi-dash-flow"/>
                <rect x="235" y="48" width="170" height="32" rx="16" fill="#dcfce7" stroke="#16a34a"/>
                <text x="320" y="68" text-anchor="middle" fill="#166534" font-size="10.5" font-weight="800">"adalah alat kerja"</text>
                <rect x="454" y="42" width="140" height="46" rx="12" fill="#0f2847"/>
                <text x="524" y="70" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="800">PELUKIS</text>

                <!-- Pola Padan -->
                <rect x="40" y="118" width="140" height="46" rx="12" fill="#1e3a8a" class="studi-pulse"/>
                <text x="110" y="146" text-anchor="middle" fill="#fde047" font-size="13" font-weight="800">STETOSKOP</text>
                <path d="M186 141 L446 141" stroke="#2563eb" stroke-width="3.5" stroke-dasharray="7 4" class="studi-dash-flow"/>
                <rect x="235" y="124" width="170" height="32" rx="16" fill="#dbeafe" stroke="#2563eb"/>
                <text x="320" y="144" text-anchor="middle" fill="#1e40af" font-size="10.5" font-weight="800">"adalah alat kerja"</text>
                <rect x="454" y="118" width="140" height="46" rx="12" fill="#1e3a8a" class="studi-pulse"/>
                <text x="524" y="146" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="800">DOKTER</text>
            </svg>`
        },

        'tiu-silogisme': {
            badge: 'VISUAL KONSEP • DIAGRAM VENN & SILOGISME',
            caption: 'Hukum Emas: Jika P → Q dan Q → R, maka P → R. Ekuivalensi (kontraposisi): P → Q sama dengan ~Q → ~P.',
            svg: `<svg viewBox="0 0 640 205" class="studi-svg-anim" xmlns="http://www.w3.org/2000/svg">
                <rect x="14" y="12" width="612" height="181" rx="16" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
                <!-- Venn Berlapis -->
                <circle cx="155" cy="105" r="76" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
                <text x="155" y="45" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="800">R (Semua Cerdas)</text>
                <circle cx="155" cy="115" r="52" fill="#bfdbfe" stroke="#2563eb" stroke-width="2"/>
                <text x="155" y="79" text-anchor="middle" fill="#1e40af" font-size="10.5" font-weight="800">Q (ASN)</text>
                <circle cx="155" cy="126" r="28" fill="#0f2847" class="studi-pulse"/>
                <text x="155" y="130" text-anchor="middle" fill="#fde047" font-size="10.5" font-weight="800">P (Budi)</text>

                <!-- Rumus Kanan -->
                <rect x="275" y="28" width="326" height="44" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
                <text x="438" y="55" text-anchor="middle" fill="#0f2847" font-size="12" font-weight="800">1. Silogisme: (P → Q) &amp; (Q → R) ⟹ P → R</text>
                <rect x="275" y="82" width="326" height="44" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
                <text x="438" y="109" text-anchor="middle" fill="#b45309" font-size="12" font-weight="800">2. Modus Tollens: (P → Q) &amp; ~Q ⟹ ~P</text>
                <rect x="275" y="136" width="326" height="44" rx="10" fill="#0f2847"/>
                <text x="438" y="163" text-anchor="middle" fill="#fde047" font-size="12" font-weight="800">3. Ekuivalensi: (P → Q) ≡ (~Q → ~P) ≡ (~P ∨ Q)</text>
            </svg>`
        },

        'tiu-hitung-cepat': {
            badge: 'VISUAL KONSEP • RUMUS KILAT 5 DETIK',
            caption: 'Gunakan selisih kuadrat a² - b² = (a+b)(a-b) dan trik diskon beruntun untuk menghemat waktu berhitung hingga 70%.',
            svg: `<svg viewBox="0 0 640 205" class="studi-svg-anim" xmlns="http://www.w3.org/2000/svg">
                <rect x="14" y="12" width="612" height="181" rx="16" fill="#0f2847"/>
                <rect x="28" y="28" width="184" height="148" rx="12" fill="rgba(255,255,255,0.08)" stroke="#38bdf8"/>
                <text x="120" y="54" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="800">SELISIH KUADRAT</text>
                <text x="120" y="92" text-anchor="middle" fill="#ffffff" font-size="15" font-weight="900">a² − b²</text>
                <text x="120" y="114" text-anchor="middle" fill="#fde047" font-size="13" font-weight="800">= (a + b)(a − b)</text>
                <text x="120" y="148" text-anchor="middle" fill="#cbd5e1" font-size="9.5">55² − 45² = 100 × 10 = 1000</text>

                <rect x="228" y="28" width="184" height="148" rx="12" fill="rgba(255,255,255,0.08)" stroke="#fde047" class="studi-pulse"/>
                <text x="320" y="54" text-anchor="middle" fill="#fde047" font-size="11" font-weight="800">DISKON GANDA</text>
                <text x="320" y="90" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="800">d₁ + d₂ − (d₁·d₂)/100</text>
                <text x="320" y="120" text-anchor="middle" fill="#4ade80" font-size="11" font-weight="800">50% + 20% = 60%</text>
                <text x="320" y="148" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Bukan 70%! (50+20−10)</text>

                <rect x="428" y="28" width="184" height="148" rx="12" fill="rgba(255,255,255,0.08)" stroke="#4ade80"/>
                <text x="520" y="54" text-anchor="middle" fill="#4ade80" font-size="11" font-weight="800">AKAR TAK HINGGA</text>
                <text x="520" y="90" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="800">√(n + √(n + ...))</text>
                <text x="520" y="118" text-anchor="middle" fill="#fde047" font-size="11" font-weight="800">Cari a × (a+1) = n</text>
                <text x="520" y="148" text-anchor="middle" fill="#cbd5e1" font-size="9.5">(+) ambil besar, (−) ambil kecil</text>
            </svg>`
        },

        'tiu-deret': {
            badge: 'VISUAL KONSEP • METODE 3 LAPIS DERET',
            caption: 'Jangan langsung menyerah pada selisih pertama! Cek bertingkat: Lapis 1 (selisih langsung), Lapis 2 (bertingkat), atau Lapis 3 (loncat 1–2 suku).',
            svg: `<svg viewBox="0 0 640 205" class="studi-svg-anim" xmlns="http://www.w3.org/2000/svg">
                <rect x="14" y="12" width="612" height="181" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
                <text x="320" y="36" text-anchor="middle" fill="#0f2847" font-size="12" font-weight="800">POLA LONCATAN &amp; BERTINGKAT DERET ANGKA</text>
                <!-- Nodes -->
                <circle cx="80" cy="86" r="22" fill="#0f2847"/><text x="80" y="91" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">3</text>
                <circle cx="180" cy="86" r="22" fill="#0f2847"/><text x="180" y="91" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">5</text>
                <circle cx="280" cy="86" r="22" fill="#0f2847"/><text x="280" y="91" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">9</text>
                <circle cx="380" cy="86" r="22" fill="#0f2847"/><text x="380" y="91" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">15</text>
                <circle cx="480" cy="86" r="22" fill="#0f2847"/><text x="480" y="91" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">23</text>
                <circle cx="570" cy="86" r="22" fill="#d97706" class="studi-pulse"/><text x="570" y="91" text-anchor="middle" fill="#fff" font-size="14" font-weight="900">33</text>

                <!-- Lengkungan Lapis 1 -->
                <path d="M98 106 Q130 132 162 106" fill="none" stroke="#2563eb" stroke-width="2.5" stroke-dasharray="5 3" class="studi-dash-flow"/>
                <text x="130" y="132" text-anchor="middle" fill="#1d4ed8" font-size="11" font-weight="800">+2</text>
                <path d="M198 106 Q230 132 262 106" fill="none" stroke="#2563eb" stroke-width="2.5" stroke-dasharray="5 3" class="studi-dash-flow"/>
                <text x="230" y="132" text-anchor="middle" fill="#1d4ed8" font-size="11" font-weight="800">+4</text>
                <path d="M298 106 Q330 132 362 106" fill="none" stroke="#2563eb" stroke-width="2.5" stroke-dasharray="5 3" class="studi-dash-flow"/>
                <text x="330" y="132" text-anchor="middle" fill="#1d4ed8" font-size="11" font-weight="800">+6</text>
                <path d="M398 106 Q430 132 462 106" fill="none" stroke="#2563eb" stroke-width="2.5" stroke-dasharray="5 3" class="studi-dash-flow"/>
                <text x="430" y="132" text-anchor="middle" fill="#1d4ed8" font-size="11" font-weight="800">+8</text>
                <path d="M498 106 Q528 132 554 106" fill="none" stroke="#d97706" stroke-width="2.5" stroke-dasharray="5 3" class="studi-dash-flow"/>
                <text x="526" y="132" text-anchor="middle" fill="#b45309" font-size="11" font-weight="900">+10</text>

                <!-- Lapis 2 -->
                <rect x="130" y="148" width="396" height="28" rx="8" fill="#dbeafe"/>
                <text x="328" y="166" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="800">Lapis 2: Selisih konstan +2 di setiap lompatan!</text>
            </svg>`
        },

        'tiu-perbandingan-proyek': {
            badge: 'VISUAL KONSEP • PERBANDINGAN & PROYEK TERHENTI',
            caption: 'Senilai: kali silang; Berbalik Nilai (Pekerja vs Hari): kali sejajar! Untuk proyek terhenti, hitung sisa beban hari × pekerja.',
            svg: `<svg viewBox="0 0 640 205" class="studi-svg-anim" xmlns="http://www.w3.org/2000/svg">
                <rect x="14" y="12" width="295" height="181" rx="14" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>
                <text x="161" y="38" text-anchor="middle" fill="#1e3a8a" font-size="12" font-weight="800">SENILAI (KALI SILANG)</text>
                <text x="95" y="78" text-anchor="middle" fill="#0f2847" font-size="13" font-weight="800">a₁</text>
                <text x="225" y="78" text-anchor="middle" fill="#0f2847" font-size="13" font-weight="800">b₁</text>
                <text x="95" y="138" text-anchor="middle" fill="#0f2847" font-size="13" font-weight="800">a₂</text>
                <text x="225" y="138" text-anchor="middle" fill="#0f2847" font-size="13" font-weight="800">b₂</text>
                <line x1="112" y1="78" x2="208" y2="132" stroke="#2563eb" stroke-width="2.5" stroke-dasharray="5 3" class="studi-dash-flow"/>
                <line x1="208" y1="78" x2="112" y2="132" stroke="#2563eb" stroke-width="2.5" stroke-dasharray="5 3" class="studi-dash-flow"/>
                <text x="161" y="172" text-anchor="middle" fill="#1e40af" font-size="10.5" font-weight="700">Barang ↑ Harga ↑ • Bensin ↑ Jarak ↑</text>

                <rect x="331" y="12" width="295" height="181" rx="14" fill="#fffbeb" stroke="#d97706" stroke-width="1.6"/>
                <text x="478" y="38" text-anchor="middle" fill="#92400e" font-size="12" font-weight="800">BERBALIK NILAI (KALI SEJAJAR)</text>
                <text x="412" y="78" text-anchor="middle" fill="#0f2847" font-size="13" font-weight="800">P₁</text>
                <text x="542" y="78" text-anchor="middle" fill="#0f2847" font-size="13" font-weight="800">H₁</text>
                <text x="412" y="138" text-anchor="middle" fill="#0f2847" font-size="13" font-weight="800">P₂</text>
                <text x="542" y="138" text-anchor="middle" fill="#0f2847" font-size="13" font-weight="800">H₂</text>
                <line x1="430" y1="73" x2="524" y2="73" stroke="#d97706" stroke-width="3" stroke-dasharray="5 3" class="studi-dash-flow"/>
                <line x1="430" y1="133" x2="524" y2="133" stroke="#d97706" stroke-width="3" stroke-dasharray="5 3" class="studi-dash-flow"/>
                <text x="478" y="172" text-anchor="middle" fill="#b45309" font-size="10.5" font-weight="700">Pekerja ↑ Hari ↓ • P₁·H₁ = P₂·H₂</text>
            </svg>`
        },

        'tiu-kecepatan-jarak': {
            badge: 'VISUAL KONSEP • SEGITIGA JOKOWI (J-K-W)',
            caption: 'Tutup huruf yang dicari pada Segitiga J-K-W: Jarak = K×W, Kecepatan = J÷W, Waktu = J÷K. Berpapasan: jumlahkan kecepatan (V₁+V₂).',
            svg: `<svg viewBox="0 0 640 205" class="studi-svg-anim" xmlns="http://www.w3.org/2000/svg">
                <rect x="14" y="12" width="612" height="181" rx="16" fill="#0f2847"/>
                <!-- Segitiga JKW -->
                <polygon points="145,28 245,172 45,172" fill="#1e3a8a" stroke="#fde047" stroke-width="3"/>
                <line x1="95" y1="102" x2="195" y2="102" stroke="#fde047" stroke-width="2.5"/>
                <line x1="145" y1="102" x2="145" y2="172" stroke="#fde047" stroke-width="2.5"/>
                <text x="145" y="82" text-anchor="middle" fill="#fde047" font-size="22" font-weight="900">J</text>
                <text x="108" y="148" text-anchor="middle" fill="#ffffff" font-size="20" font-weight="900">K</text>
                <text x="182" y="148" text-anchor="middle" fill="#ffffff" font-size="20" font-weight="900">W</text>

                <!-- Animasi Berpapasan & Menyusul -->
                <rect x="275" y="28" width="326" height="68" rx="12" fill="rgba(255,255,255,0.08)" stroke="#4ade80"/>
                <text x="438" y="50" text-anchor="middle" fill="#4ade80" font-size="11.5" font-weight="800">BERPAPASAN (V₁ + V₂)</text>
                <circle cx="315" cy="74" r="8" fill="#4ade80" class="studi-pulse"/>
                <path d="M330 74 L425 74" stroke="#4ade80" stroke-width="2.5" stroke-dasharray="5 3" class="studi-dash-flow"/>
                <path d="M545 74 L450 74" stroke="#38bdf8" stroke-width="2.5" stroke-dasharray="5 3" class="studi-dash-flow"/>
                <circle cx="560" cy="74" r="8" fill="#38bdf8" class="studi-pulse"/>

                <rect x="275" y="110" width="326" height="68" rx="12" fill="rgba(255,255,255,0.08)" stroke="#fde047"/>
                <text x="438" y="132" text-anchor="middle" fill="#fde047" font-size="11.5" font-weight="800">MENYUSUL (V₂ − V₁)</text>
                <text x="438" y="156" text-anchor="middle" fill="#e2e8f0" font-size="11" font-weight="700">t susul = Selisih Jarak ÷ (V cepat − V lambat)</text>
            </svg>`
        },

        'tiu-analitis-figural': {
            badge: 'VISUAL KONSEP • ROTASI FIGURAL & MATRIKS',
            caption: 'Kunci cepat Figural: jangan lihat seluruh gambar sekaligus! Lacak 1 elemen sudut saja (misal panah kecil berputar +90° searah jarum jam).',
            svg: `<svg viewBox="0 0 640 205" class="studi-svg-anim" xmlns="http://www.w3.org/2000/svg">
                <rect x="14" y="12" width="612" height="181" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
                <text x="320" y="36" text-anchor="middle" fill="#0f2847" font-size="12" font-weight="800">PELACAKAN 1 ELEMEN ROTASI (+90° SEARAH JARUM JAM)</text>

                <rect x="48" y="58" width="96" height="96" rx="12" fill="#ffffff" stroke="#1e3a8a" stroke-width="2"/>
                <polygon points="96,72 108,96 84,96" fill="#2563eb"/>
                <text x="96" y="172" text-anchor="middle" fill="#334155" font-size="10.5" font-weight="700">0° (Atas)</text>

                <path d="M154 106 L186 106" stroke="#d97706" stroke-width="3" stroke-dasharray="4 3" class="studi-dash-flow"/>

                <rect x="196" y="58" width="96" height="96" rx="12" fill="#ffffff" stroke="#1e3a8a" stroke-width="2"/>
                <polygon points="278,106 254,118 254,94" fill="#2563eb"/>
                <text x="244" y="172" text-anchor="middle" fill="#334155" font-size="10.5" font-weight="700">+90° (Kanan)</text>

                <path d="M302 106 L334 106" stroke="#d97706" stroke-width="3" stroke-dasharray="4 3" class="studi-dash-flow"/>

                <rect x="344" y="58" width="96" height="96" rx="12" fill="#ffffff" stroke="#1e3a8a" stroke-width="2"/>
                <polygon points="392,140 404,116 380,116" fill="#2563eb"/>
                <text x="392" y="172" text-anchor="middle" fill="#334155" font-size="10.5" font-weight="700">+180° (Bawah)</text>

                <path d="M450 106 L482 106" stroke="#d97706" stroke-width="3" stroke-dasharray="4 3" class="studi-dash-flow"/>

                <rect x="492" y="58" width="96" height="96" rx="12" fill="#fffbeb" stroke="#d97706" stroke-width="2.5" class="studi-pulse"/>
                <polygon points="506,106 530,118 530,94" fill="#d97706"/>
                <text x="540" y="172" text-anchor="middle" fill="#b45309" font-size="10.5" font-weight="800">+270° (Kiri!)</text>
            </svg>`
        },

        // ======================= TKP (6 BAB) =======================
        'tkp-pelayanan': {
            badge: 'VISUAL KONSEP • ALUR SKOR 5 PELAYANAN PUBLIK',
            caption: 'Pilih opsi yang langsung memberi solusi ramah kepada masyarakat tanpa melempar tanggung jawab dan tetap patuh SOP.',
            svg: `<svg viewBox="0 0 640 205" class="studi-svg-anim" xmlns="http://www.w3.org/2000/svg">
                <rect x="14" y="12" width="612" height="181" rx="16" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
                <text x="320" y="38" text-anchor="middle" fill="#166534" font-size="12" font-weight="800">ALUR RESPON PELAYANAN PUBLIK BERBOBOT 5 POIN</text>
                <rect x="34" y="64" width="132" height="86" rx="12" fill="#ffffff" stroke="#16a34a" stroke-width="2"/>
                <text x="100" y="96" text-anchor="middle" fill="#166534" font-size="12" font-weight="800">1. Sapa &amp; Tenang</text>
                <text x="100" y="118" text-anchor="middle" fill="#475569" font-size="9.5">Dengarkan keluhan</text>
                <path d="M172 107 L198 107" stroke="#16a34a" stroke-width="3" stroke-dasharray="5 3" class="studi-dash-flow"/>

                <rect x="204" y="64" width="132" height="86" rx="12" fill="#ffffff" stroke="#16a34a" stroke-width="2"/>
                <text x="270" y="96" text-anchor="middle" fill="#166534" font-size="12" font-weight="800">2. Cek &amp; Bantu</text>
                <text x="270" y="118" text-anchor="middle" fill="#475569" font-size="9.5">Berikan solusi nyata</text>
                <path d="M342 107 L368 107" stroke="#16a34a" stroke-width="3" stroke-dasharray="5 3" class="studi-dash-flow"/>

                <rect x="374" y="64" width="132" height="86" rx="12" fill="#ffffff" stroke="#16a34a" stroke-width="2"/>
                <text x="440" y="96" text-anchor="middle" fill="#166534" font-size="12" font-weight="800">3. Patuh SOP</text>
                <text x="440" y="118" text-anchor="middle" fill="#475569" font-size="9.5">Tanpa pungli/calo</text>
                <path d="M512 107 L536 107" stroke="#d97706" stroke-width="3" stroke-dasharray="5 3" class="studi-dash-flow"/>

                <circle cx="574" cy="107" r="34" fill="#0f2847" stroke="#fde047" stroke-width="3" class="studi-pulse"/>
                <text x="574" y="105" text-anchor="middle" fill="#fde047" font-size="16" font-weight="900">+5</text>
                <text x="574" y="122" text-anchor="middle" fill="#fff" font-size="9" font-weight="700">POIN MAX</text>
            </svg>`
        },

        'tkp-jejaring': {
            badge: 'VISUAL KONSEP • JEJARING KERJA & SINERGI',
            caption: 'Hindari bekerja sendirian atau menutup diri. Skor 5 selalu mengarah pada kolaborasi aktif, komunikasi asertif, dan membangun sinergi tim.',
            svg: `<svg viewBox="0 0 640 205" class="studi-svg-anim" xmlns="http://www.w3.org/2000/svg">
                <rect x="14" y="12" width="612" height="181" rx="16" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
                <circle cx="320" cy="102" r="32" fill="#0f2847" stroke="#fde047" stroke-width="3" class="studi-pulse"/>
                <text x="320" y="106" text-anchor="middle" fill="#fde047" font-size="11.5" font-weight="800">ANDA</text>

                <line x1="292" y1="86" x2="150" y2="58" stroke="#2563eb" stroke-width="2.5" stroke-dasharray="6 4" class="studi-dash-flow"/>
                <line x1="292" y1="118" x2="150" y2="148" stroke="#2563eb" stroke-width="2.5" stroke-dasharray="6 4" class="studi-dash-flow"/>
                <line x1="348" y1="86" x2="490" y2="58" stroke="#16a34a" stroke-width="2.5" stroke-dasharray="6 4" class="studi-dash-flow"/>
                <line x1="348" y1="118" x2="490" y2="148" stroke="#16a34a" stroke-width="2.5" stroke-dasharray="6 4" class="studi-dash-flow"/>

                <rect x="38" y="36" width="142" height="42" rx="10" fill="#ffffff" stroke="#2563eb"/>
                <text x="109" y="61" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="800">Rekan Lintas Unit</text>

                <rect x="38" y="126" width="142" height="42" rx="10" fill="#ffffff" stroke="#2563eb"/>
                <text x="109" y="151" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="800">Pimpinan / Mentor</text>

                <rect x="460" y="36" width="142" height="42" rx="10" fill="#ffffff" stroke="#16a34a"/>
                <text x="531" y="61" text-anchor="middle" fill="#166534" font-size="11" font-weight="800">Mitra Eksternal</text>

                <rect x="460" y="126" width="142" height="42" rx="10" fill="#ffffff" stroke="#16a34a"/>
                <text x="531" y="151" text-anchor="middle" fill="#166534" font-size="11" font-weight="800">Komunitas Profesi</text>
            </svg>`
        },

        'tkp-sosbud': {
            badge: 'VISUAL KONSEP • ADAPTIF SOSIAL BUDAYA',
            caption: 'Ditempatkan di daerah baru? Hormati adat lokal selama tidak bertentangan dengan hukum/Pancasila, dan jaga harmoni inklusif.',
            svg: `<svg viewBox="0 0 640 205" class="studi-svg-anim" xmlns="http://www.w3.org/2000/svg">
                <rect x="14" y="12" width="612" height="181" rx="16" fill="#fffbeb" stroke="#f59e0b" stroke-width="1.5"/>
                <text x="320" y="38" text-anchor="middle" fill="#92400e" font-size="12" font-weight="800">BHINNEKA TUNGGAL IKA DALAM TUGAS ASN</text>
                <circle cx="222" cy="115" r="60" fill="rgba(37,99,235,0.16)" stroke="#2563eb" stroke-width="2" class="studi-float"/>
                <text x="208" y="111" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="800">Kearifan</text>
                <text x="208" y="127" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="800">Lokal</text>

                <circle cx="418" cy="115" r="60" fill="rgba(22,163,74,0.16)" stroke="#16a34a" stroke-width="2" class="studi-float"/>
                <text x="432" y="111" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="800">Netralitas</text>
                <text x="432" y="127" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="800">&amp; Empati</text>

                <circle cx="320" cy="115" r="32" fill="#0f2847" stroke="#fde047" stroke-width="2.5" class="studi-pulse"/>
                <text x="320" y="119" text-anchor="middle" fill="#fde047" font-size="10.5" font-weight="900">HARMONI</text>
            </svg>`
        },

        'tkp-tik': {
            badge: 'VISUAL KONSEP • TRANSFORMASI DIGITAL & KEAMANAN SIBER',
            caption: 'Skor 5 TKP TIK: mau belajar teknologi baru, mengajak/mengedukasi rekan agar ikut melek digital, serta menjaga kerahasiaan data & password.',
            svg: `<svg viewBox="0 0 640 205" class="studi-svg-anim" xmlns="http://www.w3.org/2000/svg">
                <rect x="14" y="12" width="612" height="181" rx="16" fill="#0f2847"/>
                <text x="320" y="38" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="800">3 PILAR UTAMA ASN MELEK TIK (SKOR 5)</text>
                <rect x="34" y="58" width="174" height="114" rx="12" fill="rgba(255,255,255,0.08)" stroke="#38bdf8"/>
                <text x="121" y="88" text-anchor="middle" fill="#fde047" font-size="12" font-weight="800">1. Adaptasi Cepat</text>
                <text x="121" y="114" text-anchor="middle" fill="#e2e8f0" font-size="10">Pelajari sistem baru</text>
                <text x="121" y="132" text-anchor="middle" fill="#e2e8f0" font-size="10">tanpa mengeluh gaptek</text>

                <rect x="233" y="58" width="174" height="114" rx="12" fill="rgba(255,255,255,0.08)" stroke="#4ade80" class="studi-pulse"/>
                <text x="320" y="88" text-anchor="middle" fill="#4ade80" font-size="12" font-weight="800">2. Edukasi Rekan</text>
                <text x="320" y="114" text-anchor="middle" fill="#e2e8f0" font-size="10">Ajari rekan senior agar</text>
                <text x="320" y="132" text-anchor="middle" fill="#e2e8f0" font-size="10">tim ikut produktif</text>

                <rect x="432" y="58" width="174" height="114" rx="12" fill="rgba(255,255,255,0.08)" stroke="#f59e0b"/>
                <text x="519" y="88" text-anchor="middle" fill="#fde047" font-size="12" font-weight="800">3. Keamanan Data</text>
                <text x="519" y="114" text-anchor="middle" fill="#e2e8f0" font-size="10">Tolak share OTP/akun,</text>
                <text x="519" y="132" text-anchor="middle" fill="#e2e8f0" font-size="10">jaga data rahasia instansi</text>
            </svg>`
        },

        'tkp-profesionalisme': {
            badge: 'VISUAL KONSEP • MATRIKS PRIORITAS TUGAS',
            caption: 'Saat dihadapkan benturan tugas mendesak vs acara pribadi/santai: utamakan tanggung jawab profesional, atur skala prioritas, dan selesaikan tuntas.',
            svg: `<svg viewBox="0 0 640 205" class="studi-svg-anim" xmlns="http://www.w3.org/2000/svg">
                <rect x="14" y="12" width="612" height="181" rx="16" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
                <text x="320" y="36" text-anchor="middle" fill="#0f2847" font-size="12" font-weight="800">SKALA PRIORITAS PROFESIONALISME ASN</text>
                <rect x="36" y="58" width="272" height="114" rx="12" fill="#0f2847" class="studi-pulse"/>
                <text x="172" y="86" text-anchor="middle" fill="#fde047" font-size="12.5" font-weight="800">PRIORITAS #1 (PENTING &amp; MENDESAK)</text>
                <text x="172" y="112" text-anchor="middle" fill="#ffffff" font-size="11">Kerjakan Tugas Utama &amp; Deadline</text>
                <text x="172" y="132" text-anchor="middle" fill="#93c5fd" font-size="10">Fokus, Tuntas, Tanpa Menunda</text>

                <rect x="332" y="58" width="272" height="52" rx="10" fill="#dbeafe" stroke="#2563eb"/>
                <text x="468" y="89" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="800">PRIORITAS #2: Koordinasi / Jadwalkan</text>

                <rect x="332" y="120" width="272" height="52" rx="10" fill="#fee2e2" stroke="#ef4444"/>
                <text x="468" y="151" text-anchor="middle" fill="#991b1b" font-size="11" font-weight="800">HINDARI: Mengeluh / Lempar Tugas (Skor 1)</text>
            </svg>`
        },

        'tkp-antiradikalisme': {
            badge: 'VISUAL KONSEP • PENANGANAN ANTI-RADIKALISME',
            caption: 'Prinsip ASN menghadapi indikasi radikalisme: jangan menghakimi/viral di medsos! Ajak dialog persuasif, teguhkan Pancasila, dan lapor sesuai jalur resmi.',
            svg: `<svg viewBox="0 0 640 205" class="studi-svg-anim" xmlns="http://www.w3.org/2000/svg">
                <rect x="14" y="12" width="612" height="181" rx="16" fill="#fef2f2" stroke="#ef4444" stroke-width="1.5"/>
                <text x="320" y="38" text-anchor="middle" fill="#991b1b" font-size="12" font-weight="800">PROSEDUR TEPAT MENGHADAPI INDIKASI RADIKALISME</text>

                <rect x="36" y="64" width="174" height="102" rx="12" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>
                <text x="123" y="96" text-anchor="middle" fill="#1e3a8a" font-size="11.5" font-weight="800">1. Klarifikasi Santun</text>
                <text x="123" y="118" text-anchor="middle" fill="#475569" font-size="9.5">Cek fakta &amp; dialog</text>
                <text x="123" y="134" text-anchor="middle" fill="#475569" font-size="9.5">secara persuasif</text>
                <path d="M214 115 L234 115" stroke="#2563eb" stroke-width="3" stroke-dasharray="4 3" class="studi-dash-flow"/>

                <rect x="238" y="64" width="174" height="102" rx="12" fill="#ffffff" stroke="#16a34a" stroke-width="2"/>
                <text x="325" y="96" text-anchor="middle" fill="#166534" font-size="11.5" font-weight="800">2. Teguhkan NKRI</text>
                <text x="325" y="118" text-anchor="middle" fill="#475569" font-size="9.5">Ingatkan nilai Pancasila</text>
                <text x="325" y="134" text-anchor="middle" fill="#475569" font-size="9.5">&amp; netralitas ASN</text>
                <path d="M416 115 L436 115" stroke="#16a34a" stroke-width="3" stroke-dasharray="4 3" class="studi-dash-flow"/>

                <rect x="440" y="64" width="164" height="102" rx="12" fill="#0f2847" stroke="#fde047" stroke-width="2" class="studi-pulse"/>
                <text x="522" y="96" text-anchor="middle" fill="#fde047" font-size="11.5" font-weight="800">3. Lapor Resmi</text>
                <text x="522" y="118" text-anchor="middle" fill="#e2e8f0" font-size="9.5">Laporkan ke atasan /</text>
                <text x="522" y="134" text-anchor="middle" fill="#e2e8f0" font-size="9.5">saluran pengaduan resmi</text>
            </svg>`
        }
    };

    const item = visuals[topicId];
    if (!item) return '';
    return `
        <div class="studi-visual-card">
            <div class="studi-visual-head">
                <span class="studi-visual-badge"><i class="fas fa-sparkles"></i> ${item.badge}</span>
                <span class="studi-visual-live-dot">Animasi Konsep</span>
            </div>
            <div class="studi-visual-stage">${item.svg}</div>
            <div class="studi-visual-caption"><i class="fas fa-info-circle"></i> ${item.caption}</div>
        </div>
    `;
};
