export default class Helper {
	static timeHandler(time: string | Date | undefined) {
		if (!time) return '';
		return new Date(time).toLocaleDateString('id-ID', {
			year: 'numeric',
			month: 'long',
			day: 'numeric',
		});
	}

	static formatRupiah(value: number): string {
		return new Intl.NumberFormat('id-ID', {
			style: 'currency',
			currency: 'IDR',
			minimumFractionDigits: 0,
		}).format(value);
	}
}
