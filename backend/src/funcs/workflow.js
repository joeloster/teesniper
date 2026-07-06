import db from "../db.js";
import getTimeTable from "./getTimeTable.js";
import formatToSwedishTime from "./formatToSwedishTime.js";
import isTimeOverlap from "./isTimeOverlap.js";
import { getAllActiveWatches, deactivateAndNotifyWatch, getUserById } from "./queries.js";
import resend from "../resend.js";
import { DEV_EMAIL, PROD_EMAIL, IS_DEV } from "../consts.js";
import { getCourse } from "./queries.js";
import emailGenerator from "./emailGenerator.js";
import { smsMessage } from "../twilio.js";

async function workflow() {
	const watchesByDateAndCourse = new Map();

	const watches = getAllActiveWatches();

	for (const watch of watches) {
		if (!watchesByDateAndCourse.has(`${watch.date}|||${watch.course_id}`)) {
			watchesByDateAndCourse.set(`${watch.date}|||${watch.course_id}`, []);
		}
		watchesByDateAndCourse.get(`${watch.date}|||${watch.course_id}`).push(watch);
	}

	const responseByDateAndCourse = new Map();
	const courseCache = new Map();

	for (const key of watchesByDateAndCourse.keys()) {
		const [date, courseId] = key.split("|||");

		if (!courseCache.has(courseId)) {
			const course = getCourse(courseId);
			courseCache.set(courseId, course);
		}

		const course = courseCache.get(courseId);
		try {
			const res = await getTimeTable(date, course.club_id, course.id, course.origin_url);
			responseByDateAndCourse.set(key, res.slots);
		} catch (error) {
			console.log(
				`Falied to fetch timetable for course: ${course.id} on club: ${course.club_id} on date: ${date}`,
				error,
			);
		}
	}

	for (const [key, watches] of watchesByDateAndCourse) {
		const [date, courseId] = key.split("|||");
		const response = responseByDateAndCourse.get(key);

		if (!response) continue;

		for (const watch of watches) {
			const matches = response.filter(
				(res) =>
					res.availablity.bookable &&
					!res.isLocked &&
					res.availablity.availableSlots >= watch.players &&
					isTimeOverlap(res.time, watch),
			);

			if (matches.length > 0) {
				const matchingTimes = matches.map((match) => formatToSwedishTime(match.time).split(" ")[1]);

				const user = getUserById(watch.user_id);
				const course = courseCache.get(courseId);

				const FROM = IS_DEV ? DEV_EMAIL : PROD_EMAIL;
				const emailHtml = emailGenerator(course, date, watch, matchingTimes);
				const res = await resend.emails.send({
					from: FROM,
					to: user.email,
					subject: "Tillgängliga starttider matchar din bevakning!",
					html: emailHtml,
				});

				const smsBody =
					"Tillgängliga starttider matchar din bevakning! Du har fått ett mail på din registrerade emailadress. Kom ihåg att kolla i skräpposten!";

				if (user.phone) {
					try {
						await smsMessage(smsBody, user.phone);
					} catch (error) {
						console.log(error);
					}
				}

				if (res.error) {
					console.error("Error sending email:", res.error);
				} else {
					deactivateAndNotifyWatch(watch.id);
				}

				// fundera på att deaktivera watches som är expired här direkt
			}
		}
	}
}

export default workflow;
