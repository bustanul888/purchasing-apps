import $ from 'jquery';
import { showErrorToast } from '../helper/toast';

export interface User {
	id: string;
	username: string;
	role: string;
}

export function fetchUser(id: string, callback: (user: User) => void) {
	$.ajax({
		url: `${import.meta.env.VITE_PUBLIC_BE_API}/user/${id}`,
		method: 'GET',
		headers: {
			Authorization: 'Bearer ' + localStorage.getItem('token'),
		},
		success: function (data) {
			callback({
				id: data.id,
				username: data.username || data.user_name,
				role: data.role,
			});
		},
		error: function (xhr) {
			const message = xhr.responseJSON?.message || 'Gagal memuat data user';
			showErrorToast(message);
		},
	});
}
