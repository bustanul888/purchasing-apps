import $ from 'jquery';
import { showErrorToast, showSuccessToast } from '../helper/toast';
import { authMiddleware, isAdmin } from '../helper/middleware';

function rupiah(number: number) {
	return 'Rp ' + number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

function render() {
	$.ajax({
		url: `${import.meta.env.VITE_PUBLIC_BE_API}/item`,
		method: 'GET',
		headers: {
			Authorization: 'Bearer ' + localStorage.getItem('token'),
		},
		success: function (responseData: any[]) {
			console.log("Items loaded:", responseData);
			let rows = '';
			responseData.forEach((i: any) => {
				rows += `
				<tr class="border-b border-gray-100 hover:bg-[#EFF6FF]/50 transition-colors duration-150">
					<td class="p-3 text-gray-700 font-medium">${i.name}</td>
					<td class="p-3 text-gray-700">${i.stock}</td>
					<td class="p-3 text-gray-700">${rupiah(i.price)}</td>
					${isAdmin() ? `
					<td class="p-3">
						<a href="edit-item.html?id=${i.id}" class="text-blue-600 hover:underline">Edit</a>
					</td>
					<td class="p-3">
						<button class="btn-delete text-red-600 hover:underline" data-id="${i.id}">Hapus</button>
					</td>
					` : ''}
				</tr>
				`;
			});

			$('#tableBody').html(rows);
		},
		error: function (xhr) {
			const message = xhr.responseJSON?.message || 'Gagal memuat item barang';
			showErrorToast(message);
		},
	});
}

$(document).ready(function () {
	authMiddleware();

	if (!isAdmin()) {
		$('th:contains("Update"), th:contains("Delete"), th:contains("Edit"), th:contains("Hapus")').remove();
		$('a[href="add-item.html"]').remove();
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
			url: `${import.meta.env.VITE_PUBLIC_BE_API}/item/${deleteId}`,
			method: 'DELETE',
			headers: {
				Authorization: 'Bearer ' + localStorage.getItem('token'),
			},
			success: function () {
				showSuccessToast('Item berhasil dihapus');
				render();
			},
			error: function (xhr) {
				const message = xhr.responseJSON?.message || 'Gagal menghapus item barang';
				showErrorToast(message);
			},
			complete: function () {
				$('#deleteModal').addClass('hidden').removeClass('flex');
				deleteId = null;
			}
		});
	});
});
