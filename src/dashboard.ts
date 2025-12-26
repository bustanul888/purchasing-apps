import { showErrorToast } from './helper/toast';

function rupiah(n: number) {
	return 'Rp ' + n.toLocaleString('id-ID');
}

function render() {
	let data: any = {};
	$.ajax({
		url: `${import.meta.env.VITE_PUBLIC_BE_API}/purchasing/dashboard`,
		method: 'GET',
		headers: {
			Authorization: 'Bearer ' + localStorage.getItem('token'),
		},
		success: function (responseData: any) {
			console.log(responseData);
			data = responseData;
			let rows = '';
			data.purchasing.forEach((i: any) => {
				rows += `
        <tr class="border-t">
          <td class="p-3">${i.nama}</td>
          <td class="p-3">${i.qty}</td>
          <td class="p-3">${rupiah(i.price)}</td>
          <td class="p-3 font-semibold">${rupiah(i.grand_total)}</td>
        </tr>
      `;
			});

			$('#tableBody').html(rows);
			$('#totalItem').text(responseData.total_item);
			$('#totalStock').text(responseData.total_stock);
			$('#totalValue').text(rupiah(data.purchasing));
		},
		error: function (xhr) {
			const message = xhr.responseJSON?.message || 'Gagal memuat data dashboard';
			showErrorToast(message);
			return [];
		},
	});
}

$(document).ready(function () {
	render();
	const token = localStorage.getItem('token');
	if (!token) {
		window.location.href = '/index.html';
	}
});
