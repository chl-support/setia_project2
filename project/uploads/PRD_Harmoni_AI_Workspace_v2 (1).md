# PRD — Harmoni AI Workspace (v2)

> Aplikasi web internal berbasis AI untuk tim Cipta Harmoni Lestari (pengembang perumahan).
> **Revisi v2:** fokus digeser ke kebutuhan **Divisi Arsitek & Project Development**. Dokumen ini dipakai untuk membuat **DESIGN** lebih dulu, sebelum ngoding.

---

## 0. Ringkasan perubahan dari v1

| # | Perubahan | Alasan |
|---|-----------|--------|
| 1 | Menu **"Analisa Kompetitor"** diganti menjadi **"Analisa Lokasi"** | Analisa kompetitor bukan aktivitas berdiri sendiri bagi tim arsitek — ia salah satu lapis dari analisa tapak. Dijadikan sub-modul (M6) dengan radius yang jelas (8 km). |
| 2 | Ditambah objek data baru: **Proyek / Tapak** | Sepuluh modul yang diminta semuanya berangkat dari satu titik lokasi yang sama. Tanpa objek induk, user harus mengetik ulang alamat 10 kali. |
| 3 | Menu **Analisa Lokasi** berisi 10 modul + 1 halaman rangkuman kelayakan | Sesuai daftar kebutuhan; halaman rangkuman ditambahkan supaya hasil 10 modul bisa dibaca manajemen dalam 1 layar. |
| 4 | Persona pengguna diperluas | v1 berorientasi Marketing/Sales; v2 menambahkan Arsitek dan Project Development sebagai pengguna utama. |
| 5 | Catatan teknis ditambah **peta & geospasial** | Radius 5/8/10 km tidak bisa dikerjakan tanpa peta dan perhitungan jarak. |
| 6 | Ditambah **Bab 9: Sumber data & tingkat keyakinan** | Banyak data (RDTR, harga pasar, take-up rate kompetitor) tidak tersedia otomatis di Indonesia. Aturan mainnya harus eksplisit sejak tahap design agar UI menyediakan tempatnya. |

Jumlah item sidebar tetap **5** — tidak bertambah.

---

## 1. Ringkasan (1 paragraf)

Satu aplikasi web tempat tim pengembang perumahan bisa: ngobrol dengan asisten AI, tanya-jawab atas dokumen internal (Excel/PDF/Word), bikin materi visual pemasaran (carousel gambar dari prompt), dan — inti dari revisi ini — **menganalisa kelayakan sebuah tapak secara menyeluruh**, mulai dari aksesibilitas dan konektivitas, konteks pengembangan sekitar, regulasi dan perijinan, kompetitor, kelengkapan fasilitas kawasan, sampai rekomendasi tipe rumah, harga, fasilitas klaster, dan faktor pendorong pembelian. Semua jalan di browser, tayang lewat Vercel. Tanpa install apa pun.

---

## 2. Pengguna & tujuan

| Pengguna | Butuh apa |
|----------|-----------|
| **Arsitek** | Memahami batasan tapak (regulasi, GSB/KDB/KLB, akses, orientasi, konteks sekitar) sebelum mulai desain skematik dan siteplan |
| **Project Development / Feasibility** | Menilai kelayakan lahan: potensi pasar, kompetitor, product mix, harga, dan risiko perijinan sebelum akuisisi lahan |
| **Manajemen** | Ringkasan keputusan: lanjut / tahan / tolak sebuah lokasi, beserta alasannya |
| **Marketing & Sales properti** | Bikin materi promosi cepat; tahu kekuatan/kelemahan kompetitor dan alasan konsumen membeli |
| **Staf umum** | Nanya "di dokumen mana ya info X" tanpa buka satu-satu |

**Tujuan produk:** memangkas waktu studi kelayakan lokasi dari mingguan menjadi harian, dan menyatukan temuan yang selama ini tercecer di banyak file Excel/PDF ke dalam satu laporan tapak yang bisa dibagikan.

---

## 3. Prinsip desain (buat Claude Design)

- **Gaya:** bersih, profesional, modern — nuansa proptech / real-estate.
- **Layout:** sidebar kiri tetap (navigasi) bisa di-minimize, konten utama di kanan. Topbar tipis berisi judul menu + **nama proyek/tapak aktif** + avatar user.
- **Warna:** netral (putih/abu) + 1 warna aksen properti (hijau zaitun atau emas). Dukung mode terang & gelap.
- **Bahasa UI:** Bahasa Indonesia.
- **Responsif:** rapi di laptop & HP (sidebar jadi menu hamburger di HP). Modul peta di HP tampil sebagai peta penuh dengan panel geser dari bawah (*bottom sheet*).
- **Nuansa:** ramah tapi kredibel; tombol jelas; banyak ruang kosong; kartu (card) untuk mengelompokkan.
- **Baru — peta sebagai warga kelas satu:** di menu Analisa Lokasi, peta bukan hiasan. Pola standarnya adalah **peta di kiri (60%) + panel hasil di kanan (40%)**, keduanya saling menyorot (klik baris di tabel → titiknya berkedip di peta).
- **Baru — setiap angka punya asal-usul:** tiap output analisa menampilkan badge sumber (`Input manual` / `Dokumen` / `Peta` / `AI`) dan tingkat keyakinan (`Tinggi` / `Sedang` / `Perlu verifikasi`). Tidak boleh ada angka yang muncul tanpa keterangan asal.

