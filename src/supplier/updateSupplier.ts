import { authMiddleware, isAdmin } from '../helper/middleware';
import $ from 'jquery';
import { showErrorToast, showSuccessToast } from '../helper/toast';
import { fetchSupplier } from './fetchSupplierById';

$(document).ready(function () {
	authMiddleware();
	if (!isAdmin()) {
		$('a[href="user.html"]').remove();
	}
	if (!localStorage.getItem('token')) {
		window.location.href = '/index.html';
	}

	const urlParams = new URLSearchParams(window.location.search);
	const supplierId = urlParams.get('id');

	if (!supplierId) {
		showErrorToast('ID Supplier tidak ditemukan');
		setTimeout(() => {
			window.location.href = 'supplier.html';
		}, 1500);
		return;
	}

	// Fetch data by ID and instantly reset/populate form values
	fetchSupplier(supplierId, (supplier) => {
		$('#name').val(supplier.name);
		$('#email').val(supplier.email);
		$('#address').val(supplier.address);
	});

	$('#purchasingForm').on('submit', function (e) {
		e.preventDefault();

		const data = {
			name: $('#name').val() ?? '',
			email: $('#email').val() ?? '',
			address: $('#address').val() ?? '',
		};

		$.ajax({
			url: `${import.meta.env.VITE_PUBLIC_BE_API || import.meta.env.PUBLIC_BE_API}/supplier/${supplierId}`,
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
				showSuccessToast('Supplier berhasil diperbarui');
				setTimeout(() => {
					window.location.href = 'supplier.html';
				}, 1500);
			},
			error: function (xhr) {
				const message = xhr.responseJSON?.message || 'Gagal memperbarui supplier';
				showErrorToast(message);
			},
			complete: function () {
				$('button[type=submit]').text('Simpan').prop('disabled', false);
			},
		});
	});
});
