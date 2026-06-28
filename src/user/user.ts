import { authMiddleware, isAdmin } from '../helper/middleware';
import $ from 'jquery';
import { showErrorToast, showSuccessToast } from '../helper/toast';

function render() {
	$.ajax({
		url: `${import.meta.env.VITE_PUBLIC_BE_API}/user`,
		method: 'GET',
		headers: {
			Authorization: 'Bearer ' + localStorage.getItem('token'),
		},
		success: function (responseData: any[]) {
			let rows = '';
			responseData.forEach((i: any, index: number) => {
				rows += `
				<tr class="border-b border-gray-100 hover:bg-[#EFF6FF]/50 transition-colors duration-150">
					<td class="p-3 text-gray-700">${index + 1}</td>
					<td class="p-3 text-gray-700 font-medium">${i.username || i.user_name}</td>
					<td class="p-3 text-gray-700">
						<span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-[#DBEAFE] text-[#063C73]">
							${i.role}
						</span>
					</td>
					<td class="p-3">
						<a href="edit-user.html?id=${i.id}" class="text-blue-600 hover:underline">Edit</a>
					</td>
					<td class="p-3">
						<button class="btn-delete text-red-600 hover:underline" data-id="${i.id}">Hapus</button>
					</td>
				</tr>`;
			});

			$('#tableBody').html(rows);
		},
		error: function (xhr) {
			const message = xhr.responseJSON?.message || 'Gagal memuat data user';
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
	render();

	let deleteId: string | null = null;

	$(document).on('click', '.btn-delete', function () {
		deleteId = $(this).attr('data-id') || null;
		if (deleteId) {
			$('#deleteModal').removeClass('hidden').addClass('flex');
		}
	});

	$('#cancelDelete').on('click', function () {
		$('#deleteModal').addClass('hidden').removeClass('flex');
		deleteId = null;
	});

	$('#confirmDelete').on('click', function () {
		if (!deleteId) return;

		$.ajax({
			url: `${import.meta.env.VITE_PUBLIC_BE_API}/users/${deleteId}`,
			method: 'DELETE',
			headers: {
				Authorization: 'Bearer ' + localStorage.getItem('token'),
			},
			success: function () {
				showSuccessToast('User berhasil dihapus');
				render();
			},
			error: function (xhr) {
				const message = xhr.responseJSON?.message || 'Gagal menghapus user';
				showErrorToast(message);
			},
			complete: function () {
				$('#deleteModal').addClass('hidden').removeClass('flex');
				deleteId = null;
			},
		});
	});
});