---

## 4. Struktur navigasi — DIKUNCI (jangan ditambah/dikurangi)

Sidebar berisi 5 item:

1. **Dashboard** — ringkasan & pintu masuk
2. **Chatbot AI** — asisten percakapan umum
3. **Knowledge** — tanya-jawab atas dokumen yang diupload (RAG)
4. **Studio Gambar** — generate gambar → susun jadi carousel
5. **Analisa Lokasi** — analisa kelayakan tapak, berisi 10 modul + rangkuman

> Empat menu inti (2–5) = fitur yang dibangun. Menu tidak boleh bertambah tanpa update PRD. Sepuluh modul di dalam menu 5 **bukan** item sidebar — mereka tab/langkah di dalam satu halaman proyek.

---

## 5. Detail tiap layar

### 5.1 Dashboard

- Sapaan ("Halo, [nama] 👋") + tanggal.
- 4 kartu menu besar (Chatbot, Knowledge, Studio Gambar, **Analisa Lokasi**) — tiap kartu ada ikon, judul, 1 kalimat penjelas, tombol "Buka".
- **Baru — panel "Proyek Aktif":** daftar 3 tapak terakhir yang dianalisa, masing-masing menampilkan nama, kota, luas lahan, dan progress bar "6 dari 10 modul selesai".
- Panel kecil "Aktivitas terakhir" (mis. dokumen terakhir diupload, gambar terakhir dibuat) — boleh pakai data contoh dulu.

### 5.2 Chatbot AI

*(tidak berubah dari v1)*

- Area chat penuh: gelembung pesan (user kanan, AI kiri).
- Kotak input di bawah + tombol kirim; tombol "Obrolan baru".
- Status "AI sedang mengetik…".
- Daftar riwayat obrolan di panel kiri-dalam (opsional).

### 5.3 Knowledge (RAG)

*(tidak berubah, dengan satu tambahan)*

- **Pustaka Dokumen:** tombol Upload (terima Excel `.xlsx/.csv`, PDF `.pdf`, Word `.docx`), lalu daftar dokumen berbentuk kartu/tabel: nama file, tipe, ukuran, tanggal, tombol hapus, badge status ("Diproses ✓" / "Memproses…").
- **Tanya Dokumen:** kotak tanya + jawaban AI, disertai sumber (dari dokumen mana & kutipannya).
- **Baru:** setiap dokumen bisa **ditautkan ke satu Proyek/Tapak** (dropdown "Kaitkan ke proyek"). Dokumen yang tertaut otomatis jadi bahan analisa di modul Analisa Lokasi — misal PDF sertifikat tanah masuk ke M5, brosur kompetitor masuk ke M6.
- Empty state: ilustrasi + "Belum ada dokumen. Upload dulu untuk mulai bertanya."

### 5.4 Studio Gambar (carousel)

*(tidak berubah dari v1)*

- Kotak prompt ("Deskripsikan gambar yang mau dibuat…") + pilihan jumlah slide (3–6) + pilihan rasio (1:1, 4:5, 16:9).
- Tombol Generate.
- Hasil tampil sebagai carousel: kartu-kartu gambar bisa digeser, tiap gambar ada tombol Unduh & Buat ulang.
- Loading state: kotak-kotak placeholder berkedip saat gambar dibuat.

---

### 5.5 Analisa Lokasi

#### 5.5.0 Struktur halaman

Tiga lapis:

1. **Daftar Proyek** — tabel/grid kartu tapak yang pernah dianalisa. Kolom: nama, kota, luas lahan, tanggal, progress modul, status (`Draft` / `Dianalisa` / `Final`). Tombol besar **"+ Tapak Baru"**.
2. **Form Tapak Baru** — satu form pendek, sumber kebenaran untuk semua modul:
   - Nama proyek, alamat, kota/kabupaten
   - **Titik lokasi** — pilih dengan menjatuhkan pin di peta atau tempel koordinat
   - Luas lahan (m²), bentuk/kontur lahan (opsional), status tanah (SHM / HGB / Girik / Lainnya)
   - Rencana kasar: jumlah unit target, segmen target (subsidi / menengah / menengah-atas / atas)
   - Radius analisa — terisi otomatis dengan default **5 / 8 / 10 km**, tetap bisa diubah user
3. **Halaman Proyek** — peta di kiri, panel modul di kanan. Navigasi 10 modul berbentuk **daftar langkah vertikal** (bukan tab horizontal — 10 tab terlalu sempit), tiap langkah punya ikon status: ⚪ belum · 🔵 sedang diproses · ✅ selesai · ⚠️ perlu verifikasi.

#### 5.5.1 Pola seragam tiap modul

Supaya 10 modul tidak terasa seperti 10 aplikasi berbeda, semuanya memakai kerangka layar yang sama:

