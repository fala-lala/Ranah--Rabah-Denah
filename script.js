const suara = window.speechSynthesis;
let laju = parseFloat(localStorage.getItem('ranah_laju')) || 0.95;

// State aplikasi saat ini
let state = {
    mode: 'lantai', // 'lantai' | 'ruangan' | 'rute'
    dari: 'lobi-1',
    lantai: null,
    ruang: null,
    isEvakuasi: false,
    langkahAktif: [],
    judulTujuan: '',
    subJudul: '',
    indexLangkah: 0,
    teksBacaanSaatIni: ''
};

// Ambil parameter URL jika ada (?dari=lobi-1&lantai=1&ke=toilet)
const params = new URLSearchParams(window.location.search);
if (params.get('dari') && DATA_RANAH.titik_awal[params.get('dari')]) {
    state.dari = params.get('dari');
}

// Elemen DOM
const visualizer = document.getElementById('visualizer');
const statusSuara = document.getElementById('status-suara');
const lokasiBadge = document.getElementById('lokasi-badge');
const viewMenu = document.getElementById('view-menu');
const viewRute = document.getElementById('view-rute');
const menuKicker = document.getElementById('menu-kicker');
const menuHeading = document.getElementById('menu-heading');
const menuList = document.getElementById('menu-list');
const btnEvakuasi = document.getElementById('btn-evakuasi');
const btnBackLantai = document.getElementById('btn-back-lantai');

// Elemen Rute
const stepCard = document.getElementById('step-card');
const elHitung = document.getElementById('hitung');
const elRuteSub = document.getElementById('rute-sub-label');
const elRuteJudul = document.getElementById('rute-judul');
const elTeksLangkah = document.getElementById('teks-langkah');
const btnSebelum = document.getElementById('btn-sebelum');
const btnLanjut = document.getElementById('btn-lanjut');
const btnGantiTujuan = document.getElementById('btn-ganti-tujuan');
const btnUlangiUtama = document.getElementById('btn-ulangi-utama');

// Fungsi Text-to-Speech
function bicara(teks, sesudah) {
    if (!suara) return;
    suara.cancel();
    const u = new SpeechSynthesisUtterance(teks);
    u.lang = 'id-ID';
    u.rate = laju;

    u.onstart = () => {
        if (visualizer) visualizer.classList.add('aktif');
        if (statusSuara) statusSuara.textContent = 'Sedang berbicara...';
    };
    u.onend = () => {
        if (visualizer) visualizer.classList.remove('aktif');
        if (statusSuara) statusSuara.textContent = 'Selesai';
        if (sesudah) sesudah();
    };
    u.onerror = () => {
        if (visualizer) visualizer.classList.remove('aktif');
    };

    suara.speak(u);
}

