---
name: crud-module-generator
description: Gunakan skill ini ketika user meminta untuk membuat halaman baru, modul CRUD baru, atau fitur baru yang melibatkan fetch data dari API, menampilkan tabel, form tambah/edit/hapus di project purchasing-app ini. Skill ini memastikan konsistensi arsitektur dan pola kode yang sudah ada.
---

# CRUD Module Generator — Purchasing App

Skill ini membantu membuat modul CRUD baru yang **konsisten** dengan arsitektur
dan coding pattern project purchasing-app.

## Tech Stack Project

| Teknologi        | Versi/Detail                         |
| ---------------- | ------------------------------------ |
| Build Tool       | Vite 7.x                             |
| Language         | TypeScript                           |
| DOM Manipulation | jQuery 3.x                           |
| Styling          | TailwindCSS 4.x                      |
| HTTP Client      | jQuery `$.ajax()`                    |
| Toast            | toastify-js                          |
| Auth             | Bearer token via `localStorage`      |
| API Base URL     | `import.meta.env.VITE_PUBLIC_BE_API` |

## Arsitektur Project

```
src/
├── helper/
│   ├── format.ts         # Helper class (formatRupiah, timeHandler)
│   ├── localstorage.ts   # Local storage utilities
│   ├── middleware.ts      # Auth middleware & logout
│   └── toast.ts           # showToast, showSuccessToast, showErrorToast
├── <module>/
│   ├── <module>.ts        # Render tabel & fetch list (GET)
│   ├── add<Module>.ts     # Form submit handler (POST)
│   ├── update<Module>.ts  # Form submit handler (PUT)
│   ├── delete<Module>.ts  # Delete handler (DELETE)
│   ├── fetchById.ts       # Fetch single record (GET /:id)
│   └── get<Module>.ts     # Fetch data untuk dropdown/select
├── main.ts                # Login handler
└── dashboard.ts           # Dashboard logic
```

Setiap halaman HTML berada di **root project** (bukan di `src/`):

- `<module>.html` — Halaman list/tabel
- `add-<module>.html` — Halaman form tambah
- `edit-<module>.html` — Halaman form edit

## Pola Kode yang WAJIB Diikuti

### 1. API Call Pattern

Selalu gunakan `$.ajax()` dengan pattern berikut:

```typescript
$.ajax({
	url: `${import.meta.env.VITE_PUBLIC_BE_API}/<endpoint>`,
	method: 'GET', // atau POST, PUT, DELETE
	headers: {
		Authorization: 'Bearer ' + localStorage.getItem('token'),
	},
	contentType: 'application/json', // untuk POST/PUT
	data: JSON.stringify(formData), // untuk POST/PUT
	beforeSend: function () {
		$('button[type=submit]').text('Loading...').prop('disabled', true);
	},
	success: function (response) {
		// Handle success
	},
	error: function (xhr) {
		const message = xhr.responseJSON?.message || 'Pesan error default';
		showErrorToast(message);
	},
});
```

### 2. Toast Notification

Selalu import dan gunakan dari `helper/toast.ts`:

```typescript
import { showErrorToast, showSuccessToast } from '../helper/toast';

// Sukses
showSuccessToast('Data berhasil ditambahkan');

// Error
showErrorToast(message);
```

### 3. Auth Check

Setiap halaman protected harus cek token:

```typescript
$(document).ready(function () {
	if (!localStorage.getItem('token')) {
		window.location.href = '/index.html';
	}
	render();
});
```

### 4. Tabel Rendering

Gunakan string template literals untuk render rows:

```typescript
function render() {
	$.ajax({
		url: `${import.meta.env.VITE_PUBLIC_BE_API}/<endpoint>`,
		method: 'GET',
		headers: {
			Authorization: 'Bearer ' + localStorage.getItem('token'),
		},
		success: function (data: any[]) {
			let rows = '';
			data.forEach((item: any) => {
				rows += `
        <tr class="border-t">
          <td class="p-3">${item.name}</td>
          <td class="p-3">
            <a href="edit-<module>.html?id=${item.id}"
               class="text-blue-600 hover:underline">Edit</a>
          </td>
          <td class="p-3">
            <button class="btn-delete text-red-600 hover:underline"
                    data-id="${item.id}">Hapus</button>
          </td>
        </tr>`;
			});
			$('#tableBody').html(rows);
		},
		error: function (xhr) {
			const message = xhr.responseJSON?.message || 'Gagal memuat data';
			showErrorToast(message);
		},
	});
}
```

### 5. Format Mata Uang

Gunakan `Helper.formatRupiah()` dari `helper/format.ts`:

```typescript
import Helper from '../helper/format';

Helper.formatRupiah(50000); // "Rp50.000"
Helper.timeHandler(dateValue); // "28 Juni 2026"
```

### 6. Form Submit Pattern

```typescript
$('#form-id').on('submit', function (e) {
	e.preventDefault();

	const formData = {
		name: $('input[name=name]').val(),
		email: $('input[name=email]').val(),
	};

	$('#error').addClass('hidden');

	$.ajax({
		url: `${import.meta.env.VITE_PUBLIC_BE_API}/<endpoint>`,
		method: 'POST',
		contentType: 'application/json',
		headers: {
			Authorization: 'Bearer ' + localStorage.getItem('token'),
		},
		data: JSON.stringify(formData),
		beforeSend: function () {
			$('button[type=submit]').text('Loading...').prop('disabled', true);
		},
		success: function () {
			showSuccessToast('Data berhasil ditambahkan');
			($('#form-id')[0] as HTMLFormElement).reset();
		},
		error: function (xhr) {
			const message = xhr.responseJSON?.message || 'Gagal menyimpan data';
			showErrorToast(message);
			$('#error').text(message).removeClass('hidden');
		},
	});
});
```

## Langkah Membuat Modul Baru

Ketika user meminta modul CRUD baru (misal: `category`), ikuti langkah ini:

### Step 1: Buat folder modul

```
src/category/
```

### Step 2: Buat file TypeScript

Minimal buat file-file berikut sesuai kebutuhan:

- `category.ts` — Render tabel list,
- `addCategory.ts` — Handler form tambah
- `updateCategory.ts` — Handler form edit
- `deleteCategory.ts` — Handler hapus
- `fetchCategoryById.ts` — Fetch data by ID (untuk edit)

### Step 3: Buat file HTML di root

- `category.html` — Halaman list dengan tabel
- `add-category.html` — Halaman form tambah
- `edit-category.html` — Halaman form edit

### Step 4: Update Vite config (jika perlu)

Pastikan entry point HTML baru terdaftar di `vite.config.ts` jika menggunakan
multi-page setup.

### Step 5: Tambahkan navigasi

Update navigasi di halaman-halaman yang sudah ada agar bisa akses modul baru.

## Aturan Penting

1. **Jangan** buat file di luar pola arsitektur yang sudah ada
2. **Selalu** gunakan `import.meta.env.VITE_PUBLIC_BE_API` untuk base URL API
3. **Selalu** sertakan header `Authorization: Bearer` di setiap request
4. **Selalu** handle error dengan `showErrorToast()`
5. **Gunakan** TailwindCSS classes yang konsisten (`p-3`, `border-t`, `text-blue-600`, dll)
6. **Jangan** gunakan `fetch()` — selalu gunakan `$.ajax()` untuk konsistensi
7. **Selalu** cek auth token di `$(document).ready()` untuk halaman protected
