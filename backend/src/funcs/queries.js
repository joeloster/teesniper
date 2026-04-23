import db from "../db.js";

export function getAllActiveWatches() {
	return db.prepare("SELECT * FROM watches WHERE is_active = 1 AND is_notified = 0 AND date >= date('now')").all();
}
// används ej, kommer användas i cron job för att avaktivera gamla bevakingar
export function getStartTimesForWatch(watchId) {
	return db.prepare("SELECT * FROM watch_times WHERE watch_id = ?").all(watchId);
}

export function getUser(userId) {
	return db.prepare("SELECT * FROM users WHERE id = ?").get(userId);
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

export function getCourse(courseId) {
	return db.prepare("SELECT * FROM courses WHERE id = ?").get(courseId);
}
