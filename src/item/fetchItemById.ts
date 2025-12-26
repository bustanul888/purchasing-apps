interface Item {
	id: string;
	name: string;
	stock: number;
	price: number;
}

function fetchItem(id: string): Item | null {
	$.ajax({
		url: import.meta.env.PUBLIC_BE_API + '/item/' + id,
		method: 'GET',
		headers: {
			Authorization: 'Bearer ' + localStorage.getItem('token'),
		},
		success: function (data) {
			console.log(data);
			return {
				id: data.id,
				name: data.name,
				stock: data.stock,
				price: data.price,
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
	const itemId = path[path.length - 2];
	if (itemId) {
		fetchItem(itemId);
	}
});

export { fetchItem };
