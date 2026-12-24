// =========================================================================
// ENGINE CAT TERPADU UNTUK BANK SOAL 305 HUKUM FORMIL (NON-KASUS & KASUS)
// =========================================================================

window.FORMIL_305_CONFIG = {
    nonkasus: {
        title: 'Bank Soal 305 Hukum Formil — Standar (Non-Kasus)',
        subtitle: '305 Soal Konseptual & Normatif • Modul A–F',
        storageKey: 'protama_formil305_nonkasus_v1',
        accent: '#0f766e',
        accentDark: '#115e59',
        grad: 'linear-gradient(135deg, #134e4a 0%, #0f766e 100%)',
        getData: () => window.DATA_FORMIL_305_NONKASUS || []
    },
    kasus: {
        title: 'Bank Soal 305 Hukum Formil — Kasus (Kasuistik HOTS)',
        subtitle: '305 Soal Studi Kasus Yudisial • Modul A–F',
        storageKey: 'protama_formil305_kasus_v1',
        accent: '#9f1239',
        accentDark: '#881337',
        grad: 'linear-gradient(135deg, #881337 0%, #be123c 100%)',
        getData: () => window.DATA_FORMIL_305_KASUS || []
    }
};

window.stateFormil305 = {
    activeMode: 'nonkasus',
    phase: 'intro', // 'intro' | 'running' | 'result'
    activePool: [],
    currentIndex: 0,
    answers: {},
    ragu: {},
    elapsedSeconds: 0,
    timerInterval: null,
    darkMode: false,
    reviewFilter: 'all',
    selectedModul: 'ALL'
};

window.bukaFormil305NonKasus = function() {
    window.openFormil305CAT('nonkasus');
};

window.bukaFormil305Kasus = function() {
    window.openFormil305CAT('kasus');
};

window.openFormil305CAT = function(mode) {
    const cfg = window.FORMIL_305_CONFIG[mode];
    if (!cfg) return;
    clearInterval(window.stateFormil305.timerInterval);

    window.stateFormil305.activeMode = mode;
    window.stateFormil305.phase = 'intro';
    window.stateFormil305.activePool = [];
    window.stateFormil305.currentIndex = 0;
    window.stateFormil305.answers = {};
    window.stateFormil305.ragu = {};
    window.stateFormil305.elapsedSeconds = 0;
    window.stateFormil305.reviewFilter = 'all';
    window.stateFormil305.selectedModul = 'ALL';

    try {
        const saved = localStorage.getItem(cfg.storageKey);
        if (saved) {
            const p = JSON.parse(saved);
            if (p.answers) window.stateFormil305.answers = p.answers;
            if (p.ragu) window.stateFormil305.ragu = p.ragu;
            if (typeof p.currentIndex === 'number') window.stateFormil305.currentIndex = p.currentIndex;
            if (typeof p.elapsedSeconds === 'number') window.stateFormil305.elapsedSeconds = p.elapsedSeconds;
            if (p.selectedModul) window.stateFormil305.selectedModul = p.selectedModul;
        }
    } catch (e) {}

    let ov = document.getElementById('formil305Overlay');
    if (!ov) {
        ov = document.createElement('div');
        ov.id = 'formil305Overlay';
        ov.style.cssText = 'display:none; position:fixed; inset:0; z-index:999990; background:#f8fafc; color:#0f172a; flex-direction:column; font-family:Poppins,system-ui,sans-serif; overflow:hidden;';
        ov.innerHTML = `
            <div id="f305Header" style="color:#fff; padding:14px 22px; display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap; box-shadow:0 4px 16px rgba(15,23,42,0.2);">
                <div>
                    <div id="f305HeaderTitle" style="font-weight:800; font-size:1.05rem;"></div>
                    <div id="f305HeaderSub" style="font-size:0.74rem; opacity:0.88;"></div>
                </div>
                <div style="display:flex; align-items:center; gap:8px;">
                    <span id="f305TimerBadge" style="display:none; background:rgba(255,255,255,0.2); padding:6px 12px; border-radius:8px; font-weight:800; font-size:0.85rem;">00:00</span>
                    <button id="btnF305Dark" onclick="window.toggleDarkFormil305()" style="background:rgba(255,255,255,0.16); color:#fff; border:1px solid rgba(255,255,255,0.28); padding:7px 14px; border-radius:8px; font-weight:700; cursor:pointer; font-size:0.8rem;">
                        <i class="fas fa-moon"></i> Gelap
                    </button>
                    <button onclick="window.closeFormil305()" style="background:#ef4444; color:#fff; border:none; padding:7px 14px; border-radius:8px; font-weight:800; cursor:pointer; font-size:0.85rem;">
                        <i class="fas fa-times"></i> Tutup
                    </button>
                </div>
            </div>
            <div id="f305Stage" style="flex:1; overflow-y:auto; padding:22px;"></div>
        `;
        document.body.appendChild(ov);
    }

    document.getElementById('f305Header').style.background = cfg.grad;
    document.getElementById('f305HeaderTitle').textContent = cfg.title;
    document.getElementById('f305HeaderSub').textContent = cfg.subtitle;
    ov.style.display = 'flex';
    window.renderFormil305();
};