| Bagian | Isi |
|--------|-----|
| **Header** | Judul modul + radius yang dipakai + tombol "Analisa Ulang" |
| **Input** | Field yang bisa diisi/dikoreksi manual + tombol upload dokumen pendukung |
| **Peta** | Lingkaran radius + titik-titik hasil, bisa dinyalakan/dimatikan per layer |
| **Hasil** | Tabel/kartu temuan, tiap baris ada badge sumber & keyakinan |
| **Skor** | Nilai 1–5 + 1 kalimat alasan |
| **Catatan** | Kotak teks bebas untuk arsitek menambahkan pengamatan lapangan |
| **Aksi** | Tombol "Tandai Selesai", "Ekspor bagian ini" |

---

#### M1 — Analisa Lokasi terhadap Pengembangan, radius 5 km

**Tujuan:** menjawab "tapak ini ada di mana relatif terhadap arah pertumbuhan kota — sedang naik, stagnan, atau sudah jenuh?"

**Input:** titik & luas tapak; opsional upload peta RTRW/RDTR, citra satelit lama, data harga tanah historis.

**Analisa yang dikerjakan:**
- Deteksi arah pertumbuhan: ke mana pembangunan bergerak dalam 5–10 tahun terakhir
- Inventaris pengembangan besar dalam radius 5 km: perumahan skala kota, kawasan industri, kawasan komersial, proyek infrastruktur (tol, jalan lingkar, stasiun)
- Perubahan guna lahan: sawah/kebun → perumahan; indikasi land banking pengembang besar
- Tren harga tanah per m² di koridor tersebut
- Posisi tapak: di jalur utama, di kantong belakang (*enclave*), atau di ujung koridor

**Output:**
- Peta radius 5 km dengan penanda proyek besar dan panah arah pertumbuhan
- Tabel proyek: nama, pengembang, jenis, luas, status (rencana/konstruksi/beroperasi), jarak dari tapak
- Grafik tren harga tanah (kalau datanya diisi)
- **Skor Potensi Lokasi (1–5)** + kalimat kesimpulan, mis. "Tapak berada di koridor pertumbuhan aktif, 1,2 km dari rencana exit tol"

**Catatan desain:** ini modul pertama dan paling menentukan. Kalau skornya rendah, tampilkan banner lembut di halaman proyek: "Potensi lokasi rendah — pertimbangkan untuk memeriksa M5 (regulasi) dan M6 (kompetitor) sebelum melanjutkan."

---

#### M2 — Aksesibilitas

**Tujuan:** menjawab "gampang tidak orang masuk-keluar dari tapak ini, dan apakah tapak ini layak dibangun dari sisi akses fisik?" Fokusnya **jalan dan pintu masuk**.

**Input:** titik tapak; batas lahan (opsional, digambar di peta); foto kondisi jalan (upload).

**Analisa yang dikerjakan:**
- Jarak & waktu tempuh ke: jalan arteri terdekat, jalan kolektor, gerbang tol, jalan nasional
- Lebar jalan di depan tapak (ROW / *right of way*), kelas jalan, jumlah lajur, kondisi perkerasan
- Titik akses masuk-keluar yang mungkin dibuat; arah lalu lintas; potensi konflik dengan simpang
- Kemacetan pada jam sibuk di ruas akses
- Ketersediaan utilitas di jalur akses: listrik (jarak ke gardu), air (PDAM/artesis), drainase kota, telekomunikasi
- Indikasi apakah proyek akan wajib **Andalalin** (Analisis Dampak Lalu Lintas)

**Output:**
- Tabel jarak–waktu ke titik-titik akses utama
- Peta *isochrone* 15 / 30 / 45 menit berkendara dari tapak
- Daftar catatan risiko akses (mis. "jalan akses hanya 6 m, perlu pelebaran/pembebasan")
- **Skor Aksesibilitas (1–5)**

**Batas dengan M3:** M2 = akses fisik langsung ke tapak (jalan, pintu masuk, utilitas). M3 = keterhubungan tapak dengan simpul-simpul kegiatan regional. Jangan ada duplikasi tabel di antara keduanya.

---

#### M3 — Connectivity

**Tujuan:** menjawab "penghuni yang tinggal di sini akan terhubung ke mana saja, dengan moda apa, dan berapa lama?" Fokusnya **jaringan dan simpul**, bukan jalan depan tapak.

**Input:** titik tapak; profil penghuni target (tempat kerja tipikal: CBD / kawasan industri / lokal).

**Analisa yang dikerjakan:**
- Waktu tempuh ke simpul utama: CBD kota, kawasan industri terdekat, bandara, pelabuhan, kampus besar
- Transportasi publik dalam jangkauan: stasiun KRL/LRT/MRT, terminal bus, halte BRT, trayek angkutan lokal — jarak dan cara mencapainya (jalan kaki / ojek / *feeder*)
- Rencana infrastruktur 5–10 tahun ke depan yang mengubah waktu tempuh: tol baru, stasiun baru, jalan lingkar
- Pola komuter kawasan: mayoritas penghuni sekitar kerja ke mana
- Ketergantungan pada satu jalur (risiko: kalau jalur itu macet/putus, tapak terisolasi)

