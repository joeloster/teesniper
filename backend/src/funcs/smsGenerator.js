function formatDate(dateStr) {
	return new Intl.DateTimeFormat("sv-SE", {
		day: "numeric",
		month: "long",
		year: "numeric",
	}).format(new Date(dateStr));
}

function smsGenerator(course, date, watch, matchingTimes) {
	return `Tillgängliga starttider matchar din bevakning på ${course.club_name} (${course.name})! Spelare: ${watch.players}, Datum: ${formatDate(date)}, Tider: ${matchingTimes.join(", ")}.`;
}

export default smsGenerator;
