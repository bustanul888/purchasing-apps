import { showErrorToast, showSuccessToast } from '../helper/toast';
import { fetchItem } from './fetchItemById';

const path = window.location.pathname.split('/');
const itemId = path[path.length - 2];
function updateItem() {
	const item = fetchItem(itemId);

	if (item) {
		$('#item-name').val(item.name);
		$('#item-stock').val(item.stock);
		$('#item-price').val(item.price);
	}
	const data = {
		name: $('#item-name').val() ?? '',
		stock: Number($('#item-stock').val()) ?? 0,
		price: Number($('#item-price').val()) ?? 0,
	};
	$.ajax({
		url: import.meta.env.PUBLIC_BE_API + '/item/' + itemId,
		method: 'PUT',
		contentType: 'application/json',
		headers: {
			Authorization: 'Bearer ' + localStorage.getItem('token'),
		},
		data: JSON.stringify({
			...data,
		}),
		beforeSend: function () {
			$('button[type=submit]').text('Loading...').prop('disabled', true);
		},

		success: function () {
			showSuccessToast('Item berhasil diperbarui');
			$('button[type=submit]').text('Simpan').prop('disabled', false);
		},
		error: function (xhr) {
			const message = xhr.responseJSON?.message || 'Gagal memperbarui item';
			showErrorToast(message);
		},
		complete: function () {
			$('button[type=submit]').text('Simpan').prop('disabled', false);
		},
	});

	console.log('Updating item with ID:', itemId);
}

$(document).ready(function () {
	updateItem();
});
