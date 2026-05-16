async function getTimeTable(date, clubId, courseId, origin) {
	const url = `https://prd-sgf-widget-api.azurewebsites.net/api/widget/club/${clubId}/courseSchedule?courseId=${courseId}&date=${date}`;

	const timeTable = await fetch(url, {
		method: "GET",
		headers: {
			Accept: "*/*",
			Origin: origin,
			Referer: origin + "/",
		},
		signal: AbortSignal.timeout(25000),
	});

	if (!timeTable.ok) {
		throw new Error(`HTTP ${timeTable.status} for course ${courseId}`);
	}

	const data = await timeTable.json();
	return data;
}

export default getTimeTable;

// hämtar alla tider för en specifik dag. date måste skickas in som YYYY-MM-DD (2024-06-01).
