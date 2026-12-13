<?php
require 'data.php';

$dari = $_GET['dari'] ?? 'lobi-1';
if (!isset($titik_awal[$dari])) $dari = 'lobi-1';

$lantai_aktif = $_GET['lantai'] ?? null;
if ($lantai_aktif && !isset($gedung[$lantai_aktif])) $lantai_aktif = null;

if (!$lantai_aktif) {
    $kalimatIntro = 'Selamat datang di Ranah. Anda berada di ' . $titik_awal[$dari] . '. Pilih Lantai 1 sampai Lantai 5, atau tekan tombol Perintah Suara di kanan bawah untuk menyebutkan tujuan Anda.';
} else {
    $infoLantai = $gedung[$lantai_aktif];
    $daftarNama = array_column($infoLantai['ruangan'], 'nama');
    $kalimatIntro = $infoLantai['nama_lantai'] . '. Ruangan yang tersedia: ' . implode(', ', $daftarNama) . '.';
}
?>
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>RANAH — Spatial Audio Guide</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

<main>
    <header class="sonar-header">
        <div class="brand-wrap">
            <div class="radar-ring" aria-hidden="true"></div>
            <div>
                <div class="brand-name">RANAH</div>
                <div style="font-size:0.8rem; color:var(--muted);">Raba Denah Digital</div>
            </div>
        </div>
        <span class="braille-pill" aria-hidden="true">⠗⠁⠝⠁⠓</span>
    </header>

    <section class="audio-stage" aria-live="polite">
        <div class="lokasi-tag">📍 <?= htmlspecialchars($titik_awal[$dari]) ?></div>
        <div class="visualizer" id="visualizer" aria-hidden="true">
            <div class="bar"></div><div class="bar"></div><div class="bar"></div>
            <div class="bar"></div><div class="bar"></div><div class="bar"></div><div class="bar"></div>
        </div>
        <p id="status-suara" style="font-size:0.95rem; color:var(--muted); text-align:center;">
            Ketuk layar atau gunakan tombol suara di bawah
        </p>
    </section>

    <?php if (!$lantai_aktif): ?>
        <section>
            <h1 style="margin-bottom:0.85rem;">Pilih Lantai</h1>
            <ul class="daftar">
                <?php foreach ($gedung as $no => $data_l): ?>
                    <li>
                        <a class="card-link" href="index.php?dari=<?= urlencode($dari) ?>&amp;lantai=<?= urlencode($no) ?>">
                            <div>
                                <span class="card-title"><?= htmlspecialchars($data_l['nama_lantai']) ?></span>
                                <span class="card-desc"><?= htmlspecialchars($data_l['keterangan']) ?></span>
                            </div>
                            <span class="card-num" aria-hidden="true">0<?= htmlspecialchars($no) ?></span>
                        </a>
                    </li>
                <?php endforeach; ?>
            </ul>
        </section>

        <a class="btn btn-danger" href="rute.php?dari=<?= urlencode($dari) ?>&amp;mode=evakuasi">
            🚨 Jalur Evakuasi Darurat
        </a>

    <?php else: ?>
        <?php $infoLantai = $gedung[$lantai_aktif]; ?>
        <section>
            <p class="lokasi-tag" style="margin-bottom:0.3rem;"><?= htmlspecialchars($infoLantai['nama_lantai']) ?></p>
            <h1 style="margin-bottom:0.85rem;">Pilih Ruangan</h1>
            <ul class="daftar">
                <?php foreach ($infoLantai['ruangan'] as $kode => $detail): ?>
                    <li>
                        <a class="card-link" href="rute.php?dari=<?= urlencode($dari) ?>&amp;lantai=<?= urlencode($lantai_aktif) ?>&amp;ke=<?= urlencode($kode) ?>">
                            <div>
                                <span class="card-title"><?= htmlspecialchars($detail['nama']) ?></span>
                                <span class="card-desc"><?= count($detail['langkah']) ?> langkah panduan</span>
                            </div>
                            <span class="card-num" aria-hidden="true">➔</span>
                        </a>
                    </li>
                <?php endforeach; ?>
            </ul>
        </section>

        <a class="btn" href="index.php?dari=<?= urlencode($dari) ?>">⬅ Kembali ke Daftar Lantai</a>
    <?php endif; ?>
</main>

<!-- STICKY BOTTOM THUMB DOCK -->
<div class="bottom-dock">
    <div class="dock-inner">
        <button type="button" class="btn btn-primary" id="btn-intro" data-bicara="<?= htmlspecialchars($kalimatIntro, ENT_QUOTES) ?>">
            🔊 Ulangi
        </button>
        <button type="button" class="btn btn-mic" id="btn-mic">
            🎙️ Perintah Suara
        </button>
    </div>
</div>

<script src="script.js"></script>
</body>
</html>