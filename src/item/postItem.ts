import { authMiddleware, isAdmin } from '../helper/middleware';
import { showErrorToast, showSuccessToast } from '../helper/toast';

$(document).ready(function () {
	authMiddleware();
	if (!isAdmin()) {
		$('a[href="user.html"]').remove();
	}
	$('#post-item').on('submit', function (e) {
		e.preventDefault();

		const formData = {
			name: $('input[name=name]').val() as string,
			stock: Number($('input[name=stock]').val()),
			price: Number($('input[name=price]').val()),
		};

		$('#error').addClass('hidden');

		console.log(formData);
		$.ajax({
			url: `${import.meta.env.VITE_PUBLIC_BE_API}/item`,
			method: 'POST',
			contentType: 'application/json',
			headers: {
				Authorization: 'Bearer ' + localStorage.getItem('token'),
			},
			data: JSON.stringify(formData),
			beforeSend: function () {
				$('button[type=submit]').text('Loading...').prop('disabled', true);
			},
			success: function () {
				showSuccessToast('Item berhasil ditambahkan');
				($('#post-item')[0] as HTMLFormElement).reset();
			},
			error: function (xhr) {
				const message = xhr.responseJSON?.message || 'Gagal menambahkan item';
				showErrorToast(message);
				$('#error').text(message).removeClass('hidden');
			},
		});
	});
});
