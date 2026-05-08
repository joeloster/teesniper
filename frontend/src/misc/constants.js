export const TIMEOPTIONS = Object.fromEntries(
	Array.from({ length: 33 }, (_, i) => {
		const totalMinutes = 6 * 60 + i * 30;
		const hours = Math.floor(totalMinutes / 60)
			.toString()
			.padStart(2, "0");
		const minutes = (totalMinutes % 60).toString().padStart(2, "0");
		return [i, `${hours}.${minutes}`];
	}),
);
