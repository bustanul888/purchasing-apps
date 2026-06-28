import $ from 'jquery';
import { authMiddleware, isAdmin } from '../helper/middleware';
import { clearItems } from '../helper/localstorage';
import { showErrorToast, showSuccessToast } from '../helper/toast';

interface PurchasingItem {
	item_id: string;
	quantity: number;
}

interface PurchasingPayload {
	supplier_id: string;
	items: PurchasingItem[];
}

export function postPurchasing(req: PurchasingPayload): void {
	const supplierId = req.supplier_id;
	const items = req.items;

	if (!supplierId || items.length === 0) {
		showErrorToast('Supplier & item wajib diisi');
		return;
	}

	const payload = {
		supplier_id: supplierId,
		purchasing_detail: items,
	};

	console.log('KIRIM KE SERVER:', payload);

	$.ajax({
		url: `${import.meta.env.VITE_PUBLIC_BE_API}/purchasing`,
		method: 'POST',
		contentType: 'application/json',
		headers: {
			Authorization: 'Bearer ' + localStorage.getItem('token'),
		},
		data: JSON.stringify(payload),
		success: function () {
			showSuccessToast('Purchasing berhasil');
			clearItems();
			setTimeout(() => {
				window.location.href = 'purchasing.html';
			}, 1500);
		},
		error: function (xhr) {
			const message = xhr.responseJSON?.message || 'Gagal menyimpan purchasing';
			showErrorToast(message);
		},
	});
}

let cart: Array<{ item_id: string; item_name: string; qty: number; price: number; total: number }> = [];

function rupiah(n: number): string {
	return 'Rp ' + n.toLocaleString('id-ID');
}

function hitungTotal() {
	const qty = Number($('#qty').val());
	const price = Number($('#price').val());
	const total = qty * price;
	$('#total').val(total ? rupiah(total) : '');
}

$('#qty, #price').on('input', hitungTotal);

function renderCart() {
	let rows = '';
	let total = 0;

	cart.forEach((item, index) => {
		total += item.total;

		rows += `
        <tr class="border-b border-gray-100 hover:bg-[#EFF6FF]/50 transition-colors duration-150">
          <td class="p-3 text-gray-700">${item.item_name}</td>
          <td class="p-3 text-right text-gray-700">${item.qty}</td>
          <td class="p-3 text-right text-gray-700 font-semibold">${rupiah(item.total)}</td>
          <td class="p-3 text-center">
            <button
              class="text-red-600 hover:underline text-xs btn-remove font-medium"
              data-index="${index}">
              Hapus
            </button>
          </td>
        </tr>
      `;
	});

	$('#cartBody').html(rows);
	$('#grandTotal').text(rupiah(total));
}

// Binds to click event of the add button instead of form submit event
$('#add-purchasing').on('click', function (e) {
	e.preventDefault();

	const itemId = $('#item').val()?.toString();
	const itemName = $('#item option:selected').text();
	const qty = Number($('#qty').val());
	const price = Number($('#price').val());

	if (!itemId || qty <= 0 || price <= 0) {
		showErrorToast('Lengkapi data item (Item, Qty, dan Harga harus valid)');
		return;
	}

	cart.push({
		item_id: itemId,
		item_name: itemName,
		qty,
		price,
		total: qty * price,
	});

	renderCart();
	
	// Reset item inputs for adding next item
	$('#item').val('');
	$('#qty').val('');
	$('#price').val('');
	$('#total').val('');
});

$(document).on('click', '.btn-remove', function () {
	const index = $(this).data('index');
	cart.splice(index, 1);
	renderCart();
});

$('#submitPurchasing').on('click', function () {
	const supplierVal = $('#supplier').val();
	if (!supplierVal) {
		showErrorToast('Pilih supplier terlebih dahulu');
		return;
	}

	if (cart.length === 0) {
		showErrorToast('Keranjang masih kosong');
		return;
	}

	const payload = {
		supplier_id: supplierVal.toString(),
		items: cart.map((item) => ({
			item_id: item.item_id,
			quantity: item.qty,
		})),
	};
	
	postPurchasing(payload);
	console.log('Payload final:', payload);

	cart = [];
	renderCart();
});

function render() {
	$.ajax({
		url: `${import.meta.env.VITE_PUBLIC_BE_API}/supplier`,
		method: 'GET',
		headers: {
			Authorization: 'Bearer ' + localStorage.getItem('token'),
		},
		success: function (responseData: any[]) {
			let select: string[] = [];
			select.push('<option value="">-- Pilih Supplier --</option>');
			responseData.forEach((i: any) => {
				select.push(`<option value="${i.id}">${i.name}</option>`);
			});

			$('#supplier').html(select.join(''));
		},
		error: function (xhr) {
			const message = xhr.responseJSON?.message || 'Gagal memuat supplier';
			showErrorToast(message);
		},
	});
}

function renderItem() {
	$.ajax({
		url: `${import.meta.env.VITE_PUBLIC_BE_API}/item`,
		method: 'GET',
		headers: {
			Authorization: 'Bearer ' + localStorage.getItem('token'),
		},
		success: function (responseData: any[]) {
			let select: string[] = [];
			select.push('<option value="">-- Pilih Item --</option>');
			responseData.forEach((i: any) => {
				select.push(`<option value="${i.id}">${i.name}</option>`);
			});

			$('#item').html(select.join(''));
		},
		error: function (xhr) {
			const message = xhr.responseJSON?.message || 'Gagal memuat item';
			showErrorToast(message);
		},
	});
}

function fetchItem(id: string): Promise<any | null> {
	return new Promise((resolve) => {
		$.ajax({
			url: `${import.meta.env.VITE_PUBLIC_BE_API}/item/${id}`,
			method: 'GET',
			headers: { Authorization: 'Bearer ' + localStorage.getItem('token') },
			success: function (data) {
				resolve({
					id: data.id,
					name: data.name,
					stock: data.stock,
					price: data.price,
				});
			},
			error: function () {
				resolve(null);
			},
		});
	});
}

$(document).ready(function () {
	authMiddleware();
	if (!isAdmin()) {
		$('a[href="user.html"]').remove();
	}
	render();
	renderItem();
	
	$('#item').on('change', async function () {
		const itemId = $(this).val();
		if (itemId) {
			const item = await fetchItem(itemId.toString());
			$('#price').val(item ? item.price : '');
			hitungTotal();
		} else {
			$('#price').val('');
			hitungTotal();
		}
	});
});
