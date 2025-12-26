import $ from 'jquery';
import { showErrorToast, showSuccessToast } from './helper/toast';

$(document).ready(function () {
	$('#loginForm').on('submit', function (e) {
		e.preventDefault();

		console.log('BEAUTH_URL:', import.meta.env.VITE_BEAUTH_URL);

		const formData = {
			user_name: $('input[name=user_name]').val(),
			password: $('input[name=password]').val(),
		};

		$('#error').addClass('hidden');

		$.ajax({
			url: `${import.meta.env.VITE_BEAUTH_URL}`,
			method: 'POST',
			contentType: 'application/json',
			data: JSON.stringify(formData),
			beforeSend: function () {
				$('button[type=submit]').text('Loading...').prop('disabled', true);
			},
			success: function (res) {
				localStorage.setItem('token', res.token);
				showSuccessToast('Login berhasil');
				window.location.href = '/dashboard';
			},
			error: function (xhr) {
				const message = xhr.responseJSON?.message || 'Login gagal';
				showErrorToast(message);
				$('#error').text(message).removeClass('hidden');
			},
			complete: function () {
				$('button[type=submit]').text('Login').prop('disabled', false);
			},
		});
	});
});
