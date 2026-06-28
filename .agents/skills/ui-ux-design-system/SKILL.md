---
name: ui-ux-design-system
description: Gunakan skill ini ketika user meminta membuat halaman baru, memperbaiki tampilan, menambahkan komponen UI, mendesain layout, atau mengerjakan apapun yang berhubungan dengan tampilan visual dan UI/UX di project purchasing-app ini. Skill ini memastikan semua halaman menggunakan warna brand, layout responsif, sidebar yang bisa di-minimize, dan design system yang konsisten dan hidup.
---

# UI/UX Design System — Purchasing App

Skill ini mendefinisikan **seluruh aturan visual** yang wajib diikuti di setiap
halaman project purchasing-app agar tampilan konsisten, modern, dan hidup.

---

## 🎨 Color Palette

### Primary Color — `#063C73` (Deep Navy Blue)

Warna utama brand. Digunakan di elemen-elemen dominan:

| Variant       | Hex       | Penggunaan                                |
| ------------- | --------- | ----------------------------------------- |
| `primary-900` | `#032347` | Sidebar background, hover gelap           |
| `primary-800` | `#042D5A` | Sidebar active state                      |
| `primary-700` | `#063C73` | **Warna utama** — button, header, sidebar |
| `primary-600` | `#0A4F8F` | Button hover                              |
| `primary-500` | `#1067AD` | Link, icon aktif                          |
| `primary-100` | `#DBEAFE` | Background badge, highlight ringan        |
| `primary-50`  | `#EFF6FF` | Background halaman / subtle tint          |

### Secondary Color — `#677306` (Olive Green)

Warna aksen pelengkap. Digunakan di elemen pendukung:

| Variant         | Hex       | Penggunaan                                                           |
| --------------- | --------- | -------------------------------------------------------------------- |
| `secondary-700` | `#4A5504` | Toast success gelap, hover aksen                                     |
| `secondary-600` | `#677306` | **Warna utama sekunder** — toast success, ikon centang, badge sukses |
| `secondary-500` | `#7E8C0A` | Hover pada elemen secondary                                          |
| `secondary-100` | `#F3F4CC` | Background badge sukses / highlight                                  |
| `secondary-50`  | `#FAFBE6` | Subtle background aksen                                              |

### Neutral Colors

| Variant    | Hex       | Penggunaan                   |
| ---------- | --------- | ---------------------------- |
| `gray-50`  | `#F9FAFB` | Background halaman (body)    |
| `gray-100` | `#F3F4F6` | Background card, thead tabel |
| `gray-200` | `#E5E7EB` | Border, divider              |
| `gray-400` | `#9CA3AF` | Placeholder text             |
| `gray-500` | `#6B7280` | Secondary text, label        |
| `gray-700` | `#374151` | Body text                    |
| `gray-900` | `#111827` | Heading, title               |

### Semantic Colors

| Nama           | Hex       | Penggunaan                             |
| -------------- | --------- | -------------------------------------- |
| `danger`       | `#DC2626` | Button hapus, error toast, badge error |
| `danger-hover` | `#B91C1C` | Hover button hapus                     |
| `warning`      | `#F59E0B` | Badge warning, alert                   |
| `info`         | `#0EA5E9` | Badge info, tooltip                    |

---

## 🖋️ Typography

Gunakan Google Font **Inter** sebagai font utama.

### Cara Import

Tambahkan di `<head>` setiap halaman HTML:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
	href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap"
	rel="stylesheet"
