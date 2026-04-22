async function getTimeTable(date, origin = "https://www.troxhammargk.se") {
	const url = `https://prd-sgf-widget-api.azurewebsites.net/api/widget/club/13794bff-9231-4dd9-bea0-283076683c0e/courseSchedule?courseId=98369cac-d4bb-4671-931f-db10201ba1a5&date=${date}`;

	const timeTable = await fetch(url, {
		method: "GET",
		headers: {
			Accept: "*/*",
			Origin: origin,
			Referer: origin + "/",
		},
	});

	const data = await timeTable.json();
	// console.log(data);
	return data;
}

export default getTimeTable;

// hämtar alla tider för en specifik dag. date måste skickas in som YYYY-MM-DD (2024-06-01).
