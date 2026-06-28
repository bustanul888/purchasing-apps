import { authMiddleware, isAdmin } from '../helper/middleware';
import $ from 'jquery';
import { showErrorToast, showSuccessToast } from '../helper/toast';
import { fetchItem } from './fetchItemById';

$(document).ready(function () {
	authMiddleware();
	if (!isAdmin()) {
		$('a[href="user.html"]').remove();
	}
	if (!localStorage.getItem('token')) {
		window.location.href = '/index.html';
	}

	const urlParams = new URLSearchParams(window.location.search);
	const itemId = urlParams.get('id');

	if (!itemId) {
		showErrorToast('ID Item tidak ditemukan');
		setTimeout(() => {
			window.location.href = 'item.html';
		}, 1500);
		return;
	}

	// Fetch data by ID and instantly reset/populate form values
	fetchItem(itemId, (item) => {
		$('#nameItem').val(item.name);
		$('#stock').val(item.stock);
		$('#price').val(item.price);
	});

	$('#post-item').on('submit', function (e) {
		e.preventDefault();

		const data = {
			name: $('#nameItem').val() ?? '',
			stock: Number($('#stock').val()) ?? 0,
			price: Number($('#price').val()) ?? 0,
		};

		$.ajax({
			url: `${import.meta.env.VITE_PUBLIC_BE_API || import.meta.env.PUBLIC_BE_API}/item/${itemId}`,
			method: 'PUT',
			contentType: 'application/json',
			headers: {
				Authorization: 'Bearer ' + localStorage.getItem('token'),
			},
			data: JSON.stringify(data),
			beforeSend: function () {
				$('button[type=submit]').text('Loading...').prop('disabled', true);
			},
			success: function () {
				showSuccessToast('Item berhasil diperbarui');
				setTimeout(() => {
					window.location.href = 'item.html';
				}, 1500);
			},
			error: function (xhr) {
				const message = xhr.responseJSON?.message || 'Gagal memperbarui item';
				showErrorToast(message);
			},
			complete: function () {
				$('button[type=submit]').text('Simpan').prop('disabled', false);
			},
		});
	});
});