/>
```

### Hierarchy

| Elemen        | Class                                   | Ukuran |
| ------------- | --------------------------------------- | ------ |
| Page Title    | `text-2xl font-bold text-gray-900`      | 24px   |
| Section Title | `text-lg font-semibold text-gray-800`   | 18px   |
| Card Title    | `text-base font-semibold text-gray-700` | 16px   |
| Body Text     | `text-sm text-gray-600`                 | 14px   |
| Caption/Label | `text-xs text-gray-500`                 | 12px   |
| Stat Number   | `text-3xl font-extrabold`               | 30px   |

---

## Layout — Responsive Sidebar

### Struktur Utama

Semua halaman wajib menggunakan layout berikut:

```html
<body class="bg-gray-50 font-['Inter']">
	<!-- Mobile Overlay -->
	<div
		id="sidebarOverlay"
		class="fixed inset-0 bg-black/40 z-40 hidden lg:hidden transition-opacity"
		onclick="toggleSidebar()"
	></div>

	<div class="flex min-h-screen">
		<!-- Sidebar -->
		<aside
			id="sidebar"
			class="sidebar fixed lg:sticky top-0 h-screen z-50
                  w-64 bg-linear-to-b from-[#063C73] to-[#032347]
                  text-white flex flex-col
                  transition-all duration-300 ease-in-out
                  -translate-x-full lg:translate-x-0"
		>
			<!-- Sidebar Header -->
			<div class="flex items-center justify-between p-5 border-b border-white/10">
				<div class="flex items-center gap-3">
					<div class="w-9 h-9 rounded-lg bg-white/15 flex items-center justify-center">
						<svg class="w-5 h-5 text-white" ...><!-- Icon --></svg>
					</div>
					<span class="text-lg font-bold tracking-wide sidebar-label">Purchasing</span>
				</div>
				<button
					id="btnMinimize"
					class="hidden lg:flex w-7 h-7 items-center justify-center
                       rounded-md hover:bg-white/10 transition-colors"
					onclick="minimizeSidebar()"
				>
					<svg class="w-4 h-4 text-white/70" ...><!-- Chevron icon --></svg>
				</button>
			</div>

			<!-- Navigation -->
			<nav class="flex-1 p-4 space-y-1">
				<!-- Nav Item Template -->
				<a
					href="dashboard.html"
					class="nav-link flex items-center gap-3 px-3 py-2.5 rounded-lg
                  text-white/70 hover:bg-white/10 hover:text-white
                  transition-all duration-200 group active"
				>
					<svg class="w-5 h-5 shrink-0" ...><!-- Icon --></svg>
					<span class="sidebar-label text-sm font-medium">Dashboard</span>
				</a>
			</nav>

			<!-- Sidebar Footer -->
			<div class="p-4 border-t border-white/10">
				<button
					onclick="logout()"
					class="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg
                       text-white/70 hover:bg-red-500/20 hover:text-red-300
                       transition-all duration-200"
				>
					<svg class="w-5 h-5 shrink-0" ...><!-- Logout icon --></svg>
					<span class="sidebar-label text-sm font-medium">Logout</span>
				</button>
			</div>
		</aside>

		<!-- Main Content -->
		<main class="flex-1 min-w-0">
			<!-- Top Header Bar -->
			<header
				class="sticky top-0 z-30 bg-white/80 backdrop-blur-md
                     border-b border-gray-200 px-6 py-4
                     flex items-center justify-between"
			>
				<!-- Mobile menu button -->
				<button
					class="lg:hidden p-2 rounded-lg hover:bg-gray-100
                       transition-colors"
					onclick="toggleSidebar()"
				>
					<svg class="w-6 h-6 text-gray-600" ...><!-- Hamburger --></svg>
				</button>
				<h1 class="text-xl font-bold text-gray-900">Page Title</h1>
				<!-- User avatar / actions -->
			</header>

			<!-- Page Content -->
			<div class="p-6">
				<!-- Content here -->
			</div>
		</main>
	</div>
</body>
```

### Sidebar JavaScript — Toggle & Minimize

Tambahkan script berikut di setiap halaman atau di file terpisah:

```html
<script>
	function toggleSidebar() {
		const sidebar = document.getElementById('sidebar');
		const overlay = document.getElementById('sidebarOverlay');
		sidebar.classList.toggle('-translate-x-full');
		overlay.classList.toggle('hidden');
	}

	function minimizeSidebar() {
		const sidebar = document.getElementById('sidebar');
		const labels = document.querySelectorAll('.sidebar-label');
		const isMinimized = sidebar.classList.contains('w-16');

		if (isMinimized) {
			sidebar.classList.remove('w-16');
			sidebar.classList.add('w-64');
			labels.forEach((el) => el.classList.remove('hidden'));
		} else {
			sidebar.classList.remove('w-64');
			sidebar.classList.add('w-16');
			labels.forEach((el) => el.classList.add('hidden'));
		}
	}
</script>
```

### Breakpoints Responsif

| Breakpoint  | Lebar         | Behavior                                                |
| ----------- | ------------- | ------------------------------------------------------- |
| **Mobile**  | < 768px       | Sidebar hidden, muncul via hamburger menu + overlay     |
| **Tablet**  | 768px–1023px  | Sidebar hidden, muncul via hamburger                    |
| **Desktop** | ≥ 1024px (lg) | Sidebar visible, bisa di-minimize jadi icon-only (w-16) |

---

## Button Styles

### Primary Button (Aksi Utama)

```html
<button
	class="bg-[#063C73] text-white px-5 py-2.5 rounded-lg font-medium
               shadow-sm hover:bg-[#0A4F8F] hover:shadow-md
               active:scale-[0.98] transition-all duration-200"
>
	Simpan
</button>
```

### Secondary Button (Aksi Pendukung)

```html
<button
	class="bg-white text-[#063C73] px-5 py-2.5 rounded-lg font-medium
               border-2 border-[#063C73] hover:bg-[#EFF6FF]
               active:scale-[0.98] transition-all duration-200"
>
	Batal
</button>
```

### Success Button

```html
<button
	class="bg-[#677306] text-white px-5 py-2.5 rounded-lg font-medium
               shadow-sm hover:bg-[#7E8C0A] hover:shadow-md
               active:scale-[0.98] transition-all duration-200"
>
	Konfirmasi
</button>
```

### Danger Button (Hapus)

```html
<button
	class="bg-red-600 text-white px-5 py-2.5 rounded-lg font-medium
               shadow-sm hover:bg-red-700 hover:shadow-md
               active:scale-[0.98] transition-all duration-200"
>
	Hapus
</button>
```

### Ghost Button

```html
<button
	class="text-[#063C73] px-5 py-2.5 rounded-lg font-medium
               hover:bg-[#EFF6FF] active:scale-[0.98]
               transition-all duration-200"
>
	Lihat Detail
</button>
```

### Aturan Button

1. **Selalu** gunakan `transition-all duration-200` untuk animasi
2. **Selalu** gunakan `active:scale-[0.98]` untuk efek click
3. **Selalu** gunakan `hover:shadow-md` pada button filled
4. **Jangan** gunakan `bg-blue-500` atau `bg-blue-600` — gunakan `bg-[#063C73]`
5. Gunakan `rounded-lg` (8px), bukan `rounded` (4px)
6. Button ukuran: `px-5 py-2.5` (normal), `px-4 py-2 text-sm` (small)

---

## Card & Table

### Card

```html
<div
	class="bg-white rounded-xl shadow-sm border border-gray-100
            hover:shadow-md transition-shadow duration-300"
>
	<div class="p-5 border-b border-gray-100">
		<h3 class="text-base font-semibold text-gray-800">Card Title</h3>
	</div>
	<div class="p-5">
		<!-- Content -->
	</div>
</div>
```

### Stat Card (Dashboard)

```html
<div
	class="bg-white rounded-xl shadow-sm border border-gray-100 p-5
            hover:shadow-md transition-all duration-300
            hover:-translate-y-0.5"
>
	<div class="flex items-center justify-between">
		<div>
			<p class="text-sm text-gray-500 mb-1">Total Item</p>
			<h2 class="text-3xl font-extrabold text-gray-900" id="totalItem">0</h2>
		</div>
		<div class="w-12 h-12 rounded-xl bg-[#EFF6FF] flex items-center justify-center">
			<svg class="w-6 h-6 text-[#063C73]" ...><!-- Icon --></svg>
		</div>
	</div>
</div>
```

### Table

```html
<table class="w-full text-sm">
	<thead>
		<tr class="bg-[#063C73] text-white">
			<th class="p-3 text-left font-semibold text-sm">Nama</th>
			<th class="p-3 text-left font-semibold text-sm">Email</th>
			<th class="p-3 text-left font-semibold text-sm">Aksi</th>
		</tr>
	</thead>
	<tbody>
		<tr
			class="border-b border-gray-100 hover:bg-[#EFF6FF]/50
              transition-colors duration-150"
		>
			<td class="p-3 text-gray-700">Data</td>
		</tr>
	</tbody>
</table>
```

**Aturan Tabel:**

- Gunakan `bg-[#063C73] text-white` untuk thead (bukan `bg-gray-50`)
- Gunakan `hover:bg-[#EFF6FF]/50` untuk row hover
- Gunakan `border-b border-gray-100` untuk pemisah row
- Pada mobile, tambahkan `overflow-x-auto` wrapper

---

## Form Inputs

```html
<div>
	<label class="block text-sm font-medium text-gray-700 mb-1.5"> Nama Pemasok </label>
	<input
		type="text"
		class="w-full border border-gray-300 rounded-lg px-4 py-2.5
           text-sm text-gray-700
           focus:ring-2 focus:ring-[#063C73]/30 focus:border-[#063C73]
           placeholder:text-gray-400
           transition-all duration-200 outline-none"
		placeholder="Masukkan nama pemasok"
	/>
</div>
```

**Aturan Form:**

- **Focus ring**: `focus:ring-2 focus:ring-[#063C73]/30 focus:border-[#063C73]`
- **Jangan** gunakan `focus:ring-blue-500` — gunakan warna primary
- Padding: `px-4 py-2.5`
- Rounded: `rounded-lg`
- Tambahkan `transition-all duration-200` untuk animasi focus

---

## Toast Notifications

Update helper toast agar menggunakan warna brand:

```typescript
// src/helper/toast.ts
import Toastify from 'toastify-js';
import 'toastify-js/src/toastify.css';

export const showToast = (message: string, type: 'success' | 'error' = 'success') => {
	Toastify({
		text: message,
		duration: 3000,
		gravity: 'top',
		position: 'right',
		stopOnFocus: true,
		style: {
			// SUCCESS = secondary color (#677306), ERROR = danger (red)
			background:
				type === 'success'
					? 'linear-gradient(135deg, #677306, #7E8C0A)'
					: 'linear-gradient(135deg, #DC2626, #EF4444)',
			borderRadius: '12px',
			boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.15)',
			padding: '12px 20px',
			fontSize: '14px',
			fontFamily: 'Inter, sans-serif',
		},
	}).showToast();
};
```

---

## Badge & Status Indicator

### Success Badge (menggunakan secondary color)

```html
<span
	class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full
             text-xs font-medium bg-[#F3F4CC] text-[#4A5504]"
>
	<svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
		<path
			fill-rule="evenodd"
			d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
			clip-rule="evenodd"
		/>
	</svg>
	Selesai
</span>
```

### Other Badges

```html
<!-- Pending -->
<span
	class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium
             bg-amber-50 text-amber-700"
	>Pending</span
>

<!-- Error -->
<span
	class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium
             bg-red-50 text-red-700"
	>Gagal</span
>

<!-- Info -->
<span
	class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium
             bg-[#DBEAFE] text-[#063C73]"
	>Info</span
>
```

---

## Animasi & Micro-interactions

### Aturan Animasi Global

1. **Selalu** gunakan `transition-all duration-200` atau `duration-300`
2. **Card**: `hover:shadow-md hover:-translate-y-0.5 transition-all duration-300`
3. **Button**: `active:scale-[0.98] transition-all duration-200`
4. **Link sidebar**: `hover:bg-white/10 transition-all duration-200`
5. **Table row**: `hover:bg-[#EFF6FF]/50 transition-colors duration-150`

### CSS Animations (tambahkan di global.css)

```css
/* Fade in saat halaman load */
@keyframes fadeIn {
	from {
		opacity: 0;
		transform: translateY(10px);
	}
	to {
		opacity: 1;
		transform: translateY(0);
	}
}

/* Slide in dari kiri (untuk sidebar) */
@keyframes slideInLeft {
	from {
		transform: translateX(-100%);
	}
	to {
		transform: translateX(0);
	}
}

/* Fade in scale (untuk modal) */
@keyframes fadeInScale {
	from {
		opacity: 0;
		transform: scale(0.95);
	}
	to {
		opacity: 1;
		transform: scale(1);
	}
}

/* Utility classes */
.animate-fade-in {
	animation: fadeIn 0.4s ease-out forwards;
}

.animate-slide-in {
	animation: slideInLeft 0.3s ease-out forwards;
}

.animate-modal {
	animation: fadeInScale 0.2s ease-out forwards;
}

/* Staggered animation delay untuk card/stat */
.stagger-1 {
	animation-delay: 0.05s;
}
.stagger-2 {
	animation-delay: 0.1s;
}
.stagger-3 {
	animation-delay: 0.15s;
}
.stagger-4 {
	animation-delay: 0.2s;
}
```

---

## Modal / Dialog

```html
<div id="deleteModal" class="fixed inset-0 z-50 hidden items-center justify-center">
	<!-- Backdrop -->
	<div class="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>
	<!-- Modal Content -->
	<div
		class="relative bg-white rounded-2xl p-6 w-full max-w-sm mx-4
              shadow-2xl animate-modal"
	>
		<h2 class="text-lg font-bold text-gray-900 mb-2">Konfirmasi Hapus</h2>
		<p class="text-sm text-gray-500 mb-6">
			Apakah kamu yakin ingin menghapus data ini? Aksi ini tidak bisa dibatalkan.
		</p>
		<div class="flex justify-end gap-3">
			<button
				id="cancelDelete"
				class="px-5 py-2.5 rounded-lg border-2 border-gray-200
                     text-gray-700 font-medium hover:bg-gray-50
                     active:scale-[0.98] transition-all duration-200"
			>
				Batal
			</button>
			<button
				id="confirmDelete"
				class="px-5 py-2.5 rounded-lg bg-red-600 text-white font-medium
                     shadow-sm hover:bg-red-700 hover:shadow-md
                     active:scale-[0.98] transition-all duration-200"
			>
				Hapus
			</button>
		</div>
	</div>
</div>
```

---

## Hal yang DILARANG

1. **JANGAN** gunakan `bg-slate-800` untuk sidebar → gunakan `bg-gradient-to-b from-[#063C73] to-[#032347]`
2. **JANGAN** gunakan `bg-blue-500`, `bg-blue-600` untuk button → gunakan `bg-[#063C73]`
3. **JANGAN** gunakan `bg-green-500` untuk success → gunakan `bg-[#677306]`
4. **JANGAN** gunakan `rounded` (4px) → gunakan `rounded-lg` (8px) atau `rounded-xl` (12px)
5. **JANGAN** gunakan font default browser → selalu import dan gunakan **Inter**
6. **JANGAN** buat layout yang tidak responsif — selalu test mobile, tablet, desktop
7. **JANGAN** gunakan sidebar fixed-width tanpa kemampuan minimize
8. **JANGAN** lupa tambahkan `transition` pada elemen interaktif
9. **JANGAN** gunakan warna acak — selalu pakai palette yang sudah didefinisikan

---

## Checklist Sebelum Selesai

Sebelum menyelesaikan halaman baru, pastikan:

- [ ] Sidebar menggunakan gradient `from-[#063C73] to-[#032347]`
- [ ] Sidebar bisa di-minimize di desktop (w-64 ↔ w-16)
- [ ] Sidebar tersembunyi di mobile, muncul via hamburger + overlay
- [ ] Semua button menggunakan warna `#063C73` (bukan blue-500/600)
- [ ] Toast success menggunakan warna `#677306`
- [ ] Form focus menggunakan `focus:ring-[#063C73]/30 focus:border-[#063C73]`
- [ ] Font Inter ter-import dan digunakan
- [ ] Semua elemen interaktif punya `transition`
- [ ] Layout responsif: mobile, tablet, desktop
- [ ] Animasi fade-in ditambahkan pada card/content
- [ ] Table header menggunakan `bg-[#063C73] text-white`
