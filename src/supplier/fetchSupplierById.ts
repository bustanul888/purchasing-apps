import $ from 'jquery';
import { showErrorToast } from '../helper/toast';

export interface Supplier {
	id: string;
	name: string;
	email: string;
	address: string;
}

export function fetchSupplier(id: string, callback: (supplier: Supplier) => void) {
	$.ajax({
		url: `${import.meta.env.VITE_PUBLIC_BE_API || import.meta.env.PUBLIC_BE_API}/supplier/${id}`,
		method: 'GET',
		headers: {
			Authorization: 'Bearer ' + localStorage.getItem('token'),
		},
		success: function (data) {
			console.log("Fetched supplier data:", data);
			callback({
				id: data.id,
				name: data.name,
				email: data.email,
				address: data.address,
			});
		},
		error: function (xhr) {
			const message = xhr.responseJSON?.message || 'Gagal memuat data supplier';
			showErrorToast(message);
		},
	});
}
