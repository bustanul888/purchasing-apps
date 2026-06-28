const STORAGE_KEY = 'purchasing_items';

function getItems() {
	const data = localStorage.getItem(STORAGE_KEY);
	return data ? JSON.parse(data) : [];
}

function saveItems(
	items: Array<{ id: string; name: string; supplier: string; receiver: string; total: number }>
) {
	localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

function clearItems() {
	localStorage.removeItem(STORAGE_KEY);
}

export { getItems, saveItems, clearItems };

$('#addItem').on('click', function () {
	const itemId = $('#item').val();
	const itemName = $('#item option:selected').text();
	const qty = Number($('#qty').val());
	const price = Number($('#price').val());

	if (!itemId || qty <= 0 || price <= 0) {
		alert('Lengkapi data item');
		return;
	}

	const items = getItems();

	items.push({
		item_id: itemId,
		item_name: itemName,
		qty: qty,
		price: price,
		total: qty * price,
	});

	saveItems(items);
	renderTable();
	resetItemForm();
});

function resetItemForm() {
	$('#item').val('');
	$('#qty').val('');
	$('#price').val('');
	$('#total').val('');
}

function rupiah(n: number) {
	return 'Rp ' + n.toLocaleString('id-ID');
}

function renderTable() {
	const items = getItems();
	let rows = '';
	let grandTotal = 0;

	items.forEach((item: any, index: number) => {
		grandTotal += item.total;

		rows += `
        <tr class="border-t">
          <td class="p-2">${item.item_name}</td>
          <td class="p-2">${item.qty}</td>
          <td class="p-2">${rupiah(item.price)}</td>
          <td class="p-2 font-semibold">${rupiah(item.total)}</td>
          <td class="p-2">
            <button onclick="removeItem(${index})"
              class="text-red-600 text-sm">
              Hapus
            </button>
          </td>
        </tr>
      `;
	});

	$('#tableBody').html(rows);
	$('#grandTotal').text(rupiah(grandTotal));
}

function removeItem(index: any) {
	const items = getItems();
	items.splice(index, 1);
	saveItems(items);
	renderTable();
}

(window as any).removeItem = removeItem;

$(document).ready(renderTable);