**Output:**
- Matriks konektivitas multi-moda: baris = tujuan, kolom = moda, isi = waktu & biaya
- Peta simpul transportasi dengan garis penghubung ke tapak
- Daftar rencana infrastruktur + estimasi dampaknya ("stasiun X beroperasi 2028 → waktu ke CBD turun dari 75 ke 45 menit")
- **Skor Konektivitas (1–5)**

---

#### M4 — Surrounding Development

**Tujuan:** memahami **karakter dan kualitas lingkungan langsung** di sekeliling tapak — yang akan terlihat, terdengar, dan tercium dari dalam perumahan nanti.

**Radius default:** 2–3 km (lebih rapat daripada M1; M1 melihat arah kota, M4 melihat tetangga).

**Input:** titik tapak; foto kondisi sekitar; citra satelit.

**Analisa yang dikerjakan:**
- Inventaris bangunan & guna lahan eksisting: perumahan (kelas apa), ruko, pergudangan, pabrik, sawah, lahan kosong
- Karakter kawasan: permukiman / komersial / industri / campuran; kepadatan; profil sosial-ekonomi
- Kualitas lingkungan: potensi banjir, kebisingan (rel/tol/pabrik), bau (TPA/peternakan/IPAL), polusi, SUTET
- Proyek yang sedang dibangun di sekitar dan dampaknya saat konstruksi
- Implikasi ke desain: arah *view* terbaik, orientasi bangunan, kebutuhan buffer/pagar hijau, privasi, garis langit

**Output:**
- Peta konteks berlapis (guna lahan, titik gangguan, arah view)
- Tabel "Faktor Positif / Faktor Negatif" lingkungan sekitar
- **Catatan Implikasi Desain** — bagian khusus untuk arsitek, berisi rekomendasi orientasi siteplan dan mitigasi
- **Skor Kualitas Lingkungan (1–5)**

---

#### M5 — Peraturan Pembangunan & Perijinan Legal

**Tujuan:** menjawab "boleh dibangun apa di sini, seberapa besar, dan izin apa saja yang harus ditempuh?" Ini modul dengan risiko tertinggi — kesalahan di sini membatalkan proyek.

**Input:** titik & luas tapak; status tanah; upload dokumen (sertifikat, PBB, peta bidang, surat keterangan rencana kota, dokumen RDTR).

**Analisa yang dikerjakan:**

*a. Tata ruang & intensitas*
- Peruntukan/zonasi menurut RTRW & RDTR setempat — apakah zona perumahan
- KDB, KLB, KDH, KTB, GSB, GSS, ketinggian maksimum, jarak bebas samping/belakang
- Perhitungan otomatis **building envelope**: luas lantai maksimum, luas dasar maksimum, RTH minimum

*b. Batasan khusus (checklist wajib)*
- Sempadan sungai / saluran irigasi / pantai / rel kereta / SUTET / jalan
- KKOP bandara (batas ketinggian)
- Kawasan cagar budaya, kawasan lindung, rawan bencana
- **LP2B / LSD** (Lahan Pertanian Pangan Berkelanjutan / Lahan Sawah Dilindungi) — hambatan paling sering untuk perumahan di pinggiran kota
- Kawasan resapan air

*c. Legalitas tanah*
- Status & jenis hak, luas menurut sertifikat vs luas ukur, riwayat peralihan
- Indikasi sengketa, tumpang tindih, atau tanah adat/girik yang belum bersertifikat
- Kebutuhan konsolidasi bidang, peningkatan hak, pemecahan sertifikat induk

*d. Alur perijinan*
- KKPR / PKKPR → dokumen lingkungan (SPPL / UKL-UPL / AMDAL) → Andalalin (bila wajib) → pengesahan siteplan → PBG → SLF
- Kewajiban pengembang: proporsi fasos-fasum & PSU, kewajiban serah terima PSU ke pemda, ketentuan hunian berimbang

**Output:**
- **Kartu Building Envelope** — angka besar: luas dasar maks, luas lantai maks, RTH min, ketinggian maks
- **Checklist Perijinan** — tabel: nama izin, instansi penerbit, prasyarat, estimasi durasi, status (belum / proses / terbit), tingkat risiko
- **Daftar Merah** — hambatan yang berpotensi membatalkan proyek, ditampilkan mencolok di paling atas
- **Skor Risiko Legal (1–5, terbalik: 5 = risiko rendah)**

**Catatan desain:** semua angka regulasi **harus** bisa dikoreksi manual dan wajib menampilkan badge `Perlu verifikasi` sampai user mencentang "sudah dicek ke dinas terkait". AI di modul ini bersifat membantu menyusun checklist, bukan menjadi rujukan hukum. Tampilkan disclaimer tetap di kaki halaman.

---

#### M6 — Competing Development, radius 8 km

**Tujuan:** memetakan siapa saja yang berebut pembeli yang sama, dan di mana celahnya. *(Menggantikan menu "Analisa Kompetitor" di v1.)*

