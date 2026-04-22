import db from "../db.js";
import getTimeTable from "./getTimeTable.js";
import formatToSwedishTime from "./formatToSwedishTime.js";
import isTimeOverlap from "./isTimeOverlap.js";
import { getAllActiveWatches, getUser, deactivateAndNotifyWatch } from "./queries.js";
import resend from "../resend.js";
import { DEV_EMAIL } from "../consts.js";

async function matchingWorkflow() {
	// kommer innehålla alla watches grupperade på datum
	const watchesByDate = new Map();

	const watches = getAllActiveWatches();

	// går genom samtliga watches och grupperar dem på datum
	watches.forEach((watch) => {
		if (!watchesByDate.has(watch.date)) {
			watchesByDate.set(watch.date, []);
		}
		watchesByDate.get(watch.date).push(watch);
	});

	// kommer innehålla alla API-respons grupperade på datum, men endast de datum som det finns watches för
	const responseByDate = new Map();

	// för varje datum det finns watches för, hämta API-responsen och lägg i responseByDate
	for (const date of watchesByDate.keys()) {
		const res = await getTimeTable(date);
		responseByDate.set(date, res.slots);
	}

	// för varje datum det finns watches, hämtar API-responsen
	for (const [date, watchesForDate] of watchesByDate) {
		const responseForDate = responseByDate.get(date);

		// för varje watch för det datumet, kolla om det finns matchande tider i API-responsen
		watchesForDate.forEach(async (watch) => {
			const matches = responseForDate.filter(
				(res) => res.availablity.availableSlots >= watch.players && isTimeOverlap(res.time, watch),
			);

			// om det finns matchande tider, skicka email till användaren och deaktivera watchen
			if (matches.length > 0) {
				// formaterar matchande tider till svensk tid och extraherar endast tiden (HH:mm:ss)
				const matchingTimes = matches.map((match) => formatToSwedishTime(match.time).split(" ")[1]);
				console.log(matchingTimes);

				// varje watch är kopplad till en användare, så hämta den användaren från db och skicka email till user.email
				const user = getUser(watch.user_id);

				const response = await resend.emails.send({
					from: DEV_EMAIL,
					to: user.email,
					subject: "Tillgängliga starttider matchar din bevakning!",
					// skicka med en länk
					html: `<p>Tjena! Nu finns det tillgängliga starttider som du bevakat: <strong>${matchingTimes.join(", ")}</strong></p>`,
				});

				if (response.error) {
					console.error("Error sending email:", response.error);
				}

				deactivateAndNotifyWatch(watch.id);
			}
		});
	}
}

export default matchingWorkflow;
