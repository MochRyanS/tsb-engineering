=====================================================================
PAKET REVISI 15 — SELURUH TAMPILAN WEBSITE BAHASA INDONESIA
=====================================================================

PERUBAHAN UTAMA
---------------
Semua teks tampilan website yang masih bahasa Inggris kini
BAHASA INDONESIA. Nilai DATA TIDAK diubah sama sekali (status
tetap tersimpan "New"/"In Progress"/"Completed", prioritas tetap
"High"/"Mid"/"Low") — yang berubah hanya label yang tampil.

Peta label utama:
   New            -> Baru
   Submitted       -> Dikirim
   Verified        -> Terverifikasi
   Waiting Verif.  -> Menunggu Verifikasi
   Assigned        -> Ditugaskan
   In Progress     -> Dikerjakan
   Waiting Material-> Menunggu Material
   Quality Check    -> Pemeriksaan Mutu
   Completed/Done  -> Selesai
   Cancelled       -> Dibatalkan
   HIGH/MID/LOW    -> TINGGI/SEDANG/RENDAH

Per halaman:
- BERANDA: judul hero "Menjaga Setiap Pengalaman Tetap Aman,
  Nyaman & Berjalan", tombol BUAT WORK ORDER / DIVISI KAMI,
  chip PEMANTAUAN SISTEM 24/7, KEANDALAN UTILITAS 99,2%,
  tombol mengambang BUAT WORK ORDER, CTA "Butuh Bantuan
  Engineering?", status divisi Tersedia/Sibuk/Respons Darurat.
- NAVBAR & FOOTER: BERANDA, DIVISI, PELACAKAN, DASBOR,
  TAUTAN CEPAT, "Kantor Engineering", "Siaga 24/7".
- LOGIN: Ingat saya, Lupa kata sandi?, tombol MASUK.
- DASBOR: menu (Work Order, Tugas Saya, Teknisi, Divisi, Lokasi,
  Laporan, Pengguna, Pengaturan), kartu (Permintaan Baru, Sedang
  Dikerjakan, Selesai, Prioritas Tinggi), chart prioritas
  TINGGI/SEDANG/RENDAH, legend status donut Indonesia.
- WORK ORDERS: filter status/prioritas berlabel Indonesia, tabel
  DEPARTEMEN & PRIORITAS.
- DETAIL WO: badge status Indonesia (tetap kompatibel dengan
  form timeline Revisi 14: Proses/Closed/Pending).
- TRACKING: label DEPARTEMEN/PRIORITAS, badge LANGSUNG.
- FORM WORK ORDER: LAINNYA, TINGKAT PRIORITAS, opsi
  TINGGI/SEDANG/RENDAH, validasi "Pilih tingkat prioritas."
- TECHNICIANS: Tugas Aktif / Selesai / Tersedia / Sedang Tugas.
- REPORTS: Dari Tanggal, Sampai Tanggal, Divisi, Prioritas,
  Lokasi; ringkasan Selesai.
- SETTINGS/USERS: Preferensi Notifikasi, Akun Aktif.
- Judul tab browser: "Departemen Engineering — Taman Safari
  Bogor".

CATATAN PENTING
---------------
1. Nilai data & logika TIDAK berubah - status di Firestore tetap
   "Completed" dsb.; hanya label tampilan diterjemahkan lewat
   pemetaan STATUS_META/PRIORITY_META. Data lama aman.
2. Komponen dashboard versi lama (src\components\dashboard\
   DashboardHome, WorkOrders, WorkOrderDetail) TIDAK dipakai
   router manapun dan tidak masuk build - tidak perlu diubah.

CARA PASANG — 22 FILE (semua REPLACE, tidak ada file baru)
---------------------------------------------------------
Cara termudah:
1. Ekstrak "update-revisi-15.zip".
2. Copy folder "src" + file "index.html" dari dalam zip ke
   C:\program\website-WO\ -> pilih REPLACE bila ditanya.

Daftar file (kalau copy satu per satu — REPLACE semua):
   index.html
   src\services\workOrderService.ts
   src\components\FloatingAction\FloatingAction.tsx
   src\components\Footer\Footer.tsx
   src\components\Hero\Hero.tsx
   src\components\Navbar\Navbar.tsx
   src\components\WorkOrderForm\WorkOrderForm.tsx
   src\components\charts\PriorityChart.tsx
   src\components\charts\StatusChart.tsx
   src\components\dashboard\WorkOrderTable\WorkOrderTable.tsx
   src\components\ui\PriorityBadge\PriorityBadge.tsx
   src\components\ui\StatusBadge\StatusBadge.tsx
   src\layouts\DashboardLayout\Sidebar.tsx
   src\layouts\DashboardLayout\Topbar.tsx
   src\pages\Dashboard\DashboardHome\DashboardHome.tsx
   src\pages\Dashboard\Reports\Reports.tsx
   src\pages\Dashboard\Settings\Settings.tsx
   src\pages\Dashboard\Technicians\Technicians.tsx
   src\pages\Dashboard\Users\Users.tsx
   src\pages\Dashboard\WorkOrders\WorkOrders.tsx
   src\pages\Divisions\Divisions.tsx
   src\pages\Home\Home.tsx
   src\pages\Login\Login.tsx
   src\pages\Tracking\Tracking.tsx
   src\pages\WorkOrder\WorkOrder.tsx

LALU:
3. Terminal VSCode:

     git add -A
     git status

   Pastikan muncul "modified:" untuk file-file di atas.
4. Lanjut:

     git commit -m "revisi 15: seluruh tampilan bahasa indonesia"
     git push

5. vercel.com > Deployments > tunggu HIJAU "Ready".
6. Buka website > Ctrl+Shift+R (clear cache).

UJI CEPAT SETELAH DEPLOY
------------------------
1. Beranda: judul & tombol sudah Indonesia.
2. Login: tombol MASUK, "Ingat saya".
3. Dashboard: menu kiri & kartu atas semua Indonesia.
4. Work Orders: badge status "Baru/Dikerjakan/Selesai",
   filter dropdown label Indonesia.
5. Tracking: masukkan no. tracking - label info grid
   Indonesia, badge LANGSUNG.
