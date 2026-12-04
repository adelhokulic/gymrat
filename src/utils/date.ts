const dateFormater = (date: Date): string => {
	return `${String(date.getFullYear())}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
};

export const getWeekStart = (): string => {
	const today = new Date();
	today.setDate(today.getDate() - ((today.getDay() + 6) % 7));
	return dateFormater(today);
};

export const getWeekEnd = (): string => {
	const today = new Date();
	today.setDate(today.getDate() - ((today.getDay() + 6) % 7) + 6);
	return dateFormater(today);
};