**Input:** titik tapak; radius 8 km (bisa diubah); opsional pilih dari daftar pengembang besar; upload brosur/pricelist/data survei kompetitor (Excel/PDF).

**Analisa yang dikerjakan:**
- Daftar proyek pesaing: nama, pengembang, jarak dari tapak, luas kawasan, tahap (rencana / konstruksi / serah terima / *sold out*)
- Produk: tipe rumah yang dijual, ukuran kavling & bangunan, jumlah lantai
- Harga: harga jual per unit, harga per m², skema pembayaran, promo yang berjalan
- Fasilitas yang ditawarkan dan positioning/tagline
- Kinerja: laju penjualan (*take-up rate*), sisa stok, pasokan yang akan masuk pasar dan jadwalnya
- Kekuatan & kelemahan tiap pesaing

**Output:**
- Peta sebaran kompetitor dalam radius 8 km
- **Tabel perbandingan** — harga, lokasi, tipe, luas, segmen, fasilitas
- **Peta posisi (positioning map)** — grafik sebar: harga vs luas bangunan, dan harga vs kelengkapan fasilitas; tapak kita ditampilkan sebagai titik target
- **Kekuatan & Kelemahan** dua kolom (dipertahankan dari v1)
- **Analisa Celah (gap analysis)** — segmen/tipe/harga yang belum digarap siapa pun
- **Peluang buat kita** — rekomendasi ringkas
- Tombol **Ekspor**

---

#### M7 — Surrounding Facility, radius 10 km

**Tujuan:** mengukur kelengkapan fasilitas kawasan — ini yang ditanya calon pembeli lebih dulu daripada spesifikasi rumah.

**Input:** titik tapak; radius 10 km; kategori fasilitas yang ingin ditampilkan.

**Analisa yang dikerjakan:** inventaris dan pengukuran jarak untuk kategori:

| Kategori | Yang didata |
|----------|-------------|
| Pendidikan | PAUD/TK, SD, SMP, SMA/SMK, perguruan tinggi — negeri & swasta |
| Kesehatan | RS umum, RS ibu & anak, klinik, puskesmas, apotek |
| Perbelanjaan | Mall, pasar tradisional, supermarket, minimarket, ruko/pusat niaga |
| Kuliner & hiburan | Pusat kuliner, kafe, bioskop, ruang publik |
| Peribadatan | Masjid, gereja, vihara, pura |
| Rekreasi & olahraga | Taman kota, lapangan, kolam renang, gelanggang |
| Pemerintahan & layanan | Kantor kecamatan/kelurahan, polsek, damkar, kantor pos, bank/ATM, SPBU |
| Transportasi | Stasiun, terminal, halte *(tautkan ke M3, jangan hitung ulang)* |

Untuk tiap fasilitas: nama, kategori, jarak (km), estimasi waktu tempuh.

**Output:**
- Peta POI berlapis — layer bisa dinyalakan per kategori
- Tabel per kategori dengan 3 fasilitas terdekat
- **Skor Kelengkapan Fasilitas (1–5) per kategori** + skor gabungan
- **Daftar Kekurangan Fasilitas** — kategori yang lemah/tidak ada di sekitar. Daftar ini adalah **input langsung ke M9**: apa yang tidak tersedia di luar, mungkin harus disediakan di dalam klaster.

---

#### M8 — Tipe Rumah yang Diminati & Harga Sesuai Market

**Tujuan:** menentukan **product mix** — tipe apa, berapa banyak, dijual berapa.

**Input:** hasil M6 (harga & tipe kompetitor), M1 (harga tanah), M7 (kelengkapan fasilitas); ditambah data internal: harga perolehan lahan, estimasi biaya konstruksi per m², target margin; opsional upload data penjualan historis perusahaan atau hasil survei.

**Analisa yang dikerjakan:**
- **Sisi permintaan:** tipe yang paling laku di radius kompetisi (mis. tipe 36/72, 45/90, 60/105, hook, 2 lantai), jumlah kamar, kebutuhan carport, ukuran kavling favorit
- **Profil pembeli:** rentang pendapatan rumah tangga di kawasan, jenis pekerjaan dominan, ukuran keluarga
- **Keterjangkauan:** simulasi KPR — cicilan bulanan pada berbagai tenor & bunga, dibandingkan aturan umum cicilan ≤ 30% pendapatan; kelayakan skema subsidi bila menyasar MBR
- **Harga:** harga per m² pasar sekitar, rentang harga kompetitor per tipe, posisi harga yang disarankan (di bawah / setara / premium terhadap pasar) beserta alasannya
- **Uji kelayakan kasar:** harga lahan + biaya bangun + biaya perijinan & PSU + margin → harga jual minimum; dibandingkan dengan harga pasar. Kalau harga minimum > harga pasar, tandai merah.

**Output:**
- **Rekomendasi Product Mix** — tabel: tipe, luas tanah/bangunan, jumlah unit usulan, % dari total, harga jual usulan, harga per m²
- **Grafik posisi harga** — harga usulan kita di antara sebaran kompetitor
- **Simulasi KPR** — kalkulator kecil yang bisa diutak-atik user (DP %, tenor, bunga → cicilan)
- **Analisa sensitivitas** — apa yang terjadi pada margin bila harga jual turun 5% / biaya naik 10%
- **Skor Kesesuaian Pasar (1–5)**

