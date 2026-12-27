=====================================================================
PAKET REVISI 14 — STATUS TIMELINE BENTUK BARU (4 BARIS + FORM)
=====================================================================

PERUBAHAN UTAMA
---------------
Tampilan STATUS TIMELINE di halaman detail work order (dashboard)
disederhanakan. Stepper 6-langkah lama (Submitted - Verified -
Assigned - Technician Started - Quality Check - Completed) yang
panjang DIGANTI menjadi 4 baris:

   1. TERIMA WORK ORDER   -> tanggal diterima + nama pelapor
                             (otomatis dari data WO)
   2. PENGERJAAN OLEH     -> siapa yang mengerjakan + tanggal
                             pengerjaan (diinput)
   3. STATUS              -> pilihan: PROSES / CLOSED / PENDING
   4. DESKRIPSI           -> keterangan hasil pekerjaan

Di bawah 4 baris itu ada form "PERBARUI PENGERJAAN & STATUS":
   - Pengerjaan oleh (siapa)   : ketik nama teknisi/PIC
   - Tanggal pengerjaan        : input tanggal (date)
   - Pilihan status            : tombol PROSES / CLOSED / PENDING
   - Deskripsi                 : kotak teks keterangan
   - Tombol SIMPAN STATUS

Panel "AKSI WORKFLOW" di kanan kini hanya berisi ASSIGN dan
CANCEL - mengubah status sekarang cukup lewat form timeline.

PETA STATUS (data lama tetap aman)
----------------------------------
Pilihan di form dipetakan ke status sistem yang sudah ada,
supaya kartu dashboard, tabel BARU/PENDING/PROGRESS/SELESAI,
dan halaman Tracking tetap bekerja:
   PROSES  -> In Progress
   CLOSED  -> Completed  (tanggal selesai diisi otomatis)
   PENDING -> Waiting Material

CARA PAKAI
----------
1. Login dashboard -> buka WORK ORDERS -> klik satu WO.
2. Di kartu STATUS TIMELINE: isi nama pengerja, tanggal,
   pilih PROSES/CLOSED/PENDING, tulis deskripsi -> SIMPAN STATUS.
3. Baris 2, 3, 4 di timeline otomatis terisi nilai terbaru;
   ACTIVITY TIMELINE juga mencatat "Pengerjaan oleh <nama>".

CARA PASANG — 7 FILE (semua REPLACE, tidak ada file baru)
---------------------------------------------------------
Cara termudah:
1. Ekstrak "update-revisi-14.zip".
2. Copy folder "src" dari dalam zip ke C:\program\website-WO\
   -> pilih REPLACE bila ditanya.

Daftar 7 file (kalau copy satu per satu — REPLACE semua):
   src\components\Timeline\StatusTimeline.tsx
   src\components\Timeline\StatusTimeline.module.css
   src\utils\wo.ts
   src\services\workOrderService.ts
   src\hooks\useWorkOrders.tsx
   src\pages\Dashboard\WorkOrderDetail\WorkOrderDetail.tsx
   (plus 1 file README ini)

LALU:
3. Terminal VSCode:

     git add -A
     git status

   Pastikan muncul "modified:" untuk 6 file di atas.
4. Lanjut:

     git commit -m "revisi 14: status timeline sederhana - pengerjaan, tanggal, status, deskripsi"
     git push

5. vercel.com > Deployments > tunggu HIJAU "Ready".
6. Buka website > buka detail satu work order > Ctrl+Shift+R.

UJI CEPAT SETELAH DEPLOY
------------------------
1. Buka satu WO -> kartu STATUS TIMELINE kini 4 baris, tidak
   lagi 6 langkah.
2. Isi form: nama teknisi, tanggal, pilih PROSES, deskripsi ->
   SIMPAN -> baris "Pengerjaan oleh" berubah jadi nama itu,
   baris Status jadi "Proses".
3. Pilih CLOSED -> status jadi Completed dan WO masuk grup
   SELESAI/RIWAYAT di halaman Work Orders.
