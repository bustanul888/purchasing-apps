export const isAdmin = (): boolean => {
	const token = localStorage.getItem('token');
	if (!token) return false;
	try {
		const payload = JSON.parse(atob(token.split('.')[1]));
		console.log('Payload:', payload);
		return payload.role === 'admin';
	} catch (e) {
		return false;
	}
};

export const authMiddleware = () => {
	const token = localStorage.getItem('token');
	const path = window.location.pathname;

	const publicPages = ['/', '/index.html', '/login.html'];
	const isPublicPage = publicPages.includes(path) || path === '';

	if (!token && !isPublicPage) {
		window.location.href = '/index.html';
		return;
	}

	if (token && isPublicPage) {
		window.location.href = '/dashboard.html';
		return;
	}

	// Protect Admin-only pages
	const adminOnlyPages = [
		'/user.html',
		'/add-user.html',
		'/edit-user.html',
		'/add-supplier.html',
		'/edit-supplier.html',
		'/add-item.html',
		'/edit-item.html',
	];

	const isAdminPage = adminOnlyPages.some((p) => path.endsWith(p));
	if (isAdminPage && !isAdmin()) {
		window.location.href = '/dashboard.html';
	}
};

export const logout = () => {
	localStorage.removeItem('token');
	window.location.href = '/index.html';
};
