const suara = window.speechSynthesis;
let laju = parseFloat(localStorage.getItem('ranah_laju')) || 0.95;

const visualizer = document.getElementById('visualizer');
const statusSuara = document.getElementById('status-suara');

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

// ---------- Halaman Menu (Lantai / Ruangan) ----------
const btnIntro = document.getElementById('btn-intro');
if (btnIntro) {
    const teksIntro = btnIntro.dataset.bicara;
    btnIntro.addEventListener('click', () => bicara(teksIntro));
    window.addEventListener('load', () => setTimeout(() => bicara(teksIntro), 400));
    document.body.addEventListener('touchstart', () => {
        if (!suara.speaking) bicara(teksIntro);
    }, { once: true });
}

// ---------- Halaman Rute ----------
const panduan = document.getElementById('panduan');
let btnSebelum, btnLanjut, btnUlang;

if (panduan) {
    const langkah = JSON.parse(panduan.dataset.langkah);
    const tujuan = panduan.dataset.tujuan;
    const total = langkah.length;
    let i = 0;

    const elTeks = document.getElementById('teks-langkah');
    const elHitung = document.getElementById('hitung');
    btnSebelum = document.getElementById('btn-sebelum');
    btnLanjut = document.getElementById('btn-lanjut');
    btnUlang = document.getElementById('btn-ulang');

    function kalimatLangkah() {
        let k = 'Langkah ' + (i + 1) + ' dari ' + total + '. ' + langkah[i];
        if (i === total - 1) k += ' Anda sudah sampai di ' + tujuan + '.';
        return k;
    }

    function tampil(bacaSuara) {
        elTeks.textContent = langkah[i];
        elHitung.textContent = 'LANGKAH ' + (i + 1) + ' / ' + total;
        btnSebelum.disabled = (i === 0);
        btnLanjut.textContent = (i === total - 1) ? '✅ Selesai' : 'Lanjut ➡';
        if (navigator.vibrate) navigator.vibrate(60);
        if (bacaSuara) bicara(kalimatLangkah());
    }

    btnUlang.addEventListener('click', () => bicara(kalimatLangkah()));
    btnSebelum.addEventListener('click', () => { if (i > 0) { i--; tampil(true); } });
    btnLanjut.addEventListener('click', () => {
        if (i < total - 1) { i++; tampil(true); }
        else {
            if (navigator.vibrate) navigator.vibrate([100, 50, 100]);
            bicara('Panduan selesai. Anda sudah sampai di ' + tujuan + '.');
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
            bicara('Kecepatan diubah.');
        });
    });

    // Swipe gesture di layar HP
    let startX = 0;
    document.addEventListener('touchstart', e => { startX = e.changedTouches[0].screenX; }, { passive: true });
    document.addEventListener('touchend', e => {
        const diff = startX - e.changedTouches[0].screenX;
        if (diff > 65) btnLanjut.click();
        else if (diff < -65 && !btnSebelum.disabled) btnSebelum.click();
    }, { passive: true });

    if ('wakeLock' in navigator) navigator.wakeLock.request('screen').catch(() => {});

    tampil(false);
    window.addEventListener('load', () => setTimeout(() => bicara(kalimatLangkah()), 400));
    document.body.addEventListener('touchstart', () => {
        if (!suara.speaking && i === 0) bicara(kalimatLangkah());
    }, { once: true });
}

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

        // Navigasi suara di halaman panduan
        if (panduan) {
            if (ucapan.includes('lanjut') || ucapan.includes('berikut')) btnLanjut.click();
            else if (ucapan.includes('mundur') || ucapan.includes('sebelum') || ucapan.includes('kembali')) btnSebelum.click();
            else if (ucapan.includes('ulang')) btnUlang.click();
            else bicara('Perintah tidak dikenali. Ucapkan lanjut, mundur, atau ulangi.');
            return;
        }

        // Navigasi suara di halaman menu (cari link yang cocok dengan ucapan)
        const links = document.querySelectorAll('.card-link, .btn-danger');
        let ketemu = false;
        links.forEach(link => {
            const teksLink = link.innerText.toLowerCase();
            if (!ketemu && (
                teksLink.includes(ucapan) ||
                (ucapan.includes('satu') && teksLink.includes('lantai 1')) ||
                (ucapan.includes('dua') && teksLink.includes('lantai 2')) ||
                (ucapan.includes('tiga') && teksLink.includes('lantai 3')) ||
                (ucapan.includes('empat') && teksLink.includes('lantai 4')) ||
                (ucapan.includes('lima') && teksLink.includes('lantai 5')) ||
                (ucapan.includes('darurat') && teksLink.includes('evakuasi'))
            )) {
                ketemu = true;
                bicara('Membuka ' + link.querySelector('.card-title')?.innerText || 'tujuan', () => {
                    window.location.href = link.href;
                });
            }
        });

        if (!ketemu) bicara('Tujuan ' + ucapan + ' tidak ditemukan di layar ini.');
    };

    recog.onend = () => {
        btnMic.classList.remove('listening');
        btnMic.textContent = '🎙️ Perintah Suara';
    };
} else if (btnMic) {
    btnMic.style.display = 'none'; // Sembunyikan jika browser tidak mendukung mic
}