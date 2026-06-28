# Purchasing App - Frontend Client

A modern, responsive, and secure multi-page web application for managing purchasing transactions, suppliers, items, and user settings. Built with Vite, TypeScript, jQuery, and TailwindCSS.

## Branding & Design System

The application conforms to a custom high-fidelity design system focused on rich aesthetics:

- **Primary Color (`#063C73`)**: Diterapkan pada sidebar (dengan gradient warna ke navy gelap `#032347`), top header, header tabel, tombol utama, dan fokus field input.
- **Secondary Color (`#677306`)**: Diterapkan pada tombol "+ Tambah ke Keranjang", toast notifications sukses, badge status, dan elemen aksen visual lainnya.
- **Responsive Layout**: Sidebar minimalis yang dapat di-minimize menjadi ikon saja di desktop (`w-64` ke `w-16` dengan transisi rotasi 180 derajat pada tombol arrow), serta menu laci (overlay drawer) otomatis di mobile/tablet.
- **Micro-interactions**: Efek scaling tombol (`active:scale-[0.98]`), stagger load animation (`animate-fade-in`), hover shadow lift pada kartu stat, dan highlight transisi baris tabel.

---

## Fitur Utama

### 1. Dashboard Ringkasan & Filter Tanggal

- Kartu statistik real-time: **Total Item**, **Total Stok**, dan **Total Nilai Barang (Total Purchasing)**.
- Tabel daftar barang masuk terbaru.
- **Filter Rentang Tanggal**: Memungkinkan filter data masuk dari tanggal mulai hingga tanggal selesai secara dinamis melalui query param API.

### 2. Modul Pengelolaan Supplier (CRUD Lengkap)

- Menampilkan daftar supplier lengkap (Nama, Alamat, Email).
- Form tambah supplier baru & form edit data supplier lama.
- Dialog konfirmasi hapus data berbasis modal interaktif.

### 3. Modul Pengelolaan Item Barang (CRUD Lengkap)

- Menampilkan daftar barang (Nama, Harga Satuan, Stok saat ini).
- Form tambah barang baru & form edit data barang.
- Dialog konfirmasi hapus barang berbasis modal.

### 4. Modul Pembelian (Purchasing)

- **Interactive Cart**: Form transaksi pembelian barang masuk dengan fitur keranjang belanja interaktif. Mengkalkulasi subtotal secara real-time pada saat Qty/Item berubah, tombol hapus item keranjang, dan grand total.
- **Detail Purchasing**: Melihat detail rincian barang-barang yang dibeli dalam suatu transaksi dengan response API terstruktur (`id`, `item`, `quantity`, `sub_total`).
- Dialog konfirmasi hapus transaksi pembelian berbasis modal.

### 5. Pengaturan User & Role-Based Access Control (RBAC)

- **Manajemen Pengguna (Khusus Admin)**: Admin dapat mendaftarkan user baru (Username, Password, Role) dan melakukan edit/hapus user.
- **Hak Akses Tingkat Halaman (Route Protection)**: Proteksi rute otomatis di client-side menggunakan `authMiddleware()`. Pengguna non-admin (`USER`) yang mencoba mengakses rute admin secara manual akan segera ditolak dan dialihkan kembali ke Dashboard.
- **UI Element Hiding**: Bagi user non-admin, tombol tambah/edit/hapus data supplier dan item barang, kolom aksi update/delete di tabel, tombol hapus di transaksi pembelian, serta menu **Pengaturan User** di sidebar akan disembunyikan secara otomatis dari DOM.

### 6. Profil Mandiri & Update Password Mandiri

- Akses profil cepat melalui **avatar person icon** di pojok kanan atas header.
- Pengguna dapat merubah **Username** mandiri dan melakukan **Update Password** dengan verifikasi field konfirmasi password baru.
- Terintegrasi penuh dengan backend API mandiri melalui endpoint `/user/my-profile`.

---

## Panduan Instalasi & Pengembangan

### 1. Prasyarat (Prerequisites)

Pastikan Anda sudah menginstal **Node.js** (versi >= 18) dan **npm** di sistem Anda.

### 2. Pengaturan Environment (`.env`)

Salin file konfigurasi `.env` di direktori utama, berikut adalah parameter wajib:

```env
VITE_PUBLIC_BE_API=http://localhost:8080
VITE_BEAUTH_URL=http://localhost:8080/auth
PUBLIC_URL=http://localhost:3000
AUTH_URL=http://localhost:3000
AUTH_SECRET=lagipengenmakanmiayam
```

### 3. Instalasi Dependensi

Jalankan perintah berikut di terminal:

```bash
npm install
```

### 4. Menjalankan Server Lokal (Development)

Untuk menjalankan aplikasi di server lokal dengan port tetap `3000`:

```bash
npm run dev
```

Buka peramban (browser) dan akses alamat `http://localhost:3000`.

### 5. Production Build & Compiling

Untuk mengompilasi seluruh file HTML, CSS, dan TypeScript ke dalam bundle siap produksi (`dist/`):

```bash
npm run build
```

Vite dikonfigurasi menggunakan rollup input multi-page target, memastikan seluruh halaman statis (`dashboard.html`, `supplier.html`, `profile.html`, `detail-purchasing.html`, dll.) ikut terbundle dan terintegrasi dengan benar.
