import Toastify from 'toastify-js';
import 'toastify-js/src/toastify.css';

export const showToast = (message: string, type: 'success' | 'error' = 'success') => {
	Toastify({
		text: message,
		duration: 3000,
		gravity: 'top',
		position: 'right',
		stopOnFocus: true,
		style: {
			background:
				type === 'success'
					? 'linear-gradient(135deg, #677306, #7E8C0A)'
					: 'linear-gradient(135deg, #DC2626, #EF4444)',
			borderRadius: '12px',
			boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.15)',
			padding: '12px 20px',
			fontSize: '14px',
			fontFamily: 'Inter, sans-serif',
		},
	}).showToast();
};

export const showSuccessToast = (message: string) => {
	showToast(message, 'success');
};

export const showErrorToast = (message: string) => {
	showToast(message, 'error');
};
