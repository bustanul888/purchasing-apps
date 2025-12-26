import { showErrorToast } from '../helper/toast';

function render() {
	let data: any[] = [];
	$.ajax({
		url: `${import.meta.env.VITE_PUBLIC_BE_API}/supplier`,
		method: 'GET',
		headers: {
			Authorization: 'Bearer ' + localStorage.getItem('token'),
		},
		success: function (responseData: any[]) {
			console.log(responseData);
			data = responseData;
			let rows = '';
			data.forEach((i: any) => {
				rows += `
			<tr class="border-t">
			<td class="p-3">${i.name}</td>
	         <td class="p-3">${i.address}</td>
	         <td class="p-3">${i.email}</td>
	         <td class="p-3">
	           <a href="edit-supplier.html?id=${i.id}" class="text-blue-600 hover:underline">Edit</a>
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
