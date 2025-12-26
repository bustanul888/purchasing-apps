import { showErrorToast, showSuccessToast } from '../helper/toast';
import { fetchSupplier } from './fetchSupplierById';

const path = window.location.pathname.split('/');
const supplierId = path[path.length - 2];
function updateSupplier() {
	const supplier = fetchSupplier(supplierId);

	if (supplier) {
		$('#supplier-name').val(supplier.name);
		$('#supplier-email').val(supplier.email);
		$('#supplier-address').val(supplier.address);
	}
	const data = {
		name: $('#supplier-name').val() ?? '',
		email: $('#supplier-email').val() ?? '',
		address: $('#supplier-address').val() ?? '',
	};
	$.ajax({
		url: import.meta.env.PUBLIC_BE_API + '/supplier/' + supplierId,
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
			showSuccessToast('Supplier berhasil diperbarui');
			$('button[type=submit]').text('Simpan').prop('disabled', false);
		},
		error: function (xhr) {
			const message = xhr.responseJSON?.message || 'Gagal memperbarui supplier';
			showErrorToast(message);
		},
		complete: function () {
			$('button[type=submit]').text('Simpan').prop('disabled', false);
		},
	});

	console.log('Updating supplier with ID:', supplierId);
}

$(document).ready(function () {
	updateSupplier();
});
