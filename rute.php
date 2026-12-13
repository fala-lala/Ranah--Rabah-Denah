<?php
require 'data.php';

$dari   = $_GET['dari'] ?? 'lobi-1';
$lantai = $_GET['lantai'] ?? '';
$ke     = $_GET['ke'] ?? '';
$mode   = $_GET['mode'] ?? '';

$ada = false;
$judul_tujuan = '';
$sub_judul = '';
$langkah = [];

if ($mode === 'evakuasi') {
    $ada = true;
    $judul_tujuan = $rute_evakuasi['nama'];
    $sub_judul = 'Mode Darurat';
    $langkah = $rute_evakuasi['langkah'];
} elseif (isset($gedung[$lantai]['ruangan'][$ke])) {
    $ada = true;
    $judul_tujuan = $gedung[$lantai]['ruangan'][$ke]['nama'];
    $sub_judul = $gedung[$lantai]['nama_lantai'];
    $langkah = $gedung[$lantai]['ruangan'][$ke]['langkah'];
}
?>
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>RANAH — <?= $ada ? htmlspecialchars($judul_tujuan) : 'Rute' ?></title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

<?php if (!$ada): ?>
    <main>
        <h1>Rute tidak ditemukan</h1>
        <a class="btn btn-primary" href="index.php?dari=<?= urlencode($dari) ?>">Kembali ke Menu</a>
    </main>
<?php else: ?>
    <main id="panduan"
          data-langkah="<?= htmlspecialchars(json_encode($langkah, JSON_UNESCAPED_UNICODE), ENT_QUOTES) ?>"
          data-tujuan="<?= htmlspecialchars($judul_tujuan, ENT_QUOTES) ?>">

        <header class="sonar-header">
            <div>
                <div class="lokasi-tag"><?= htmlspecialchars($sub_judul) ?></div>
                <h1 style="font-size:1.55rem; margin-top:0.2rem;"><?= htmlspecialchars($judul_tujuan) ?></h1>
            </div>
            <div class="visualizer" id="visualizer" aria-hidden="true">
                <div class="bar"></div><div class="bar"></div><div class="bar"></div><div class="bar"></div>
            </div>
        </header>

        <section class="step-card <?= $mode === 'evakuasi' ? 'evakuasi' : '' ?>" aria-live="polite">
            <div class="step-meta">
                <span class="step-badge" id="hitung">LANGKAH 1 / <?= count($langkah) ?></span>
                <span id="status-suara" style="font-size:0.85rem; color:var(--amber);">Siap</span>
            </div>
            <p class="step-text" id="teks-langkah"><?= htmlspecialchars($langkah[0]) ?></p>
            <p class="swipe-hint">👈 Usap kiri untuk lanjut • Usap kanan untuk mundur 👉</p>
        </section>

        <div class="btn-grid">
            <button type="button" class="btn" id="btn-sebelum">⬅ Mundur</button>
            <button type="button" class="btn btn-primary" id="btn-lanjut">Lanjut ➡</button>
        </div>

        <div>
            <p style="font-size:0.85rem; color:var(--muted); margin-bottom:0.4rem;">KECEPATAN SUARA</p>
            <div class="speed-bar">
                <button type="button" class="speed-btn" data-laju="0.75">Pelan</button>
                <button type="button" class="speed-btn aktif" data-laju="0.95">Normal</button>
                <button type="button" class="speed-btn" data-laju="1.2">Cepat</button>
            </div>
        </div>

        <a class="btn" href="index.php?dari=<?= urlencode($dari) ?>">🏠 Ganti Tujuan / Lantai</a>
    </main>

    <!-- STICKY BOTTOM THUMB DOCK -->
    <div class="bottom-dock">
        <div class="dock-inner">
            <button type="button" class="btn btn-primary" id="btn-ulang">🔁 Ulangi</button>
            <button type="button" class="btn btn-mic" id="btn-mic">🎙️ Perintah Suara</button>
        </div>
    </div>
<?php endif; ?>

<script src="script.js"></script>
</body>
</html>