**Catatan desain:** ini satu-satunya modul yang butuh **kalkulator interaktif**, bukan sekadar tampilan hasil. Semua asumsi (bunga, tenor, biaya per m², margin) harus terlihat dan bisa diubah di panel "Asumsi" yang selalu tampak di samping.

---

#### M9 — Fasilitas yang Perlu Dihadirkan di Dalam Klaster

**Tujuan:** menentukan daftar fasilitas internal yang harus dibangun — yang wajib menurut aturan, dan yang perlu supaya bisa bersaing.

**Input:** hasil M5 (kewajiban fasos-fasum & RTH), M6 (fasilitas yang ditawarkan kompetitor), M7 (kekurangan fasilitas kawasan), M8 (segmen & harga); ditambah luas lahan dan jumlah unit.

**Analisa yang dikerjakan:**

*a. Wajib regulatif* — dihitung otomatis dari luas lahan & jumlah unit:
- Proporsi fasos-fasum dan RTH sesuai ketentuan daerah
- Jalan lingkungan & ROW minimum, tempat parkir
- Drainase, pengolahan air limbah, TPS/pengelolaan sampah
- Jaringan listrik, air bersih, penerangan jalan umum
- Sarana peribadatan, sarana pendidikan/kesehatan bila jumlah unit melewati ambang tertentu

*b. Kompetitif* — disusun dari selisih M6 & M7:
- Yang dipunyai semua kompetitor → **wajib punya** (kalau tidak, kita tertinggal)
- Yang tidak dipunyai kompetitor **dan** tidak tersedia di kawasan (M7) → **peluang pembeda**
- Yang sudah melimpah di kawasan → **tidak perlu dibangun**, cukup dipromosikan sebagai kedekatan

Daftar kandidat: one gate system & pos jaga 24 jam, CCTV, clubhouse, kolam renang, jogging/walking track, taman tematik & playground, lapangan olahraga, musholla/masjid, ruang serbaguna, *commercial strip*/ruko, co-working, area komunal, jalur sepeda, danau/embung retensi.

*c. Uji kelayakan* — tiap fasilitas dinilai: estimasi luas yang dibutuhkan (m²), estimasi biaya kasar, biaya pemeliharaan tahunan (dan siapa yang menanggung — IPL), dan perkiraan dampak ke harga jual.

**Output:**
- **Matriks Prioritas Fasilitas** — empat kuadran: dampak jual tinggi/rendah × biaya tinggi/rendah
- **Tabel Rekomendasi** — kolom: fasilitas, kategori (Wajib regulatif / Wajib kompetitif / Pembeda / Opsional), luas, estimasi biaya, alasan (merujuk ke modul asalnya)
- **Ringkasan Alokasi Lahan** — pembagian kasar: kavling efektif vs jalan vs RTH vs fasilitas, dalam m² dan %
- Catatan untuk arsitek: implikasi ke siteplan (letak clubhouse, gerbang, RTH terpusat vs tersebar)

---

#### M10 — Faktor-faktor yang Membuat Konsumen Mau / Harus Membeli

**Tujuan:** merumuskan **alasan membeli** — bahan untuk keputusan produk sekaligus untuk pesan pemasaran.

**Input:** seluruh hasil M1–M9; opsional upload hasil survei/wawancara calon pembeli, data alasan pembelian dari proyek perusahaan sebelumnya, review online kompetitor.

**Analisa yang dikerjakan:**

Pemisahan dua jenis pendorong:
- **"Mau membeli" (daya tarik)** — keinginan: fasilitas, desain, prestise, lingkungan, potensi investasi/kenaikan nilai
- **"Harus membeli" (kebutuhan mendesak)** — pendorong keras: dekat tempat kerja, butuh rumah sendiri (keluarga baru, kontrak habis), anak masuk sekolah, harga akan naik, unit tinggal sedikit, skema DP ringan yang sedang berlaku

Faktor yang dinilai dan diperingkat:

| Kelompok | Faktor |
|----------|--------|
| Ekonomi | Harga, DP, cicilan, skema KPR/subsidi, promo, potensi kenaikan nilai |
| Lokasi | Waktu tempuh ke kerja, kedekatan sekolah & RS, akses tol/transportasi |
| Keamanan & kenyamanan | One gate, CCTV, bebas banjir, ketenangan lingkungan |
| Legal & kepercayaan | Kejelasan sertifikat, reputasi & rekam jejak pengembang, ketepatan serah terima |
| Produk | Tipe & luas, kualitas bangunan, desain, kemungkinan renovasi/perluasan |
| Sosial | Profil tetangga, komunitas, gengsi kawasan |

Metode: pembobotan tiap faktor berdasarkan segmen target (bobot berbeda untuk subsidi vs menengah-atas), lalu penilaian seberapa kuat tapak kita pada tiap faktor.

