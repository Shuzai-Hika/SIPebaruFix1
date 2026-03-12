Buat desain UI/UX untuk sebuah **Sistem Informasi Pengaduan Barang Rusak internal perusahaan berbasis web**. Sistem ini digunakan oleh karyawan untuk melaporkan barang rusak dan oleh admin untuk mengelola pengaduan tersebut.

Gunakan **desain modern, minimalis, profesional, dan bersih** dengan gaya dashboard perusahaan.
Gunakan **warna dominan biru** dengan **gradasi biru muda ke biru tua** agar terlihat modern dan profesional.
Gunakan layout dashboard dengan **sidebar navigasi, card statistik, tabel data, dan grafik**.
Desain harus terlihat seperti **aplikasi internal perusahaan yang rapi dan mudah digunakan**.

Buat beberapa halaman UI berikut.

---

HALAMAN 1 — LOGIN

Halaman login sederhana untuk karyawan.

Fitur:

* Logo perusahaan di bagian atas
* Input field dengan label **NPK**
* Tombol **Masuk**
* Desain minimalis dengan card di tengah halaman
* Background bisa menggunakan **gradasi biru lembut**
* Tidak menggunakan password (hanya NPK)

---

HALAMAN 2 — HOME USER

Setelah login, user masuk ke halaman utama.

Tampilkan informasi user:

* Nama
* NPK
* Unit Kerja

Tampilkan dua menu utama dalam bentuk **card atau tombol besar**:

1. **Ajukan Pengaduan**
2. **Cek Status Pengaduan**

Desain sederhana dan jelas agar mudah digunakan karyawan.

---

HALAMAN 3 — FORM AJUKAN PENGADUAN

Buat halaman form pengaduan dengan layout rapi.

Field form:

Otomatis terisi:

* Tanggal dan Jam Pengaduan (realtime)
* Nama
* NPK
* Unit Kerja

Diisi oleh user:

* Nama Item (wajib)
* Jumlah Unit (wajib)
* Lokasi
* Deskripsi Kerusakan (wajib)
* Upload Foto Item (opsional)

Tombol:

* **Batal**
* **Kirim Pengaduan**

Setelah submit tampilkan notifikasi modal:

Judul:
**Pengaduan Diterima**

Isi pesan:
Pengaduan Anda telah berhasil diajukan.

Tampilkan informasi:
Kode Pengaduan (contoh: 50605)

Nomor Urut Pengaduan:
0001/JOR-ADKOR/MAR/2026

Status awal:
Belum Diproses

---

HALAMAN 4 — CEK STATUS PENGADUAN

Buat halaman tabel status pengaduan.

Kolom tabel:

No
Kode Pengaduan
No Urut Pengaduan
Nama Item
Status
Catatan
Aksi

Status menggunakan label warna berbeda:

* Belum Diproses
* Sedang Diproses
* Selesai

Tombol aksi:
**Lihat Detail**

Pada detail tampilkan:

* Jam update proses
* Waktu pengaduan diproses
* Waktu pengaduan selesai
* Catatan dari admin

---

HALAMAN 5 — DASHBOARD ADMIN

Buat dashboard admin modern dengan layout sidebar.

Sidebar menu:

* Dashboard
* Data Pengaduan
* Unit Kerja
* User
* Laporan

Bagian utama dashboard berisi:

Card statistik:

* Total Pengaduan
* Belum Diproses
* Sedang Diproses
* Selesai

Grafik Pie Chart:
Menampilkan distribusi status pengaduan.

---

HALAMAN 6 — STATISTIK UNIT KERJA

Tabel statistik unit kerja yang pernah mengajukan pengaduan.

Kolom tabel:

Unit Kerja
Jumlah Pengaduan
Sudah Diproses
Belum Diproses
Total

Tabel hanya menampilkan unit kerja yang pernah melakukan pengaduan.

---

HALAMAN 7 — STATISTIK BULANAN

Tampilkan grafik atau tabel jumlah pengaduan per bulan.

Bulan yang ditampilkan:

Januari
Februari
Maret
April
Mei
Juni
Juli
Agustus
September
Oktober
November
Desember

Gunakan grafik batang atau grafik garis.

---

HALAMAN 8 — LOG AKTIVITAS

Tampilkan log aktivitas sistem.

Kolom:

Waktu
Aktivitas

Contoh aktivitas:

09:20 - Pengaduan baru dari Unit Produksi
09:45 - Pengaduan diproses admin

---

HALAMAN 9 — DATA PENGADUAN ADMIN

Tabel manajemen pengaduan.

Kolom tabel:

No
Kode
No Urut
Pemohon
Tanggal Lapor
Tanggal Proses
Tanggal Selesai
NPK
Nama Pemohon
Nama Item
Jumlah Unit
Status
Aksi

Fitur:

* Search
* Filter tanggal
* Filter status

Status filter:
Semua
Belum Diproses
Sedang Diproses
Selesai

Aksi:

* Edit
* Delete
* Update Status

Admin juga dapat **menambahkan pengaduan manual**.

---

HALAMAN 10 — MANAJEMEN UNIT KERJA

Tabel data unit kerja.

Kolom:

Nama Unit
Status

Status:

* Aktif
* Nonaktif

Fitur:

* Tambah unit kerja
* Edit
* Delete
* Aktif / Nonaktif

Jika unit nonaktif maka **tidak muncul pada dropdown form pengaduan**.

---

HALAMAN 11 — MANAJEMEN USER

Tabel user.

Kolom:

Nama
NPK
Unit Kerja
Role
Status

Role:

* Admin
* User

Status:

* Aktif
* Nonaktif

Fitur:

* Tambah user
* Edit user
* Delete user
* Mengubah role
* Mengubah status

User nonaktif tidak dapat login.

---

HALAMAN 12 — LAPORAN

Halaman laporan pengaduan.

Filter laporan:

* Mingguan
* Bulanan
* Tahunan

Tabel laporan:

Tanggal
Pemohon
Unit
Barang
Status

Tambahkan tombol:

Export Excel
Export PDF

Tampilkan juga ringkasan:

* Total Pengaduan
* Total berdasarkan Status
* Total berdasarkan Unit Kerja

---

Gaya desain yang diinginkan:

* Minimalis
* Modern
* Profesional
* Dominan warna biru
* Menggunakan gradasi biru
* Dashboard layout dengan sidebar
* Card statistik
* Grafik
* Tabel data yang rapi
* Komponen UI konsisten
* Tampilan seperti aplikasi internal perusahaan
* Responsive layout
