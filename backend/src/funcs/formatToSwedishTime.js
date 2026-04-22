function formatToSwedishTime(isoDate) {
	const date = new Date(isoDate);
	return date.toLocaleString("sv-SE", {
		timeZone: "Europe/Stockholm",
		year: "numeric",
		month: "2-digit",
		day: "2-digit",
		hour: "2-digit",
		minute: "2-digit",
	});
}

export default formatToSwedishTime;

// koverterar ISO-datum (2024-06-01T12:30:00Z) till svensk tid (2024-06-01 14:30).
// används för att presentera tider till användare i svensk tid. jämförelse mellan tider sker i UTC.
