CARA PAKAI
1. Taruh folder ini di htdocs (XAMPP) atau www (Laragon), buka http://localhost/denah-taktil/
2. Edit data.php: isi nama ruangan per lantai ($lantai) dan langkah rutenya ($rute).
3. QR untuk tiap titik di denah mengarah ke:
      http://ALAMAT-WEBMU/denah-taktil/index.php?dari=kiosk
   (satu QR di kiosk cukup. Nilai dari= harus sama dengan kunci di $titikAwal)
4. Buat gambar QR-nya di generator QR mana saja (misal qr-code-generator atau qrcode-monkey).
5. Agar bisa dibuka dari HP, web harus online (hosting) atau HP dan laptop satu WiFi
   (pakai IP laptop, bukan localhost). Untuk suara bahasa Indonesia, pastikan HP
   punya "Text-to-speech" Indonesia aktif.
