import { authMiddleware, isAdmin } from '../helper/middleware';
import $ from 'jquery';
import { showErrorToast, showSuccessToast } from '../helper/toast';

$(document).ready(function () {
	authMiddleware();
	if (!isAdmin()) {
		$('a[href="user.html"]').remove();
	}
	if (!localStorage.getItem('token')) {
		window.location.href = '/index.html';
	}

	$('#add-user-form').on('submit', function (e) {
		e.preventDefault();

		const usernameVal = $('input[name=username]').val();
		const formData = {
			username: usernameVal,
			user_name: usernameVal,
			password: $('input[name=password]').val(),
			role: $('select[name=role]').val(),
		};

		$('#error').addClass('hidden');

		$.ajax({
			url: `${import.meta.env.VITE_PUBLIC_BE_API}/user`,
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
				showSuccessToast('User berhasil ditambahkan');
				($('#add-user-form')[0] as HTMLFormElement).reset();
				setTimeout(() => {
					window.location.href = 'user.html';
				}, 1500);
			},
			error: function (xhr) {
				const message = xhr.responseJSON?.message || 'Gagal menambahkan user';
				showErrorToast(message);
				$('#error').text(message).removeClass('hidden');
			},
			complete: function () {
				$('button[type=submit]').text('Simpan').prop('disabled', false);
			},
		});
	});
});
