// import { showErrorToast, showSuccessToast } from '../helper/toast';
// import { fetchSuppliers } from './supplier';

// export function deleteSupplier(id: string) {
// 	$.ajax({
// 		url: import.meta.env.PUBLIC_BE_API + '/supplier/' + id,
// 		method: 'DELETE',
// 		headers: {
// 			Authorization: 'Bearer ' + localStorage.getItem('token'),
// 		},
// 		success: function () {
// 			showSuccessToast('Supplier berhasil dihapus');
// 			fetchSuppliers();

// 			$(`button[data-id="${id}"]`).closest('tr').remove();
// 		},
// 		error: function () {
// 			showErrorToast('Gagal hapus data');
// 		},
// 	});

// 	$('#deleteModal').addClass('hidden').removeClass('flex');
// }
