import { showErrorToast } from '../helper/toast';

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
			console.log(responseData);
			let rows = '';
			responseData.forEach((i: any) => {
				rows += `
        <tr class="border-t">
          <td class="p-3">${i.name}</td>
          <td class="p-3">${i.stock}</td>
          <td class="p-3">${rupiah(i.price)}</td>
          <td class="p-3">
            <a href="edit-item.html?id=${i.id}" class="text-blue-600 hover:underline">Edit</a>
          </td>
		  <td class="p-3">
            <button class="btn-delete text-red-600 hover:underline" data-id="${i.id}">Hapus</button>
          </td>
        </tr>
                     `;
			});

			$('#tableBody').html(rows);
		},
		error: function (xhr) {
			const message = xhr.responseJSON?.message || 'Gagal memuat supplier';
			showErrorToast(message);
			return [];
		},
	});
}

$(document).ready(function () {
	render();

	if (!localStorage.getItem('token')) {
		window.location.href = '/index.html';
	}
});