**Output:**
- **Peringkat Faktor Keputusan** — grafik batang: bobot faktor × kekuatan kita
- **Persona Pembeli** — 2–3 kartu persona: profil, pekerjaan, pendapatan, pemicu membeli, keberatan utama
- **Daftar Alasan Membeli** — kalimat-kalimat siap pakai untuk tim sales, diurutkan dari yang paling kuat
- **Daftar Keberatan & Jawabannya** — keberatan yang mungkin muncul (mis. "jauh dari stasiun") beserta bantahan berbasis data dari modul lain
- **Rekomendasi Pesan Pemasaran** — 3–5 pesan kunci; ada tombol **"Kirim ke Studio Gambar"** untuk langsung membuat materi visualnya

---

#### 5.5.11 Ringkasan Kelayakan Tapak *(halaman ke-11, bukan modul input)*

Halaman rangkuman yang menarik hasil dari 10 modul — dibuat untuk manajemen.

- **Kartu Skor Gabungan** — nilai akhir 1–5, dihitung dari skor tiap modul dengan bobot yang bisa diatur di pengaturan
- **Radar chart** delapan sumbu: potensi lokasi, aksesibilitas, konektivitas, kualitas lingkungan, keamanan legal, posisi kompetitif, kelengkapan fasilitas, kesesuaian pasar
- **Rekomendasi** — satu dari tiga: `Lanjutkan` / `Lanjutkan dengan catatan` / `Tinjau ulang`, disertai 3–5 alasan utama
- **Daftar Risiko Utama** — diambil dari Daftar Merah M5 dan temuan bertanda ⚠️ di modul lain
- **Langkah Berikutnya** — checklist tindak lanjut (verifikasi ke dinas, survei lapangan, uji tanah, dsb.)
- **Tombol Ekspor Laporan** — PDF berisi seluruh 10 modul, lengkap dengan peta dan tabel

---

## 6. Komponen & pola umum

*(dipertahankan dari v1, dengan tambahan)*

- Sidebar dengan ikon + label, item aktif ter-highlight.
- Kartu (card) sudut membulat, bayangan halus.
- Tombol utama warna aksen; sekunder outline.
- Toast untuk notifikasi ("Dokumen berhasil diupload").
- Loading & empty state di tiap menu (jangan biarkan layar kosong tanpa penjelasan).
- Toleran error: kalau AI/API gagal, tampilkan pesan ramah + tombol "Coba lagi".

**Komponen baru untuk Analisa Lokasi:**

- **Peta radius** — peta dengan lingkaran 5/8/10 km, penanda berwarna per kategori, popup detail saat penanda diklik, legenda layer yang bisa dinyala-matikan.
- **Kartu Skor** — angka besar 1–5, cincin progres berwarna (merah–kuning–hijau), 1 kalimat alasan di bawahnya.
- **Badge Sumber & Keyakinan** — pil kecil di ujung setiap baris data: `Peta` `Dokumen` `AI` `Manual` × `Tinggi` `Sedang` `Perlu verifikasi`.
- **Panel Asumsi** — panel geser berisi semua angka asumsi yang dipakai perhitungan (khususnya M8 & M9), bisa diubah dan langsung memperbarui hasil.
- **Daftar langkah vertikal** — navigasi 10 modul dengan ikon status, menunjukkan modul mana yang terkunci karena prasyaratnya belum selesai.
- **Banner Prasyarat** — bila user membuka M9 sementara M6/M7 belum diisi: "Modul ini akan lebih akurat setelah M6 dan M7 selesai. Lanjut tetap?" (jangan mengunci keras — biarkan user memilih).
- **Kotak Catatan Lapangan** — di tiap modul, teks bebas yang ikut terbawa saat ekspor.

---

## 7. Di luar cakupan (Non-goals) — untuk sesi ini

- Tidak ada login/multi-user rumit (anggap 1 user internal dulu).
- Tidak ada pembayaran.
- Tidak menyimpan file di dalam database (file → Blob, database hanya alamat/metadata).
- Belum perlu integrasi email/WhatsApp.
- **Baru:** tidak ada integrasi langsung ke sistem pemerintah (GISTARU/RDTR interaktif, ATR/BPN, OSS). Data regulasi diisi manual atau dari dokumen yang diupload.
- **Baru:** tidak ada modul keuangan penuh (cashflow proyek, IRR, NPV). M8 hanya sampai uji kelayakan harga kasar.
- **Baru:** tidak ada penggambaran siteplan otomatis. Modul ini menghasilkan *masukan* untuk siteplan, bukan gambarnya.
- **Baru:** tidak ada versi/riwayat perubahan analisa (*audit trail*) di tahap ini.

---

## 8. Catatan teknis (untuk tahap ngoding, bukan untuk design)

*(dipertahankan dari v1, dengan tambahan)*

