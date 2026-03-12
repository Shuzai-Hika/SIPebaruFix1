Buatkan desain UI/UX high-fidelity resolusi Desktop (1440x900) untuk aplikasi "SIPebaru (Sistem Informasi Pengaduan Barang Rusak)". 

=== 1. GLOBAL UI/UX RULES & DESIGN SYSTEM (SANGAT PENTING) ===
- Gaya Visual: Profesional, minimalis, rapi, lega (banyak whitespace). DILARANG KERAS membuat tabel yang menyempit, terpotong, atau memerlukan horizontal scroll. Semua elemen harus proporsional sesuai lebar layar.
- Skema Warna: Primary Biru Korporat (Navy/Muted Blue). Background abu-abu sangat terang (#F8F9FA), Card putih bersih (#FFFFFF).
- Warna Status (Wajib pakai komponen Label/Pill membulat):
  * "Belum Diproses": Background Merah Transparan, Teks Merah Gelap.
  * "Sedang Diproses": Background Kuning Transparan, Teks Kuning Gelap.
  * "Selesai": Background Hijau Transparan, Teks Hijau Gelap.
- Bentuk Komponen (WAJIB): Semua Card, Pop-up/Modal, Button, dan Input Field HARUS memiliki ujung membulat (border-radius: 12px atau 16px). DILARANG menggunakan ujung lancip.
- Aturan Pop-up/Modal: 
  1. Setiap Pop-up wajib memiliki "Header Bar" (bagian atas pop-up yang memiliki warna latar atau garis bawah).
  2. Wajib ada Judul Pop-up di kiri atas header.
  3. Wajib ada Ikon "X" (Close) di ujung kanan atas header.
  4. Tetap ada Button "Tutup/Batal" di bagian bawah (Footer Pop-up).
- Aturan Dropdown (Select): Semua dropdown yang berisi banyak opsi (seperti Unit Kerja) WAJIB memiliki "Search Bar" di bagian dalamnya.

=== 2. GLOBAL LAYOUT (HEADER & SIDEBAR) ===
- Topbar (Header Utama): Membentang full-width dari ujung kiri ke kanan layar. Terpisah dari Sidebar (Sidebar berada di bawah Topbar).
  * Kiri: Tombol "Hamburger" (untuk mengecilkan sidebar) bersanding dengan Logo & Teks "SIPebaru".
  * Kanan: Teks "Halo, [Nama]", Ikon Lonceng Notifikasi, dan Avatar. (DILARANG menampilkan tulisan Role/Peran di sini).
- Collapsible Sidebar: Bersih, rapi. Jika tombol Hamburger diklik, sidebar menyusut hanya menampilkan ikon menu. Terdapat menu navigasi dan tombol Logout di paling bawah.

=== 3. HALAMAN USER (KARYAWAN) ===

[HALAMAN 1: LOGIN PAGE]
- Header Halaman: Terdapat header bar minimalis di atas dengan Logo SIPebaru di ujung kiri.
- Layout Card Login: Card putih membulat di tengah layar.
- Tipografi: 
  * Judul: "Selamat Datang di SIPebaru!" (Gunakan font size BESAR dan font-weight TEBAL/Bold).
  * Sub-judul: "Silakan masuk menggunakan NPK Anda" (WAJIB dalam SATU BARIS, tidak boleh turun baris/terpotong).
- Form: Hanya 1 Input Field (Label "NPK Karyawan"). Button "Masuk" full-width.
- Footer Halaman: Terdapat di ujung paling bawah layar dengan teks "© 2026 SIPebaru - Sistem Informasi Pengaduan Barang Rusak. All rights reserved." dan logo kecil di sudut.

[HALAMAN 2: HOME DASHBOARD USER]
- Konten: Card Banner biru membulat dengan ucapan "Selamat Datang di SIPebaru, [Nama Pemohon]!", NPK, dan Unit Kerja. Di bawahnya ada 2 Card Menu Utama ("Ajukan Pengaduan" dan "Cek Status Pengaduan").

[HALAMAN 3: FORM AJUKAN PENGADUAN]
- Form Area: Input Nama Item, Jumlah, Dropdown Unit Kerja (dengan fitur search), Textarea Deskripsi, dan Area Upload Gambar.
- Notifikasi Sukses: Pop-up membulat dengan header, judul "Berhasil", ikon X. Teks di tengah: "Pengaduan Anda telah berhasil diajukan." Tampilkan Nomor Urut dengan format paten: 0001/JOR-ADKOR/[BULAN]/[TAHUN] (Bagian JOR-ADKOR tidak boleh berubah jadi nama unit).

[HALAMAN 4: CEK STATUS PENGADUAN]
- Tabel Daftar Pengaduan: Minimalis, rapi, status tidak tertumpuk. Kolom: No | Kode | No Urut | Nama Item | Status | Aksi (Button: Lihat Detail).
- Modal Detail (User): Pop-up membulat, Header biru bertuliskan "Detail Pengaduan" + Ikon X. 
- Isi Modal Detail:
  1. Timeline Progress Vertikal yang memperlihatkan alur waktu lengkap: (Titik 1: Belum Diproses beserta tanggal) -> (Titik 2: Sedang Diproses beserta tanggal) -> (Titik 3: Selesai beserta tanggal).
  2. Area khusus berbentuk kotak rapi untuk menampilkan Gambar/Bukti dari User dan Gambar/Bukti balasan dari Admin.

=== 4. HALAMAN ADMIN ===

[HALAMAN 5: DASHBOARD ADMIN]
- Top Section: Judul besar "Selamat Datang, Admin!". Di pojok kanan atas terdapat Dropdown "Filter Tahun" (misal: Tahun 2026) untuk memfilter seluruh data di dashboard.
- Baris 1 (Summary & Chart): 
  * 4 Card Statistik (Total, Belum Diproses, Sedang Diproses, Selesai).
  * 1 Card berisi Pie Chart modern yang memvisualisasikan porsi ketiga status tersebut beserta legendanya.
- Baris 2 (Tabel Statistik - DILARANG ADA HORIZONTAL SCROLL):
  * Kiri: "Statistik Unit Kerja". Menampilkan daftar unit. WAJIB ada baris paling bawah bernama "Total Keseluruhan" yang menjumlahkan semua kolom status.
  * Kanan: "Statistik Bulanan". WAJIB menampilkan 12 baris utuh dari Januari sampai Desember meskipun datanya 0. WAJIB ada baris "Total Keseluruhan" di paling bawah.
- Baris 3 (Log Aktivitas - FULL WIDTH): Card "Log Aktivitas Terbaru" diletakkan melintang penuh dari kiri ke kanan di bagian PALING BAWAH halaman. Isinya list aktivitas terbaru. Jangan ditaruh di samping tabel agar UI tidak sempit.

[HALAMAN 6: DATA PENGADUAN]
- Top Section (Dibuat Minimalis 2 Baris agar lega):
  * Baris 1: Judul Halaman di kiri, Button "+ Tambah Pengaduan Manual" di ujung kanan.
  * Baris 2: Search Bar pencarian tanggal (kecil/ringkas) dan Dropdown Filter Status.
- Tabel Data Pengaduan: Harus proporsional. Urutan Kolom WAJIB: No | Kode | Nama Pemohon | NPK | Nama Item | Jumlah | Status (Label Warna) | Aksi. (Tidak perlu ada kolom No Urut di tabel utama agar tidak sempit).
- Kolom Aksi: HANYA ADA 1 TOMBOL (Ikon Pensil / Edit). Tombol ini melayani Edit Pengaduan sekaligus Update Status.
- Modal Tambah Manual & Edit Pengaduan (Admin): 
  * Pop-up besar membulat, ada Header & ikon X.
  * Admin BISA: Memilih/mengubah "Tanggal Lapor" (tidak harus realtime, gunakan Date Picker), Mengubah Status (Dropdown), Menambahkan "Catatan Admin", dan Mengupload "Gambar Bukti dari Admin". Terdapat juga area untuk melihat "Gambar dari User".
  * Tampilkan Timeline Progress lengkap (Belum -> Sedang -> Selesai).
  * Aturan Nomor: "Kode" (acak otomatis), "No Urut" (berurutan dengan format .../JOR-ADKOR/...).

[HALAMAN 7: DATA UNIT KERJA]
- Top Section: Input Search Bar dan Button "+ Tambah Unit". 
- Tabel: Nama Unit, Status (Aktif/Nonaktif), Aksi.

[HALAMAN 8: DATA USER]
- Top Section: Input Search Bar dan Button "+ Tambah User".
- Tabel: Nama, NPK, Unit Kerja, Role, Status, Aksi.

[HALAMAN 9: LAPORAN]
- Filter: Sediakan Date Range Picker (Pencarian dari Tanggal [DD/MM/YYYY] sampai Tanggal [DD/MM/YYYY]).
- Action: Button "Export Excel" dan "Export PDF" yang letaknya rapi. Hasil export akan menyesuaikan rentang tanggal yang dipilih pada filter.