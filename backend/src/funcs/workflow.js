import db from "../db.js";
import getTimeTable from "./getTimeTable.js";
import formatToSwedishTime from "./formatToSwedishTime.js";
import isTimeOverlap from "./isTimeOverlap.js";
import { getAllActiveWatches, deactivateAndNotifyWatch, getUserById } from "./queries.js";
import resend from "../resend.js";
import { DEV_EMAIL } from "../consts.js";
import { getCourse } from "./queries.js";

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

	for (const [key, watchesForDateAndCourse] of watchesByDateAndCourse) {
		const [date, courseId] = key.split("|||");
		const responseForDateAndCourse = responseByDateAndCourse.get(key);

		for (const watch of watchesForDateAndCourse) {
			const matches = responseForDateAndCourse.filter(
				(res) =>
					res.availablity.bookable &&
					!res.isLocked &&
					res.availablity.availableSlots >= watch.players &&
					isTimeOverlap(res.time, watch),
			);

			if (matches.length > 0) {
				const matchingTimes = matches.map((match) => formatToSwedishTime(match.time).split(" ")[1]);
				console.log(matchingTimes);

				const user = getUserById(watch.user_id);
				const course = courseCache.get(courseId);

				const response = await resend.emails.send({
					from: DEV_EMAIL,
					to: user.email,
					subject: "Tillgängliga starttider matchar din bevakning!",
					html: `
						<p style="color: #1447e6; font-size: 16px;">GolfWatch</p>
						<p>Tjena! Nu finns det tillgängliga starttider som du bevakat på <p><strong>${course.club_name}</strong></p>:</p>
						<p><strong>${matchingTimes.join(", ")}</strong></p>
						<p>för <strong>${watch.players}</strong> personer</p>
						<p>på <strong>${course.name}</strong> den <strong>${date}</strong></p>
						<a href="${course.origin_url}">Gå till klubbens hemisda</a>
						`,
				});

				if (response.error) {
					console.error("Error sending email:", response.error);
				}

				deactivateAndNotifyWatch(watch.id);
			}
		}
	}
}

export default workflow;
