export const debounce = (func: (...args: unknown[]) => void, delay: number) => {
	let timeout: NodeJS.Timeout;

	return (...args: unknown[]) => {
		clearTimeout(timeout);
		timeout = setTimeout(() => {
			func(...args);
		}, delay);
	};
};
