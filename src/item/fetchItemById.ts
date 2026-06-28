import $ from 'jquery';
import { showErrorToast } from '../helper/toast';

export interface Item {
	id: string;
	name: string;
	stock: number;
	price: number;
}

export function fetchItem(id: string, callback: (item: Item) => void) {
	$.ajax({
		url: import.meta.env.VITE_PUBLIC_BE_API + '/item/' + id,
		method: 'GET',
		headers: {
			Authorization: 'Bearer ' + localStorage.getItem('token'),
		},
		success: function (data) {
			console.log('Fetched item data:', data);
			callback({
				id: data.id,
				name: data.name,
				stock: data.stock,
				price: data.price,
			});
		},
		error: function (xhr) {
			const message = xhr.responseJSON?.message || 'Gagal memuat data barang';
			showErrorToast(message);
		},
	});
}
