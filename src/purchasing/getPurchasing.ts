import $ from 'jquery';
import Helper from '../helper/format';
import { showErrorToast, showSuccessToast } from '../helper/toast';
import { authMiddleware, isAdmin } from '../helper/middleware';

function rupiah(n: number) {
	return 'Rp ' + n.toLocaleString('id-ID');
}

function render() {
	let data: any[] = [];
	$.ajax({
		url: `${import.meta.env.VITE_PUBLIC_BE_API}/purchasing`,
		method: 'GET',
		headers: {
			Authorization: 'Bearer ' + localStorage.getItem('token'),
		},
		success: function (responseData: any[]) {
			console.log("Purchasing list loaded:", responseData);
			data = responseData;

			let totalItem = data.length;
			let totalStock = 0;
			let totalValue = 0;
			let rows = '';

			data.forEach((i: any) => {
				rows += `
				<tr class="border-b border-gray-100 hover:bg-[#EFF6FF]/50 transition-colors duration-150">
					<td class="p-3 text-gray-700">${Helper.timeHandler(i.date)}</td>
					<td class="p-3 text-gray-700">${i.supplier.name}</td>
					<td class="p-3 text-gray-700">${i.user.user_name}</td>
					<td class="p-3 text-gray-700 font-semibold">${rupiah(i.Total)}</td>
					<td class="p-3">
						<a href="detail-purchasing.html?id=${i.id}" class="text-blue-600 hover:text-blue-800">Detail</a>
					</td>
					${isAdmin() ? `
					<td class="p-3">
						<button class="btn-delete text-red-600 hover:underline" data-id="${i.id}">Hapus</button>
					</td>
					` : ''}
				</tr>
				`;
			});

			$('#tableBody').html(rows);
			$('#totalItem').text(totalItem);
			$('#totalStock').text(totalStock);
			$('#totalValue').text(rupiah(totalValue));
		},
		error: function (xhr) {
			const message = xhr.responseJSON?.message || 'Gagal memuat purchasing';
			showErrorToast(message);
		},
	});
}

$(document).ready(function () {
	authMiddleware();

	if (!isAdmin()) {
		$('th:contains("Delete"), th:contains("Hapus")').remove();
		$('a[href="user.html"]').remove();
	}

	render();

	let deleteId: string | null = null;

	// Open delete modal
	$(document).on('click', '.btn-delete', function () {
		deleteId = $(this).attr('data-id') || null;
		if (deleteId) {
			$('#deleteModal').removeClass('hidden').addClass('flex');
		}
	});

	// Close delete modal
	$('#cancelDelete').on('click', function () {
		$('#deleteModal').addClass('hidden').removeClass('flex');
		deleteId = null;
	});

	// Perform delete request
	$('#confirmDelete').on('click', function () {
		if (!deleteId) return;

		$.ajax({
			url: `${import.meta.env.VITE_PUBLIC_BE_API}/purchasing/${deleteId}`,
			method: 'DELETE',
			headers: {
				Authorization: 'Bearer ' + localStorage.getItem('token'),
			},
			success: function () {
				showSuccessToast('Transaksi pembelian berhasil dihapus');
				render();
			},
			error: function (xhr) {
				const message = xhr.responseJSON?.message || 'Gagal menghapus transaksi pembelian';
				showErrorToast(message);
			},
			complete: function () {
				$('#deleteModal').addClass('hidden').removeClass('flex');
				deleteId = null;
			}
		});
	});
});
