import { authMiddleware, isAdmin } from '../helper/middleware';
import $ from 'jquery';
import { showErrorToast, showSuccessToast } from '../helper/toast';
import { fetchUser } from './fetchUserById';

$(document).ready(function () {
	authMiddleware();
	if (!isAdmin()) {
		$('a[href="user.html"]').remove();
	}
	if (!localStorage.getItem('token')) {
		window.location.href = '/index.html';
	}

	const urlParams = new URLSearchParams(window.location.search);
	const userId = urlParams.get('id');

	if (!userId) {
		showErrorToast('ID User tidak ditemukan');
		setTimeout(() => {
			window.location.href = 'user.html';
		}, 1500);
		return;
	}

	// Fetch existing data
	fetchUser(userId, (user) => {
		$('#username').val(user.username);
		$('#role').val(user.role);
	});

	$('#edit-user-form').on('submit', function (e) {
		e.preventDefault();

		const usernameVal = $('#username').val();
		const passwordVal = $('#password').val();
		const formData: any = {
			user_name: usernameVal,
			role: $('#role').val(),
		};
		if (passwordVal) {
			formData.new_password = passwordVal;
		}

		$('#error').addClass('hidden');
		console.log(formData);

		$.ajax({
			url: `${import.meta.env.VITE_PUBLIC_BE_API}/user/${userId}`,
			method: 'PUT',
			contentType: 'application/json',
			headers: {
				Authorization: 'Bearer ' + localStorage.getItem('token'),
			},
			data: JSON.stringify(formData),
			beforeSend: function () {
				$('button[type=submit]').text('Loading...').prop('disabled', true);
			},
			success: function () {
				showSuccessToast('User berhasil diperbarui');
				setTimeout(() => {
					window.location.href = 'user.html';
				}, 1500);
			},
			error: function (xhr) {
				const message = xhr.responseJSON?.message || 'Gagal memperbarui user';
				showErrorToast(message);
				$('#error').text(message).removeClass('hidden');
			},
			complete: function () {
				$('button[type=submit]').text('Simpan').prop('disabled', false);
			},
		});
	});
});
