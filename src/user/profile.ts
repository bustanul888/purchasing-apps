import { authMiddleware, isAdmin } from '../helper/middleware';
import $ from 'jquery';
import { showErrorToast, showSuccessToast } from '../helper/toast';

function loadProfile() {
	$.ajax({
		url: `${import.meta.env.VITE_PUBLIC_BE_API}/user/my-profile`,
		method: 'GET',
		headers: {
			Authorization: 'Bearer ' + localStorage.getItem('token'),
		},
		success: function (data) {
			$('#username').val(data.username || data.user_name || '');
			$('#role').val(data.role || '');
		},
		error: function (xhr) {
			const message = xhr.responseJSON?.message || 'Gagal memuat profil pengguna';
			showErrorToast(message);
		},
	});
}

$(document).ready(function () {
	authMiddleware();
	if (!isAdmin()) {
		$('a[href="user.html"]').remove();
	}
	if (!localStorage.getItem('token')) {
		window.location.href = '/index.html';
	}

	loadProfile();

	$('#profile-form').on('submit', function (e) {
		e.preventDefault();

		const usernameVal = $('#username').val();
		const oldPasswordVal = $('#old_password').val();
		const newPasswordVal = $('#new_password').val();

		if (newPasswordVal) {
			if (!oldPasswordVal) {
				showErrorToast('Password lama harus diisi!');
				return;
			}
		}

		const formData: any = {
			user_name: usernameVal,
		};

		if (newPasswordVal) {
			formData.old_password = oldPasswordVal;
			formData.new_password = newPasswordVal;
		}

		$('#error').addClass('hidden');

		$.ajax({
			url: `${import.meta.env.VITE_PUBLIC_BE_API}/user/my-profile`,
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
				showSuccessToast('Profil berhasil diperbarui');
			},
			error: function (xhr) {
				const message = xhr.responseJSON?.message || 'Gagal memperbarui profil';
				showErrorToast(message);
				$('#error').text(message).removeClass('hidden');
			},
			complete: function () {
				$('button[type=submit]').text('Simpan').prop('disabled', false);
			},
		});
	});
});
