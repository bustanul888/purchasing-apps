import $ from 'jquery';
import { showErrorToast } from './helper/toast';
import { authMiddleware, isAdmin } from './helper/middleware';

function rupiah(n: number) {
	return 'Rp ' + n.toLocaleString('id-ID');
}

function render(startDate?: string, endDate?: string) {
	const queryParams: any = {};
	if (startDate) {
		queryParams.startDate = startDate;
		queryParams.start_date = startDate;
		queryParams.from = startDate;
	}
	if (endDate) {
		queryParams.endDate = endDate;
		queryParams.end_date = endDate;
		queryParams.to = endDate;
	}

	$.ajax({
		url: `${import.meta.env.VITE_PUBLIC_BE_API}/purchasing/dashboard`,
		method: 'GET',
		data: queryParams,
		headers: {
			Authorization: 'Bearer ' + localStorage.getItem('token'),
		},
		success: function (responseData: any) {
			console.log("Dashboard API Response:", responseData);
			
			const purchasingList = responseData.purchasing || [];
			let rows = '';
			
			purchasingList.forEach((i: any) => {
				const itemName = i.name || 'Tidak diketahui';
				const qty = i.stock || 0;
				const price = i.price || 0;
				const grandTotal = i.grand_total || 0;

				rows += `
				<tr class="border-b border-gray-100 hover:bg-[#EFF6FF]/50 transition-colors duration-150">
					<td class="p-3 text-gray-700 font-medium">${itemName}</td>
					<td class="p-3 text-gray-700">${qty}</td>
					<td class="p-3 text-gray-700">${rupiah(price)}</td>
					<td class="p-3 text-gray-700 font-semibold">${rupiah(grandTotal)}</td>
				</tr>
				`;
			});

			$('#tableBody').html(rows);
			
			// Map specific stats keys
			$('#totalItem').text(responseData.total_item || 0);
			$('#totalStock').text(responseData.total_stock || 0);
			$('#totalValue').text(rupiah(responseData.total_purchasing || 0));
		},
		error: function (xhr) {
			const message = xhr.responseJSON?.message || 'Gagal memuat data dashboard';
			showErrorToast(message);
		},
	});
}

$(document).ready(function () {
	authMiddleware();
	
	if (!isAdmin()) {
		$('a[href="user.html"]').remove();
	}

	render();

	$('#btnFilter').on('click', function () {
		const start = $('#startDate').val() as string;
		const end = $('#endDate').val() as string;
		render(start, end);
	});

	$('#btnReset').on('click', function () {
		$('#startDate').val('');
		$('#endDate').val('');
		render();
	});
});
