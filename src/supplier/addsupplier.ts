import { authMiddleware, isAdmin } from '../helper/middleware';
import { showErrorToast, showSuccessToast } from '../helper/toast';

$(document).ready(function () {
	authMiddleware();
	if (!isAdmin()) {
		$('a[href="user.html"]').remove();
	}
	$('#add-supplier').on('submit', function (e) {
		e.preventDefault();

		const formData = {
			name: $('input[name=name]').val(),
			email: $('input[name=email]').val(),
			address: $('input[name=address]').val(),
		};

		$('#error').addClass('hidden');

		$.ajax({
			url: `${import.meta.env.VITE_PUBLIC_BE_API}/supplier`,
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
				showSuccessToast('Supplier berhasil ditambahkan');
				($('#addSupplier')[0] as HTMLFormElement).reset();
			},
			error: function (xhr) {
				const message = xhr.responseJSON?.message || 'Gagal menambahkan supplier';
				showErrorToast(message);
				$('#error').text(message).removeClass('hidden');
			},
		});
	});
});