window.saveFormil305 = function() {
    const st = window.stateFormil305;
    const cfg = window.FORMIL_305_CONFIG[st.activeMode];
    if (!cfg) return;
    try {
        localStorage.setItem(cfg.storageKey, JSON.stringify({
            answers: st.answers,
            ragu: st.ragu,
            currentIndex: st.currentIndex,
            elapsedSeconds: st.elapsedSeconds,
            selectedModul: st.selectedModul
        }));
    } catch (e) {}
};

window.closeFormil305 = function() {
    clearInterval(window.stateFormil305.timerInterval);
    window.saveFormil305();
    const ov = document.getElementById('formil305Overlay');
    if (ov) ov.style.display = 'none';
};

window.toggleDarkFormil305 = function() {
    const st = window.stateFormil305;
    st.darkMode = !st.darkMode;
    const ov = document.getElementById('formil305Overlay');
    if (ov) {
        ov.style.background = st.darkMode ? '#0f172a' : '#f8fafc';
        ov.style.color = st.darkMode ? '#e2e8f0' : '#0f172a';
    }
    const btn = document.getElementById('btnF305Dark');
    if (btn) btn.innerHTML = st.darkMode ? '<i class="fas fa-sun"></i> Terang' : '<i class="fas fa-moon"></i> Gelap';
    window.renderFormil305();
};

window.startFormil305 = function(modulFilter, resetDraft) {
    const st = window.stateFormil305;
    const cfg = window.FORMIL_305_CONFIG[st.activeMode];
    const all = cfg.getData();

    if (resetDraft) {
        st.answers = {};
        st.ragu = {};
        st.currentIndex = 0;
        st.elapsedSeconds = 0;
    }

    st.selectedModul = modulFilter || 'ALL';
    if (st.selectedModul === 'RANDOM50') {
        const copy = all.slice().sort(() => Math.random() - 0.5).slice(0, 50);
        st.activePool = copy;
        st.currentIndex = 0;
    } else if (st.selectedModul === 'ALL') {
        st.activePool = all;
    } else {
        st.activePool = all.filter(q => q.klaster === st.selectedModul);
        st.currentIndex = 0;
    }

    if (st.currentIndex >= st.activePool.length) st.currentIndex = 0;
    st.phase = 'running';
    clearInterval(st.timerInterval);
    st.timerInterval = setInterval(() => {
        st.elapsedSeconds++;
        const tb = document.getElementById('f305TimerBadge');
        if (tb) {
            const m = String(Math.floor(st.elapsedSeconds / 60)).padStart(2, '0');
            const s = String(st.elapsedSeconds % 60).padStart(2, '0');
            tb.textContent = m + ':' + s;
        }
    }, 1000);
    window.saveFormil305();
    window.renderFormil305();
};

window.selectAnsFormil305 = function(qId, opt) {
    window.stateFormil305.answers[qId] = opt;
    window.saveFormil305();
    window.renderFormil305();
};

window.toggleRaguFormil305 = function(qId) {
    const st = window.stateFormil305;
    st.ragu[qId] = !st.ragu[qId];
    window.saveFormil305();
    window.renderFormil305();
};

window.jumpFormil305 = function(idx) {
    window.stateFormil305.currentIndex = idx;
    window.saveFormil305();
    window.renderFormil305();
};

window.finishFormil305 = function() {
    clearInterval(window.stateFormil305.timerInterval);
    window.stateFormil305.phase = 'result';
    window.stateFormil305.reviewFilter = 'all';
    window.saveFormil305();
    window.renderFormil305();
};

