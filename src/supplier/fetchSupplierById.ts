interface Supplier {
	id: string;
	name: string;
	email: string;
	address: string;
}

function fetchSupplier(id: string): Supplier | null {
	$.ajax({
		url: import.meta.env.PUBLIC_BE_API + '/supplier/' + id,
		method: 'GET',
		headers: {
			Authorization: 'Bearer ' + localStorage.getItem('token'),
		},
		success: function (data) {
			console.log(data);
			return {
				id: data.id,
				name: data.name,
				email: data.email,
				address: data.address,
			};
		},
		error: function () {
			return null;
		},
	});
	return null;
}

$(document).ready(function () {
	const path = window.location.pathname.split('/');
	const supplierId = path[path.length - 2];
	if (supplierId) {
		fetchSupplier(supplierId);
	}
});

export { fetchSupplier };