- **Hosting & deploy:** Vercel (Next.js), auto-deploy dari GitHub `kelompok88`.
- **Database:** Neon Postgres via `DATABASE_URL`. **Tambahan:** aktifkan ekstensi PostGIS untuk menyimpan titik tapak dan menghitung jarak/radius di sisi database.
- **File:** Vercel Blob via `BLOB_READ_WRITE_TOKEN`.
- **AI:** OpenAI via `OPENAI_API_KEY` — chat/analisa (`gpt-4o`), embeddings RAG (`text-embedding-3-small`), gambar (`gpt-image-1`).
- **Baru — Peta:** butuh penyedia peta & data tempat. Kandidat: Google Maps Platform (Maps JavaScript API, Places API untuk POI di M7, Distance Matrix / Routes API untuk waktu tempuh di M2 & M3) atau Mapbox + OpenStreetMap sebagai alternatif yang lebih murah. Keputusan diambil sebelum ngoding; API key disimpan sebagai environment variable.
- **Baru — Skema data inti:**
  - `projects` (tapak) — id, nama, alamat, koordinat, luas, status tanah, segmen target, radius M1/M6/M7
  - `modules` — id, project_id, kode modul (M1–M10), status, skor, catatan, waktu analisa
  - `findings` — id, module_id, kategori, nama, koordinat, jarak, atribut (JSON), sumber, tingkat keyakinan
  - `assumptions` — id, project_id, kunci, nilai (untuk panel asumsi M8/M9)
  - `documents` — id, project_id (nullable), nama, tipe, blob_url, status proses
- **Baru — Ekspor PDF:** laporan gabungan 10 modul dibuat di sisi server; peta diekspor sebagai gambar statis.
- **Aturan keras:** API key tidak pernah masuk kode; `.env` masuk `.gitignore`.

---

## 9. Sumber data & tingkat keyakinan (bab baru)

Kenyataan yang harus diakui sejak tahap design: sebagian besar data yang dibutuhkan 10 modul ini **tidak tersedia otomatis** di Indonesia. Karena itu setiap modul memakai empat jalur pengisian, dan UI harus menyediakan tempat untuk keempatnya.

| Jalur | Dipakai untuk | Keyakinan |
|-------|---------------|-----------|
| **Peta / API** | Jarak, waktu tempuh, POI fasilitas, isochrone | Tinggi |
| **Dokumen yang diupload** | Sertifikat, RDTR, brosur kompetitor, pricelist, survei | Tinggi |
| **Input manual** | Angka regulasi, harga tanah, kondisi lapangan, hasil survei | Tinggi (tanggung jawab user) |
| **AI (pencarian + penalaran)** | Draf awal daftar kompetitor, ringkasan, penyusunan checklist perijinan, penalaran M9 & M10 | **Sedang — wajib diverifikasi** |

**Aturan tampilan:**
1. Hasil dari AI **selalu** diberi badge `Perlu verifikasi` sampai user mencentangnya.
2. Modul M5 (regulasi legal) menampilkan disclaimer tetap: hasil bukan rujukan hukum, wajib dikonfirmasi ke dinas terkait.
3. Modul yang belum punya data cukup menampilkan skor sebagai `—`, bukan menebak angka.
4. Ringkasan Kelayakan mencantumkan berapa persen datanya sudah terverifikasi.

---

## 10. Peta ketergantungan antar modul

```
                    ┌─────────────────────────┐
                    │  Proyek / Tapak (titik) │
                    └────────────┬────────────┘
                                 │
        ┌──────────┬─────────────┼─────────────┬──────────┐
        ▼          ▼             ▼             ▼          ▼
      M1         M2 ──────────► M3            M4        M5
   Potensi   Aksesibilitas  Connectivity  Lingkungan  Regulasi
   Lokasi                                              │
        │                                              │
        └──────────────┬───────────────────────────────┘
                       ▼
                  M6 Kompetitor  ◄──────── M7 Fasilitas Kawasan
                       │                        │
                       └───────────┬────────────┘
                                   ▼
                          M8 Tipe Rumah & Harga
                                   │
                                   ▼
                          M9 Fasilitas Klaster
                                   │
                                   ▼
                    M10 Faktor Pendorong Pembelian
                                   │
                                   ▼
                     Ringkasan Kelayakan Tapak
```

**Urutan pengerjaan yang disarankan:** M1 → M2 → M3 → M4 → M5 → M6 → M7 → M8 → M9 → M10. Modul M1–M5 bisa dikerjakan paralel (semuanya hanya butuh titik tapak). M8, M9, dan M10 sebaiknya menunggu M6 dan M7 karena hasilnya bergantung pada keduanya.

---

## 11. Prioritas pembangunan (saran)

| Tahap | Isi | Alasan |
|-------|-----|--------|
| **Tahap 1** | Objek Proyek/Tapak + peta radius + M2, M3, M7 | Tiga modul ini paling mudah diotomatiskan (murni data peta) — cepat terlihat hasilnya |
| **Tahap 2** | M1, M4, M6 | Butuh campuran peta + AI + input manual |
| **Tahap 3** | M5 | Paling rumit dan paling berisiko; butuh struktur checklist yang matang |
| **Tahap 4** | M8, M9, M10 + Ringkasan Kelayakan | Bergantung pada semua modul sebelumnya |

Untuk sesi **design** sekarang, semua 10 modul tetap perlu dibuat layarnya — supaya bahasa visual dan pola komponennya konsisten sejak awal.
