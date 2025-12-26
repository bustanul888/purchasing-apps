import Toastify from 'toastify-js';
import 'toastify-js/src/toastify.css'; // Import CSS-nya di sini

export const showToast = (message: string, type: 'success' | 'error' = 'success') => {
	Toastify({
		text: message,
		duration: 3000,
		gravity: 'top', // top atau bottom
		position: 'right', // left, center atau right
		stopOnFocus: true, // mencegah toast hilang saat di-hover
		style: {
			background: type === 'success' ? '#22c55e' : '#ef4444', // Hijau Tailwind atau Merah Tailwind
			borderRadius: '10px',
			boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
		},
	}).showToast();
};

export const showSuccessToast = (message: string) => {
	showToast(message, 'success');
};

export const showErrorToast = (message: string) => {
	showToast(message, 'error');
};
