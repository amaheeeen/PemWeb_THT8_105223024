# PemWeb_THT8_105223024

Solusi Tugas Akhir Modul 8 — Implementasi Form Validation menggunakan Vanilla JavaScript. Proyek ini menampilkan validasi form sederhana dengan pencegahan reload, penanganan error state, dan indikator success state tanpa backend.

## Fitur
- Mencegah reload halaman saat submit (event.preventDefault()).
- Error state: validasi field (nama, email, pesan) dengan pesan dan styling untuk input yang tidak valid.
- Success state: indikator sukses ketika semua input valid, tanpa me-reload halaman.
- Murni menggunakan HTML, CSS, dan Vanilla JavaScript (tidak ada dependensi).

## Cara pakai (singkat)
1. Clone atau download repo ini.
2. Buka `index.html` di browser (klik dua kali) atau jalankan server lokal (opsional).
3. Isi form lalu tekan tombol Submit. Perhatikan pesan error di bawah input jika ada, atau pesan sukses jika valid.

## Struktur file
- index.html        — halaman utama dan form
- style.css         — styling tampilan, termasuk state error/success
- script.js         — logika validasi dan pencegahan reload
- TAKE HOME TASK MODUL 8.pdf — soal tugas
- README.md         — file ini

## Contoh penggunaan singkat
- Kosongkan field nama lalu Submit → akan tampil pesan error dan fokus pada input yang bermasalah.
- Masukkan email tidak valid (mis. "user@") → tampil error pada field email.
- Isi semua field dengan benar → tampil indikator sukses tanpa reload halaman.

## Kontribusi
Perbaikan dan saran diterima. Silakan buka issue atau kirim pull request.

## Lisensi
MIT — lihat file LICENSE jika ingin menambahkan detail lisensi.

## Penulis
- GitHub: @amaheeeen
