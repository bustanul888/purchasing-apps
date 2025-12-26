import Helper from '../helper/format';
import { showErrorToast } from '../helper/toast';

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
			console.log(responseData);
			data = responseData;

			let totalItem = data.length;
			let totalStock = 0;
			let totalValue = 0;
			let rows = '';

			data.forEach((i: any) => {
				rows += `
        <tr class="border-t">
          <td class="p-3">${Helper.timeHandler(i.date)}</td>
          <td class="p-3">${i.name}</td>
          <td class="p-3">${i.supplier.name}</td>
          <td class="p-3">${i.user.user_name}</td>
          <td class="p-3 font-semibold">${rupiah(i.Total)}</td>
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