// ---------- RENDER TAMPILAN 1: PILIH LANTAI ----------
function tampilkanLantai(autoBicara = true) {
    state.mode = 'lantai';
    state.lantai = null;
    state.isEvakuasi = false;

    lokasiBadge.textContent = '📍 ' + DATA_RANAH.titik_awal[state.dari];
    viewMenu.style.display = 'block';
    viewRute.style.display = 'none';
    menuKicker.style.display = 'none';
    menuHeading.textContent = 'Pilih Lantai';
    btnEvakuasi.style.display = 'flex';
    btnBackLantai.style.display = 'none';

    menuList.innerHTML = '';
    Object.entries(DATA_RANAH.gedung).forEach(([no, dataL]) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <button type="button" class="card-link" data-lantai="${no}">
                <div>
                    <span class="card-title">${dataL.nama_lantai}</span>
                    <span class="card-desc">${dataL.keterangan}</span>
                </div>
                <span class="card-num" aria-hidden="true">0${no}</span>
            </button>
        `;
        li.querySelector('button').addEventListener('click', () => tampilkanRuangan(no, true));
        menuList.appendChild(li);
    });

    state.teksBacaanSaatIni = `Selamat datang di Ranah. Anda berada di ${DATA_RANAH.titik_awal[state.dari]}. Pilih Lantai 1 sampai Lantai 5, atau tekan tombol Perintah Suara di kanan bawah untuk menyebutkan tujuan Anda.`;
    if (autoBicara) bicara(state.teksBacaanSaatIni);
}

// ---------- RENDER TAMPILAN 2: PILIH RUANGAN ----------
function tampilkanRuangan(noLantai, autoBicara = true) {
    const infoLantai = DATA_RANAH.gedung[noLantai];
    if (!infoLantai) return;

    state.mode = 'ruangan';
    state.lantai = noLantai;
    state.isEvakuasi = false;

    viewMenu.style.display = 'block';
    viewRute.style.display = 'none';
    menuKicker.style.display = 'block';
    menuKicker.textContent = infoLantai.nama_lantai;
    menuHeading.textContent = 'Pilih Ruangan';
    btnEvakuasi.style.display = 'none';
    btnBackLantai.style.display = 'flex';

    menuList.innerHTML = '';
    const daftarNama = [];

    Object.entries(infoLantai.ruangan).forEach(([kode, detail]) => {
        daftarNama.push(detail.nama);
        const li = document.createElement('li');
        li.innerHTML = `
            <button type="button" class="card-link" data-ruang="${kode}">
                <div>
                    <span class="card-title">${detail.nama}</span>
                    <span class="card-desc">${detail.langkah.length} langkah panduan</span>
                </div>
                <span class="card-num" aria-hidden="true">➔</span>
            </button>
        `;
        li.querySelector('button').addEventListener('click', () => mulaiRute(noLantai, kode, false, true));
        menuList.appendChild(li);
    });

    state.teksBacaanSaatIni = `${infoLantai.nama_lantai}. Ruangan yang tersedia: ${daftarNama.join(', ')}. Pilih salah satu ruangan di layar.`;
    if (autoBicara) bicara(state.teksBacaanSaatIni);
}

// ---------- RENDER TAMPILAN 3: PANDUAN RUTE / EVAKUASI ----------
function mulaiRute(noLantai, kodeRuang, isEvakuasi = false, autoBicara = true) {
    state.mode = 'rute';
    state.isEvakuasi = isEvakuasi;
    state.indexLangkah = 0;

    if (isEvakuasi) {
        state.langkahAktif = DATA_RANAH.rute_evakuasi.langkah;
        state.judulTujuan = DATA_RANAH.rute_evakuasi.nama;
        state.subJudul = 'Mode Darurat';
        stepCard.classList.add('evakuasi');
    } else {
        const infoLantai = DATA_RANAH.gedung[noLantai];
        const detail = infoLantai.ruangan[kodeRuang];
        state.langkahAktif = detail.langkah;
        state.judulTujuan = detail.nama;
        state.subJudul = infoLantai.nama_lantai;
        stepCard.classList.remove('evakuasi');
    }

    viewMenu.style.display = 'none';
    viewRute.style.display = 'flex';
    elRuteSub.textContent = state.subJudul;
    elRuteJudul.textContent = state.judulTujuan;

    renderLangkah(autoBicara);
}

function renderLangkah(autoBicara = true) {
    const total = state.langkahAktif.length;
    const i = state.indexLangkah;

    elHitung.textContent = `LANGKAH ${i + 1} / ${total}`;
    elTeksLangkah.textContent = state.langkahAktif[i];
    btnSebelum.disabled = (i === 0);
    btnLanjut.textContent = (i === total - 1) ? '✅ Selesai' : 'Lanjut ➡';

    if (navigator.vibrate) navigator.vibrate(60);

    let kalimat = `Langkah ${i + 1} dari ${total}. ${state.langkahAktif[i]}`;
    if (i === total - 1) kalimat += ` Anda sudah sampai di ${state.judulTujuan}.`;

    state.teksBacaanSaatIni = kalimat;
    if (autoBicara) bicara(kalimat);
}

// Event Listener Tombol Navigasi
btnEvakuasi.addEventListener('click', () => mulaiRute(null, null, true, true));
btnBackLantai.addEventListener('click', () => tampilkanLantai(true));
btnGantiTujuan.addEventListener('click', () => tampilkanLantai(true));
btnUlangiUtama.addEventListener('click', () => bicara(state.teksBacaanSaatIni));

btnSebelum.addEventListener('click', () => {
    if (state.indexLangkah > 0) {
        state.indexLangkah--;
        renderLangkah(true);
    }
});

btnLanjut.addEventListener('click', () => {
    if (state.indexLangkah < state.langkahAktif.length - 1) {
        state.indexLangkah++;
        renderLangkah(true);
    } else {
        if (navigator.vibrate) navigator.vibrate([100, 50, 100]);
        bicara(`Panduan selesai. Anda sudah sampai di ${state.judulTujuan}.`);
    }
});

// Kecepatan suara
document.querySelectorAll('.speed-btn').forEach(b => {
    if (parseFloat(b.dataset.laju) === laju) b.classList.add('aktif');
    else b.classList.remove('aktif');

    b.addEventListener('click', () => {
        laju = parseFloat(b.dataset.laju);
        localStorage.setItem('ranah_laju', laju);
        document.querySelectorAll('.speed-btn').forEach(x => x.classList.remove('aktif'));
        b.classList.add('aktif');
        bicara('Kecepatan suara diubah.');
    });
});

// Swipe gesture di layar HP saat mode rute
let startX = 0;
document.addEventListener('touchstart', e => { startX = e.changedTouches[0].screenX; }, { passive: true });
document.addEventListener('touchend', e => {
    if (state.mode !== 'rute') return;
    const diff = startX - e.changedTouches[0].screenX;
    if (diff > 65) btnLanjut.click();
    else if (diff < -65 && !btnSebelum.disabled) btnSebelum.click();
}, { passive: true });

if ('wakeLock' in navigator) navigator.wakeLock.request('screen').catch(() => {});

// ---------- FITUR PERINTAH SUARA (SPEECH RECOGNITION) ----------
const btnMic = document.getElementById('btn-mic');
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

if (btnMic && SpeechRecognition) {
    const recog = new SpeechRecognition();
    recog.lang = 'id-ID';
    recog.interimResults = false;

    btnMic.addEventListener('click', () => {
        suara.cancel();
        btnMic.classList.add('listening');
        btnMic.textContent = '🛑 Mendengarkan...';
        if (navigator.vibrate) navigator.vibrate(80);
        recog.start();
    });

    recog.onresult = (event) => {
        const ucapan = event.results[0][0].transcript.toLowerCase();
        if (statusSuara) statusSuara.textContent = 'Perintah: "' + ucapan + '"';

        if (state.mode === 'rute') {
            if (ucapan.includes('lanjut') || ucapan.includes('berikut')) btnLanjut.click();
            else if (ucapan.includes('mundur') || ucapan.includes('sebelum')) btnSebelum.click();
            else if (ucapan.includes('ulang')) bicara(state.teksBacaanSaatIni);
            else if (ucapan.includes('kembali') || ucapan.includes('menu')) tampilkanLantai(true);
            else bicara('Perintah tidak dikenali. Ucapkan lanjut, mundur, ulangi, atau kembali.');
            return;
        }

        // Cek perintah darurat
        if (ucapan.includes('darurat') || ucapan.includes('evakuasi')) {
            mulaiRute(null, null, true, true);
            return;
        }

        // Cek perintah kembali ke lantai
        if (state.mode === 'ruangan' && (ucapan.includes('kembali') || ucapan.includes('ganti lantai'))) {
            tampilkanLantai(true);
            return;
        }

        // Cari kecocokan dengan tombol yang tampil di menu
        const cards = menuList.querySelectorAll('.card-link');
        let ketemu = false;
        cards.forEach(card => {
            const teksCard = card.innerText.toLowerCase();
            if (!ketemu && (
                teksCard.includes(ucapan) ||
                (ucapan.includes('satu') && teksCard.includes('lantai 1')) ||
                (ucapan.includes('dua') && teksCard.includes('lantai 2')) ||
                (ucapan.includes('tiga') && teksCard.includes('lantai 3')) ||
                (ucapan.includes('empat') && teksCard.includes('lantai 4')) ||
                (ucapan.includes('lima') && teksCard.includes('lantai 5'))
            )) {
                ketemu = true;
                card.click();
            }
        });

        if (!ketemu) bicara('Tujuan ' + ucapan + ' tidak ditemukan di layar ini.');
    };

    recog.onend = () => {
        btnMic.classList.remove('listening');
        btnMic.textContent = '🎙️ Perintah Suara';
    };
} else if (btnMic) {
    btnMic.style.display = 'none';
}

// Inisialisasi awal saat web dibuka
tampilkanLantai(false);
window.addEventListener('load', () => setTimeout(() => bicara(state.teksBacaanSaatIni), 400));
document.body.addEventListener('touchstart', () => {
    if (!suara.speaking && state.mode === 'lantai') bicara(state.teksBacaanSaatIni);
}, { once: true });