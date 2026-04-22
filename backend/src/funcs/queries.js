import db from "../db.js";

export function getAllActiveWatches() {
	return db.prepare("SELECT * FROM watches WHERE is_active = 1 AND is_notified = 0 AND date >= date('now')").all();
}

export function getStartTimesForWatch(watchId) {
	return db.prepare("SELECT * FROM watch_times WHERE watch_id = ?").all(watchId);
}

export function getUser(userId) {
	return db.prepare("SELECT * FROM users WHERE id = ?").get(userId);
}

// use if user wants to manually deactivate a watch
export function deactivateWatch(watchId) {
	db.prepare("UPDATE watches SET is_active = 0 WHERE id = ?").run(watchId);
}

// use when sending notification to user about matching times
export function deactivateAndNotifyWatch(watchId) {
	db.prepare("UPDATE watches SET is_active = 0, is_notified = 1 WHERE id = ?").run(watchId);
}