window.ulangiSalahRaguFormil305 = function() {
    const st = window.stateFormil305;
    const wrongPool = st.activePool.filter(q => st.answers[q.id] !== q.kunci || st.ragu[q.id]);
    if (!wrongPool.length) return;
    wrongPool.forEach(q => {
        delete st.answers[q.id];
        delete st.ragu[q.id];
    });
    st.activePool = wrongPool;
    st.currentIndex = 0;
    st.phase = 'running';
    window.saveFormil305();
    window.renderFormil305();
};

window.renderFormil305 = function() {
    const stage = document.getElementById('f305Stage');
    const tb = document.getElementById('f305TimerBadge');
    if (!stage) return;

    const st = window.stateFormil305;
    const cfg = window.FORMIL_305_CONFIG[st.activeMode];
    const all = cfg.getData();
    const isDark = st.darkMode;
    const cardBg = isDark ? '#1e293b' : '#ffffff';
    const borderCol = isDark ? '#334155' : '#e2e8f0';
    const mutedCol = isDark ? '#94a3b8' : '#64748b';

    if (tb) tb.style.display = st.phase === 'running' ? 'inline-block' : 'none';

    if (st.phase === 'intro') {
        const modCounts = {};
        all.forEach(q => { modCounts[q.klaster] = (modCounts[q.klaster] || 0) + 1; });
        const answeredSaved = Object.keys(st.answers).length;

        stage.innerHTML = `
            <div style="max-width:880px; margin:0 auto;">
                <div style="background:${cfg.grad}; color:#fff; border-radius:18px; padding:28px; margin-bottom:20px; box-shadow:0 10px 28px rgba(15,23,42,0.18);">
                    <div style="font-size:0.78rem; font-weight:800; opacity:0.88; letter-spacing:0.6px; text-transform:uppercase;">${cfg.subtitle}</div>
                    <h2 style="margin:6px 0 10px 0; font-size:1.6rem; font-weight:800;">${cfg.title}</h2>
                    <p style="margin:0; font-size:0.9rem; line-height:1.65; opacity:0.95;">
                        Pilih kerjakan seluruh <b>${all.length} Soal</b>, fokus per <b>Modul A–F</b>, atau <b>50 Soal Acak</b>. Progres otomatis tersimpan di browser.
                    </p>
                </div>

                ${answeredSaved > 0 ? `
                    <div style="background:${cardBg}; border:1px solid ${cfg.accent}; border-radius:14px; padding:16px 20px; margin-bottom:18px; display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:12px;">
                        <div>
                            <div style="font-weight:800; color:${cfg.accent};">Draft Tersimpan: ${answeredSaved} / ${all.length} soal terjawab</div>
                            <div style="font-size:0.82rem; color:${mutedCol};">Lanjutkan dari terakhir dikerjakan atau mulai ulang dari nol.</div>
                        </div>
                        <div style="display:flex; gap:8px;">
                            <button onclick="window.startFormil305('${st.selectedModul}', false)" style="background:${cfg.accent}; color:#fff; border:none; padding:10px 18px; border-radius:10px; font-weight:800; cursor:pointer;">Lanjutkan Draft</button>
                            <button onclick="window.startFormil305('ALL', true)" style="background:#ef4444; color:#fff; border:none; padding:10px 16px; border-radius:10px; font-weight:700; cursor:pointer;">Reset</button>
                        </div>
                    </div>
                ` : ''}

                <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:12px; margin-bottom:18px;">
                    <button onclick="window.startFormil305('ALL', false)" style="background:${cfg.accent}; color:#fff; border:none; border-radius:14px; padding:18px; text-align:left; cursor:pointer; box-shadow:0 4px 14px rgba(15,23,42,0.12);">
                        <div style="font-size:0.74rem; font-weight:800; opacity:0.85;">MODE PENUH</div>
                        <div style="font-size:1.1rem; font-weight:800; margin-top:4px;">Semua ${all.length} Soal</div>
                    </button>
                    <button onclick="window.startFormil305('RANDOM50', true)" style="background:${cardBg}; color:${isDark ? '#f8fafc' : '#0f172a'}; border:1.5px solid ${cfg.accent}; border-radius:14px; padding:18px; text-align:left; cursor:pointer;">
                        <div style="font-size:0.74rem; font-weight:800; color:${cfg.accent};">DRILL KILAT</div>
                        <div style="font-size:1.1rem; font-weight:800; margin-top:4px;">50 Soal Acak</div>
                    </button>
                </div>

                <div style="font-weight:800; font-size:0.9rem; margin-bottom:10px;">Atau Pilih Fokus per Modul:</div>
                <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(190px, 1fr)); gap:10px;">
                    ${Object.entries(modCounts).map(([m, cnt]) => `
                        <button onclick="window.startFormil305('${m}', false)" style="background:${cardBg}; color:${isDark ? '#e2e8f0' : '#0f172a'}; border:1px solid ${borderCol}; border-left:4px solid ${cfg.accent}; border-radius:12px; padding:14px; text-align:left; cursor:pointer;">
                            <div style="font-weight:800; font-size:0.95rem;">${m}</div>
                            <div style="font-size:0.8rem; color:${mutedCol}; margin-top:2px;">${cnt} Soal</div>
                        </button>
                    `).join('')}
                </div>
            </div>
        `;
        return;
    }

    if (st.phase === 'running') {
        const pool = st.activePool;
        const q = pool[st.currentIndex];
        const userAns = st.answers[q.id];
        const answeredCount = pool.filter(item => st.answers[item.id]).length;
        const raguCount = pool.filter(item => st.ragu[item.id]).length;

        const gridHtml = pool.map((item, idx) => {
            const isCur = idx === st.currentIndex;
            const isAns = !!st.answers[item.id];
            const isRagu = !!st.ragu[item.id];
            let bg = isDark ? '#334155' : '#f1f5f9';
            let fg = isDark ? '#e2e8f0' : '#334155';
            if (isAns) { bg = '#059669'; fg = '#fff'; }
            if (isRagu) { bg = '#f59e0b'; fg = '#fff'; }
            if (isCur) { bg = cfg.accent; fg = '#fff'; }
            return `<button onclick="window.jumpFormil305(${idx})" style="padding:6px 0; border-radius:6px; border:${isCur ? '2px solid #fbbf24' : 'none'}; background:${bg}; color:${fg}; font-weight:800; font-size:0.74rem; cursor:pointer;">${idx + 1}</button>`;
        }).join('');

        stage.innerHTML = `
            <div style="max-width:1180px; margin:0 auto; display:grid; grid-template-columns:minmax(0,1fr) 290px; gap:18px; align-items:start;">
                <div style="background:${cardBg}; border:1px solid ${borderCol}; border-radius:16px; padding:24px;">
                    <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:8px; margin-bottom:14px;">
                        <span style="background:${cfg.accent}; color:#fff; padding:4px 12px; border-radius:8px; font-size:0.78rem; font-weight:800;">SOAL NO. ${st.currentIndex + 1} / ${pool.length}</span>
                        <span style="font-size:0.78rem; font-weight:700; color:${mutedCol};">${q.klaster} • ${q.kategori}</span>
                    </div>
                    <p style="font-size:1.02rem; font-weight:600; line-height:1.7; margin:0 0 18px 0;">${q.tanya}</p>
                    <div style="display:grid; gap:10px; margin-bottom:20px;">
                        ${['A', 'B', 'C', 'D', 'E'].map(k => {
                            const sel = userAns === k;
                            return `
                                <button onclick="window.selectAnsFormil305(${q.id}, '${k}')" style="display:flex; align-items:flex-start; gap:12px; text-align:left; padding:13px 16px; border-radius:12px; border:1.5px solid ${sel ? cfg.accent : borderCol}; background:${sel ? 'rgba(15,118,110,0.1)' : cardBg}; color:${isDark ? '#f8fafc' : '#0f172a'}; cursor:pointer; font-size:0.93rem; line-height:1.55;">
                                    <span style="flex-shrink:0; width:26px; height:26px; border-radius:7px; background:${sel ? cfg.accent : (isDark ? '#334155' : '#f1f5f9')}; color:${sel ? '#fff' : (isDark ? '#e2e8f0' : '#334155')}; display:flex; align-items:center; justify-content:center; font-weight:800; font-size:0.82rem;">${k}</span>
                                    <span>${q.opsi[k]}</span>
                                </button>
                            `;
                        }).join('')}
                    </div>
                    <div style="display:flex; flex-wrap:wrap; justify-content:space-between; gap:10px; border-top:1px solid ${borderCol}; padding-top:14px;">
                        <button onclick="window.jumpFormil305(${Math.max(0, st.currentIndex - 1)})" ${st.currentIndex === 0 ? 'disabled' : ''} style="padding:10px 18px; border-radius:10px; border:1px solid ${borderCol}; background:${cardBg}; color:${isDark ? '#e2e8f0' : '#334155'}; font-weight:700; cursor:pointer;">← Sebelumnya</button>
                        <button onclick="window.toggleRaguFormil305(${q.id})" style="padding:10px 18px; border-radius:10px; border:none; background:${st.ragu[q.id] ? '#f59e0b' : '#fef3c7'}; color:${st.ragu[q.id] ? '#fff' : '#92400e'}; font-weight:800; cursor:pointer;">⚑ ${st.ragu[q.id] ? 'Ditandai Ragu' : 'Tandai Ragu-Ragu'}</button>
                        ${st.currentIndex < pool.length - 1
                            ? `<button onclick="window.jumpFormil305(${st.currentIndex + 1})" style="padding:10px 20px; border-radius:10px; border:none; background:${cfg.accent}; color:#fff; font-weight:800; cursor:pointer;">Selanjutnya →</button>`
                            : `<button onclick="window.finishFormil305()" style="padding:10px 20px; border-radius:10px; border:none; background:#059669; color:#fff; font-weight:800; cursor:pointer;">Kumpulkan &amp; Nilai ✓</button>`
                        }
                    </div>
                </div>
                <div style="background:${cardBg}; border:1px solid ${borderCol}; border-radius:16px; padding:16px;">
                    <div style="font-weight:800; font-size:0.86rem; margin-bottom:10px;">Navigasi (${answeredCount}/${pool.length} Dijawab)</div>
                    <div style="display:grid; grid-template-columns:repeat(5, 1fr); gap:5px; max-height:360px; overflow-y:auto; padding-right:4px; margin-bottom:12px;">
                        ${gridHtml}
                    </div>
                    <div style="display:flex; justify-content:space-between; font-size:0.72rem; color:${mutedCol}; margin-bottom:12px;">
                        <span>🟢 Jawab: ${answeredCount}</span>
                        <span>🟡 Ragu: ${raguCount}</span>
                        <span>⚪ Kosong: ${pool.length - answeredCount}</span>
                    </div>
                    <button onclick="window.finishFormil305()" style="width:100%; background:#059669; color:#fff; border:none; padding:11px; border-radius:10px; font-weight:800; cursor:pointer; margin-bottom:8px;">Selesai &amp; Lihat Skor</button>
                    <button onclick="window.stateFormil305.phase='intro'; clearInterval(window.stateFormil305.timerInterval); window.renderFormil305();" style="width:100%; background:transparent; color:${mutedCol}; border:1px solid ${borderCol}; padding:8px; border-radius:10px; font-weight:700; cursor:pointer; font-size:0.8rem;">Kembali ke Menu</button>
                </div>
            </div>
        `;
        return;
    }

    // RESULT PHASE
    const pool = st.activePool;
    const total = pool.length;
    let benar = 0;
    const modStats = {};
    pool.forEach(q => {
        if (!modStats[q.klaster]) modStats[q.klaster] = { total: 0, benar: 0 };
        modStats[q.klaster].total++;
        if (st.answers[q.id] === q.kunci) {
            benar++;
            modStats[q.klaster].benar++;
        }
    });
    const pct = total ? Math.round((benar / total) * 100) : 0;
    const wrongOrRagu = pool.filter(q => st.answers[q.id] !== q.kunci || st.ragu[q.id]).length;

    const reviewHtml = pool.map((q, idx) => {
        const ua = st.answers[q.id];
        const ok = ua === q.kunci;
        if (st.reviewFilter === 'wrong' && ok) return '';
        if (st.reviewFilter === 'correct' && !ok) return '';
        return `
            <div style="background:${cardBg}; border:1px solid ${borderCol}; border-left:5px solid ${ok ? '#16a34a' : '#dc2626'}; border-radius:14px; padding:18px; margin-bottom:14px;">
                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:8px;">
                    <span style="font-weight:800; font-size:0.84rem;">#${idx + 1} (ID ${q.id}) • ${q.klaster} • ${q.kategori}</span>
                    <span style="background:${ok ? '#dcfce7' : '#fee2e2'}; color:${ok ? '#166534' : '#991b1b'}; padding:3px 10px; border-radius:999px; font-size:0.75rem; font-weight:800;">
                        ${ok ? '✓ Benar' : '✗ Salah (Anda: ' + (ua || 'Kosong') + ' | Kunci: ' + q.kunci + ')'}
                    </span>
                </div>
                <p style="margin:0 0 10px 0; font-weight:600; line-height:1.6;">${q.tanya}</p>
                <div style="font-size:0.88rem; margin-bottom:8px;">
                    <div><b>Kunci (${q.kunci}):</b> ${q.opsi[q.kunci]}</div>
                    ${!ok && ua ? `<div style="color:#dc2626; margin-top:4px;"><b>Pilihan Anda (${ua}):</b> ${q.opsi[ua]}</div>` : ''}
                </div>
                <div style="background:rgba(15,118,110,0.08); border-radius:10px; padding:12px 14px; font-size:0.86rem; line-height:1.6;">
                    <b>Pembahasan:</b> ${q.pembahasan}
                </div>
            </div>
        `;
    }).join('');

    stage.innerHTML = `
        <div style="max-width:960px; margin:0 auto;">
            <div style="background:${cfg.grad}; color:#fff; border-radius:18px; padding:26px; margin-bottom:20px;">
                <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:14px;">
                    <div>
                        <div style="font-size:0.76rem; font-weight:800; opacity:0.85;">HASIL SIMULASI — ${cfg.title.toUpperCase()}</div>
                        <h2 style="margin:4px 0 6px 0; font-size:2rem; font-weight:800;">Skor: ${benar} / ${total} (${pct}%)</h2>
                    </div>
                    <div style="display:flex; gap:10px; flex-wrap:wrap;">
                        ${wrongOrRagu > 0 ? `<button onclick="window.ulangiSalahRaguFormil305()" style="background:#fef3c7; color:#92400e; border:none; padding:11px 16px; border-radius:10px; font-weight:800; cursor:pointer;">Ulangi Salah/Ragu (${wrongOrRagu})</button>` : ''}
                        <button onclick="window.stateFormil305.phase='intro'; window.renderFormil305();" style="background:#fff; color:#0f172a; border:none; padding:11px 16px; border-radius:10px; font-weight:800; cursor:pointer;">Menu Modul</button>
                    </div>
                </div>
            </div>

            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(170px, 1fr)); gap:10px; margin-bottom:18px;">
                ${Object.entries(modStats).map(([k, v]) => `
                    <div style="background:${cardBg}; border:1px solid ${borderCol}; border-radius:12px; padding:12px;">
                        <div style="font-size:0.74rem; font-weight:700; color:${mutedCol};">${k}</div>
                        <div style="font-size:1.1rem; font-weight:800; margin-top:4px;">${v.benar} / ${v.total} (${Math.round((v.benar / v.total) * 100)}%)</div>
                    </div>
                `).join('')}
            </div>

            <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:16px;">
                <button onclick="window.stateFormil305.reviewFilter='all'; window.renderFormil305();" style="padding:8px 14px; border-radius:8px; border:1px solid ${borderCol}; background:${st.reviewFilter === 'all' ? cfg.accent : cardBg}; color:${st.reviewFilter === 'all' ? '#fff' : (isDark ? '#e2e8f0' : '#0f172a')}; font-weight:700; cursor:pointer;">Semua (${total})</button>
                <button onclick="window.stateFormil305.reviewFilter='wrong'; window.renderFormil305();" style="padding:8px 14px; border-radius:8px; border:1px solid ${borderCol}; background:${st.reviewFilter === 'wrong' ? '#dc2626' : cardBg}; color:${st.reviewFilter === 'wrong' ? '#fff' : (isDark ? '#e2e8f0' : '#0f172a')}; font-weight:700; cursor:pointer;">Salah (${total - benar})</button>
                <button onclick="window.stateFormil305.reviewFilter='correct'; window.renderFormil305();" style="padding:8px 14px; border-radius:8px; border:1px solid ${borderCol}; background:${st.reviewFilter === 'correct' ? '#059669' : cardBg}; color:${st.reviewFilter === 'correct' ? '#fff' : (isDark ? '#e2e8f0' : '#0f172a')}; font-weight:700; cursor:pointer;">Benar (${benar})</button>
            </div>

            ${reviewHtml}
        </div>
    `;
};
