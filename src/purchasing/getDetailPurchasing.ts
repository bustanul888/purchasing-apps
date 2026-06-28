import { authMiddleware, isAdmin } from '../helper/middleware';
import $ from 'jquery';
import { showErrorToast } from '../helper/toast';
import Helper from '../helper/format';

function rupiah(n: number) {
	return 'Rp ' + n.toLocaleString('id-ID');
}

function renderDetail(purchasingId: string) {
	$.ajax({
		url: `${import.meta.env.VITE_PUBLIC_BE_API}/purchasing/detail/${purchasingId}`,
		method: 'GET',
		headers: {
			Authorization: 'Bearer ' + localStorage.getItem('token'),
		},
		success: function (responseData: any[]) {
			console.log('Detail Purchasing Response:', responseData);
			let rows = '';
			let grandTotal = 0;

			// Handle both if the response is directly the array or an object containing the array
			const itemsList = Array.isArray(responseData)
				? responseData
				: (responseData as any).items || [];

			itemsList.forEach((i: any, index: number) => {
				const subTotal = i.sub_total || i.subtotal || i.quantity * (i.item?.price || 0);
				grandTotal += subTotal;

				rows += `
				<tr class="border-b border-gray-100 hover:bg-[#EFF6FF]/50 transition-colors duration-150">
					<td class="p-3 text-gray-700">${index + 1}</td>
					<td class="p-3 text-gray-700 font-medium">${i.item?.name || 'Tidak diketahui'}</td>
					<td class="p-3 text-gray-700">${i.quantity}</td>
					<td class="p-3 text-gray-700 font-semibold">${rupiah(subTotal)}</td>
				</tr>
				`;
			});

			$('#tableBody').html(rows);
			$('#grandTotal').text(rupiah(grandTotal));
		},
		error: function (xhr) {
			const message = xhr.responseJSON?.message || 'Gagal memuat detail purchasing';
			showErrorToast(message);
		},
	});
}

$(document).ready(function () {
	authMiddleware();
	if (!isAdmin()) {
		$('a[href="user.html"]').remove();
	}
	if (!localStorage.getItem('token')) {
		window.location.href = '/index.html';
	}

	const urlParams = new URLSearchParams(window.location.search);
	const purchasingId = urlParams.get('id');

	if (!purchasingId) {
		showErrorToast('ID Purchasing tidak ditemukan');
		setTimeout(() => {
			window.location.href = 'purchasing.html';
		}, 1500);
		return;
	}

	$('#purchasingIdText').text(purchasingId);
	renderDetail(purchasingId);
});
