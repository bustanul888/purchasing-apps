export const authMiddleware = () => {
	const token = localStorage.getItem('token');
	const path = window.location.pathname;

	const publicPages = ['/', '/index.html', '/login.html'];

	const isPublicPage = publicPages.includes(path) || path === '';

	if (!token && !isPublicPage) {
		window.location.href = '/index.html';
	} else if (token && isPublicPage) {
		window.location.href = '/dashboard.html';
	}
};

export const logout = () => {
	localStorage.removeItem('token');
	window.location.href = '/index.html';
};
