import db from "../db.js";

export function getAllActiveWatches() {
	return db.prepare("SELECT * FROM watches WHERE is_active = 1 AND is_notified = 0 AND date >= date('now')").all();
}

export function deactivateAndNotifyWatch(watchId) {
	db.prepare("UPDATE watches SET is_active = 0, is_notified = 1 WHERE id = ?").run(watchId);
}

export function deactivatePastWatches() {
	db.prepare(
		"UPDATE watches SET is_active = 0 WHERE is_active = 1 AND (date || ' ' || to_start_time) < DATETIME('now')",
	).run();
}

export function deactivateWatch(watchId, userId) {
	db.prepare("UPDATE watches SET is_active = 0 WHERE id = ? AND user_id = ?").run(watchId, userId);
}

export function getCourse(courseId) {
	return db.prepare("SELECT * FROM courses WHERE id = ?").get(courseId);
}

export function getAllCourses() {
	return db.prepare("SELECT * FROM courses").all();
}

export function getAllCoursesByClubId(clubId) {
	return db.prepare("SELECT * FROM courses WHERE club_id = ?").all(clubId);
}

export function getAllclubs() {
	return db.prepare("SELECT * FROM clubs").all();
}

export function checkDuplicateEmail(email) {
	return db.prepare("SELECT 1 FROM users WHERE email = ?").get(email);
}

export function createUser(userId, email, passwordHash) {
	db.prepare("INSERT INTO users (id, email, password_hash) VALUES (?, ?, ?)").run(userId, email, passwordHash);
}

export function getUserById(userId) {
	return db.prepare("SELECT * FROM users WHERE id = ?").get(userId);
}

export function getUserByEmail(email) {
	return db.prepare("SELECT * FROM users WHERE email = ?").get(email);
}

export function createWatch(userId, date, fromStartTime, toStartTime, players, courseId) {
	db.prepare(
		"INSERT INTO watches (id, user_id, date, from_start_time, to_start_time, players, course_id) values (?, ?, ?, ?, ?, ?, ?)",
	).run(crypto.randomUUID(), userId, date, fromStartTime, toStartTime, players, courseId);
}

export function getUserWatches(userId) {
	return db
		.prepare(
			`
		SELECT * FROM watches 
		WHERE user_id = ?
		AND (is_active = 1 OR date >= date('now', '-3 days'))
	`,
		)
		.all(userId);
}
