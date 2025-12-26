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
		},
		error: function () {
			showErrorToast('Gagal menyimpan purchasing');
		},
	});
}

let cart: Array<{ item_id: string; item_name: string; qty: number; price: number; total: number }> =
	[];
function rupiah(n: number): string {
	return 'Rp ' + n.toLocaleString('id-ID');
}
$('#item').on('change', function () {
	const price = $(this).find(':selected').data('price');
	if (price) {
		$('#price').val(price);
		hitungTotal();
	}
});
$('#qty, #price').on('input', hitungTotal);
function hitungTotal() {
	const qty = Number($('#qty').val());
	const price = Number($('#price').val());
	const total = qty * price;
	$('#total').val(total ? rupiah(total) : '');
}

function renderCart() {
	let rows = '';
	let total = 0;

	cart.forEach((item, index) => {
		total += item.total;

		rows += `
        <tr class="border-t">
          <td class="p-2">${item.item_name}</td>
          <td class="p-2 text-right">${item.qty}</td>
          <td class="p-2 text-right">${rupiah(item.total)}</td>
          <td class="p-2 text-right">
            <button
              class="text-red-600 text-xs btn-remove"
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

$('#purchasingForm').on('submit', function (e) {
	e.preventDefault();

	const itemId = $('#item').val()?.toString();
	const itemName = $('#item option:selected').text();
	const qty = Number($('#qty').val());
	const price = Number($('#price').val());

	if (!itemId || qty <= 0 || price <= 0) {
		alert('Lengkapi data item');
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
	$('#total').val('');
});

$(document).on('click', '.btn-remove', function () {
	const index = $(this).data('index');
	cart.splice(index, 1);
	renderCart();
});

$('#submitPurchasing').on('click', function () {
	if (cart.length === 0) {
		alert('Keranjang masih kosong');
		return;
	}

	const payload = {
		supplier_id: $('#supplier').val()!.toString(),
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
	let data: any[] = [];
	console.log('Rendering supplier dropdown', data);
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
				select.push(`
<option value="${i.id}">${i.name}</option>
			     `);
			});

			$('#supplier').html(select.join(''));
		},
		error: function (xhr) {
			const message = xhr.responseJSON?.message || 'Gagal memuat supplier';
			showErrorToast(message);
			return [];
		},
	});
}

function renderItem() {
	let data: any[] = [];
	console.log('Rendering item dropdown', data);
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
				select.push(`
<option value="${i.id}">${i.name}</option>
			     `);
			});

			$('#item').html(select.join(''));
		},
		error: function (xhr) {
			const message = xhr.responseJSON?.message || 'Gagal memuat item';
			showErrorToast(message);
			return [];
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
	render();
	renderItem();
	$('#item').on('change', async function () {
		const itemId = $(this).val();
		if (itemId) {
			const item = await fetchItem(itemId.toString());
			$('#price').val(item ? item.price : '');
		} else {
			$('#price').val('');
		}
	});
});
