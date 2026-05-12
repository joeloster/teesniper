export const TIMEOPTIONS = Object.fromEntries(
	Array.from({ length: 37 }, (_, i) => {
		const totalMinutes = 4 * 60 + i * 30;
		const hours = Math.floor(totalMinutes / 60)
			.toString()
			.padStart(2, "0");
		const minutes = (totalMinutes % 60).toString().padStart(2, "0");
		return [i, `${hours}.${minutes}`];
	}),
);

export const BRAND = "TeeSniper";
