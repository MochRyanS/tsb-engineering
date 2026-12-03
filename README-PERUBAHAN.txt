=====================================================================
PAKET REVISI 13 — DASHBOARD PER DIVISI + AKUN LOGIN TERPISAH
=====================================================================

FITUR BARU
----------
Setiap divisi sekarang punya DASHBOARD dan AKUN sendiri. Work
order otomatis masuk ke dashboard divisinya masing-masing
(tergantung kolom "Divisi" saat WO dibuat).

AKUN LOGIN BARU (username / password):
--------------------------------------
   Divisi        Username        Password
   Civil         civil           civil123
   Electrical    electrical      electrical123
   Mekanik       mechanical     mechanical123
   Plumbing      plumbing        plumbing123

Akun Admin (Admin_engineering / admin.TSI1) TIDAK berubah dan
tetap melihat SEMUA divisi.

MENGUBAH PASSWORD: buka file src\data\mockUsers.ts — ganti
tulisan password pada baris akun yang diinginkan (contoh:
password: "civil123" diganti "rahasia77"). Simpan, commit, push.

APA YANG DILIHAT AKUN DIVISI
----------------------------
Setelah login dengan akun divisi (contoh: civil):
1. Halaman DASHBOARD:
   - Muncul pita kuning "Anda masuk sebagai akun divisi CIVIL".
   - Semua kartu angka (Total, New Requests, In Progress,
     Completed, High Priority) hanya menghitung WO divisi itu.
   - Grafik tren, status, prioritas, dan tabel WORK ORDER
     TERBARU juga hanya menampilkan WO divisi itu.
2. Halaman WORK ORDERS:
   - Judul menjadi "WORK ORDERS — CIVIL".
   - Daftar otomatis terfilter divisi; dropdown divisi terkunci
     (tidak bisa memilih divisi lain).
   - Tabel BARU / PENDING / PROGRESS / SELESAI tetap berlaku,
     isinya hanya WO divisi itu.
3. Ikon lonceng notifikasi hanya memberi kabar WO divisinya.
4. Menu "Users" dan "Settings" tidak tampil (khusus Admin).

CATATAN DIVISI "LAS"
--------------------
Divisi yang terdaftar di sistem: Electrical, Mechanical, Civil,
Plumbing. Pekerjaan LAS masuk ke divisi MECHANICAL — jadi WO
las akan tampil di dashboard akun "mechanical". Kalau Anda
ingin "Las" menjadi divisi kelima yang berdiri sendiri,
kabari saja — nanti saya tambahkan.

CARA PASANG — 6 FILE (semua REPLACE, tidak ada file baru)
---------------------------------------------------------
Cara termudah:
1. Ekstrak "update-revisi-13.zip".
2. Copy folder "src" dari dalam zip ke C:\program\website-WO\
   -> pilih REPLACE bila ditanya. (Folder src di zip hanya
   berisi 6 file di bawah — file lain tidak tersentuh.)

Daftar 6 file (kalau copy satu per satu — REPLACE semua):
   src\data\mockUsers.ts
   src\pages\Dashboard\DashboardHome\DashboardHome.tsx
   src\pages\Dashboard\DashboardHome\DashboardHome.module.css
   src\pages\Dashboard\WorkOrders\WorkOrders.tsx
   src\layouts\DashboardLayout\Sidebar.tsx
   src\layouts\DashboardLayout\Topbar.tsx

LALU:
3. Terminal VSCode:

     git add -A
     git status

   Pastikan muncul "modified:" untuk 6 file di atas.
4. Lanjut:

     git commit -m "revisi 13: dashboard per divisi dengan akun terpisah"
     git push

5. vercel.com > Deployments > tunggu HIJAU "Ready".
6. Buka website > LOGIN dengan akun divisi > Ctrl+Shift+R.

UJI CEPAT SETELAH DEPLOY
------------------------
1. Logout dari admin, login dengan  civil / civil123  ->
   dashboard hanya menampilkan WO berdivisi Civil, muncul
   pita kuning pengingat divisi.
2. Login  mechanical / mechanical123  -> WO las/mekanik
   tampil di sini.
3. Login kembali sebagai Admin_engineering -> semua WO dari
   semua divisi tampil seperti biasa.
