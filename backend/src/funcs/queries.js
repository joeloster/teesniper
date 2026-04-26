import db from "../db.js";

export function getAllActiveWatches() {
	return db.prepare("SELECT * FROM watches WHERE is_active = 1 AND is_notified = 0 AND date >= date('now')").all();
}

export function deactivateWatch(watchId) {
	db.prepare("UPDATE watches SET is_active = 0 WHERE id = ?").run(watchId);
}

export function deactivateAndNotifyWatch(watchId) {
	db.prepare("UPDATE watches SET is_active = 0, is_notified = 1 WHERE id = ?").run(watchId);
}

export function createWatch(userId, date, fromStartTime, toStartTime, players, courseId) {
	db.prepare(
		"INSERT INTO watches (id, user_id, date, from_start_time, to_start_time, players, course_id) values (?, ?, ?, ?, ?, ?, ?)",
	).run(crypto.randomUUID(), userId, date, fromStartTime, toStartTime, players, courseId);
}

export function createUser(userId, email, passwordHash) {
	db.prepare("INSERT INTO users (id, email, password_hash) VALUES (?, ?, ?)").run(userId, email, passwordHash);
}

export function getUser(email) {
	return db.prepare("SELECT * FROM users WHERE email = ?").get(email);
}

export function getCourse(courseId) {
	return db.prepare("SELECT * FROM courses WHERE id = ?").get(courseId);
}

export function deactivatePastWatches() {
	db.prepare("UPDATE watches SET is_active = 0 WHERE is_active = 1 AND to_start_time < DATETIME('now')").run();
}

export function checkDuplicateEmail(email) {
	return db.prepare("SELECT 1 FROM users WHERE email = ?").get(email);
}
